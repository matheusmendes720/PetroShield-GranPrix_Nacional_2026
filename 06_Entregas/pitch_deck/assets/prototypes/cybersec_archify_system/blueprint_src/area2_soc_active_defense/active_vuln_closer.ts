import { ContainmentAction } from './active_live_treatment';
import {
  PacketTraceSession,
  extractFlowAnomaly,
} from '../area1_data_architecture/packet_tracer';

export interface VulnClosureResult {
  closureId: string;
  actionId: string;
  verifiedAt: string;
  residualAnomalyScore: number;
  patchApplied: string;
  vulnerabilityClosed: boolean;
}

export function closeTracedVulnerability(
  containment: ContainmentAction,
  verificationTrace: PacketTraceSession
): VulnClosureResult {
  const residualAnomalyScore = extractFlowAnomaly(verificationTrace.frames);
  const vulnerabilityClosed =
    containment.status === 'EXECUTED' && residualAnomalyScore < 0.25;

  return {
    closureId: `vclose-${Date.now().toString(36)}`,
    actionId: containment.actionId,
    verifiedAt: new Date().toISOString(),
    residualAnomalyScore,
    patchApplied: `hotfix-${containment.targetAsset}-acl-hardening`,
    vulnerabilityClosed,
  };
}
