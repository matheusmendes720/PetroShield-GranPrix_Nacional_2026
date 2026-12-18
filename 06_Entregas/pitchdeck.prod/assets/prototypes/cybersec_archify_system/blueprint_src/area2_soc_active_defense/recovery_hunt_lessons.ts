import { VulnClosureResult } from './active_vuln_closer';
import {
  MemoryLessonRecord,
  MemoryStore,
  persistLessonToMemory,
} from '../area1_data_architecture/outer_memory_router';
import {
  emitLangfuseTrace,
  recordPrometheusMetric,
} from '../observability_plane/telemetry_hub';

export interface LessonsLearntReport {
  reportId: string;
  closureId: string;
  completedAt: string;
  threatHuntFindings: string[];
  persistedLesson: MemoryLessonRecord;
  loopClosed: boolean;
}

export function runRecoveryAndHunt(
  closure: VulnClosureResult,
  memoryStore: MemoryStore = 'qdrant'
): LessonsLearntReport {
  const threatHuntFindings = closure.vulnerabilityClosed
    ? ['No residual lateral movement indicators found across OT/IT boundary.']
    : ['Residual anomaly detected; schedule follow-up L3 threat hunt.'];

  const persistedLesson = persistLessonToMemory(
    memoryStore,
    `Closed ${closure.closureId} with patch ${closure.patchApplied} (residual=${closure.residualAnomalyScore}).`,
    ['soc-closed-loop', 'ot-defense', closure.vulnerabilityClosed ? 'verified' : 'followup']
  );

  emitLangfuseTrace('soc_recovery_hunt_lessons', 'area2', {
    closureId: closure.closureId,
    vulnerabilityClosed: closure.vulnerabilityClosed,
    lessonId: persistedLesson.lessonId,
  });

  recordPrometheusMetric('petroshield_closed_loop_completions_total', 1, {
    verified: String(closure.vulnerabilityClosed),
    store: memoryStore,
  });

  return {
    reportId: `ll-${Date.now().toString(36)}`,
    closureId: closure.closureId,
    completedAt: new Date().toISOString(),
    threatHuntFindings,
    persistedLesson,
    loopClosed: closure.vulnerabilityClosed,
  };
}
