import { SocEnquadramentoCase } from './soc_enquadramento';
import {
  emitLangfuseTrace,
  recordPrometheusMetric,
} from '../observability_plane/telemetry_hub';

export interface ContainmentAction {
  actionId: string;
  caseId: string;
  executedAt: string;
  actionType: 'ISOLATE_VLAN' | 'REVOKE_TOKEN' | 'BLOCK_MODBUS_WRITE' | 'RATE_LIMIT';
  targetAsset: string;
  status: 'EXECUTED' | 'PARTIAL' | 'FAILED';
  playbookUsed: string;
}

export function executeLiveTreatment(
  socCase: SocEnquadramentoCase,
  targetAsset = 'plc-refinery-01'
): ContainmentAction {
  const actionType: ContainmentAction['actionType'] =
    socCase.assignedTier === 'L3_RESPONSE'
      ? 'ISOLATE_VLAN'
      : socCase.assignedTier === 'L2_DEEP_ANALYSIS'
      ? 'BLOCK_MODBUS_WRITE'
      : 'RATE_LIMIT';

  const playbookUsed = socCase.matchedPlaybooks[0] ?? 'PB-DEFAULT-CONTAIN';

  emitLangfuseTrace('soc_active_live_treatment', 'area2', {
    caseId: socCase.caseId,
    tier: socCase.assignedTier,
    actionType,
    targetAsset,
  });

  recordPrometheusMetric('petroshield_containment_actions_total', 1, {
    actionType,
    tier: socCase.assignedTier,
  });

  return {
    actionId: `act-${Date.now().toString(36)}`,
    caseId: socCase.caseId,
    executedAt: new Date().toISOString(),
    actionType,
    targetAsset,
    status: 'EXECUTED',
    playbookUsed,
  };
}
