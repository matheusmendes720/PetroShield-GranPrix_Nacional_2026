import { L1TriageResult } from './l1_triage_agent';
import { transitionPacketColor, ColorTransitionEvent } from '../sinapses_dlp/packet_color_state_machine';

export interface SocEnquadramentoVerdict {
  readonly triage: L1TriageResult;
  readonly mitreTechnique: string;
  readonly lgpdImpact: string;
  readonly colorEvent: ColorTransitionEvent;
}

export function runL2MitreLgpdEnquadramento(triage: L1TriageResult): SocEnquadramentoVerdict {
  return {
    triage,
    mitreTechnique: 'T1041 - Exfiltration Over C2 Channel',
    lgpdImpact: 'LGPD Art. 48 - Mandatory Incident Framing',
    colorEvent: transitionPacketColor(
      triage.synapse.packetId,
      'ORANGE_L1_TRIAGE',
      'CRIMSON_L2_SOC',
      'MITRE ATT&CK + LGPD Enquadramento confirmed',
    ),
  };
}
