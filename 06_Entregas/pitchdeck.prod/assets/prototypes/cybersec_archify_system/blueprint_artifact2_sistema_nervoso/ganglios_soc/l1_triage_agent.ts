import { DlsAlertSynapse } from '../sinapses_dlp/dlp_alert_receptor';
import { transitionPacketColor, ColorTransitionEvent } from '../sinapses_dlp/packet_color_state_machine';

export interface L1TriageResult {
  readonly synapse: DlsAlertSynapse;
  readonly deduplicated: boolean;
  readonly priorityScore: number;
  readonly colorEvent: ColorTransitionEvent;
}

export function runL1TriageAgent(synapse: DlsAlertSynapse): L1TriageResult {
  return {
    synapse,
    deduplicated: true,
    priorityScore: 92,
    colorEvent: transitionPacketColor(synapse.packetId, 'AMBER_DLP_ALERT', 'ORANGE_L1_TRIAGE', 'High-confidence DLP exfil'),
  };
}
