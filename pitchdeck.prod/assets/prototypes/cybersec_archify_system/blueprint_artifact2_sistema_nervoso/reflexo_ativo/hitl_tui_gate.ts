import { L3ResponsePlaybook } from '../ganglios_soc/l3_response_planner_agent';
import { transitionPacketColor, ColorTransitionEvent } from '../sinapses_dlp/packet_color_state_machine';

export interface HitlApprovalReceipt {
  readonly playbook: L3ResponsePlaybook;
  readonly approvedBy: string;
  readonly colorEvent: ColorTransitionEvent;
}

export function requestHitlTuiApproval(playbook: L3ResponsePlaybook): HitlApprovalReceipt {
  return {
    playbook,
    approvedBy: 'soc-operator-tui',
    colorEvent: transitionPacketColor(
      playbook.verdict.triage.synapse.packetId,
      'CRIMSON_L2_SOC',
      'VIOLET_L3_HITL',
      'Operator approved live containment via TUI',
    ),
  };
}
