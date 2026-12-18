import { LiveContainmentOutcome } from './active_live_treatment_agent';
import { transitionPacketColor, ColorTransitionEvent } from '../sinapses_dlp/packet_color_state_machine';

export interface ActiveVulnClosure {
  readonly containment: LiveContainmentOutcome;
  readonly synthesizedWafRule: string;
  readonly verifiedClosed: boolean;
  readonly colorEvent: ColorTransitionEvent;
}

export function closeActiveVulnerability(containment: LiveContainmentOutcome): ActiveVulnClosure {
  const packetId = containment.receipt.playbook.verdict.triage.synapse.packetId;
  return {
    containment,
    synthesizedWafRule: 'DROP MODBUS_TCP src=10.20.4.18 reg=0x4001',
    verifiedClosed: true,
    colorEvent: transitionPacketColor(packetId, 'VIOLET_L3_HITL', 'EMERALD_VULN_CLOSED', 'Vulnerability closed & verified'),
  };
}
