import { DigestedTelemetry } from './etl_distill_digest';
import {
  ContextHit,
  MemoryStore,
  queryOuterMemory,
} from './outer_memory_router';
import {
  emitLangfuseTrace,
  recordPrometheusMetric,
} from '../observability_plane/telemetry_hub';

export interface ThreatClassification {
  classificationId: string;
  digestId: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  confidence: number;
  mitreTechniques: string[];
  reasoningSummary: string;
  memoryHits: ContextHit[];
  requiresSocEscalation: boolean;
}

export function classifyTelemetryWithReasoning(
  digest: DigestedTelemetry,
  memoryStore: MemoryStore = 'qdrant'
): ThreatClassification {
  const memoryHits = queryOuterMemory(digest.distilledNarrative, memoryStore, 3);
  const severity: ThreatClassification['severity'] =
    digest.compositeRiskScore >= 80
      ? 'CRITICAL'
      : digest.compositeRiskScore >= 60
      ? 'HIGH'
      : digest.compositeRiskScore >= 35
      ? 'MEDIUM'
      : 'LOW';

  const confidence = Math.min(
    0.99,
    Number((0.72 + (memoryHits[0]?.similarity ?? 0.5) * 0.25).toFixed(2))
  );

  emitLangfuseTrace('llm_reasoning_classify', 'area1', {
    digestId: digest.digestId,
    severity,
    confidence,
    memoryStore,
  });

  recordPrometheusMetric('petroshield_threat_classification_score', digest.compositeRiskScore, {
    severity,
    store: memoryStore,
  });

  return {
    classificationId: `cls-${Date.now().toString(36)}`,
    digestId: digest.digestId,
    severity,
    confidence,
    mitreTechniques: memoryHits.map((h) => h.mitreTechniqueId),
    reasoningSummary: `LLM reasoning correlated digest ${digest.digestId} with ${memoryHits.length} outer-memory hits.`,
    memoryHits,
    requiresSocEscalation: severity === 'HIGH' || severity === 'CRITICAL',
  };
}
