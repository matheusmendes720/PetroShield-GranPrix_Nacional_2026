import { PacketProbeFrame } from '../membrana_externa/packet_probe_l3_l7';
import { SiemScadaEvent } from '../membrana_externa/siem_scada_bridge';
import { SensitiveDataTag } from '../membrana_dlp_lgpd/sensitive_data_classifier';
import { MembraneEnforcementDecision } from '../membrana_dlp_lgpd/dlp_policy_membrane';

export interface DistilledSpineRecord {
  readonly spineId: string;
  readonly packet: PacketProbeFrame;
  readonly event: SiemScadaEvent;
  readonly sensitiveTag: SensitiveDataTag;
  readonly decision: MembraneEnforcementDecision;
}

export function distillIntoSpine(
  packet: PacketProbeFrame,
  event: SiemScadaEvent,
  sensitiveTag: SensitiveDataTag,
  decision: MembraneEnforcementDecision,
): DistilledSpineRecord {
  return {
    spineId: `spine-${packet.probeId}`,
    packet,
    event,
    sensitiveTag,
    decision,
  };
}
