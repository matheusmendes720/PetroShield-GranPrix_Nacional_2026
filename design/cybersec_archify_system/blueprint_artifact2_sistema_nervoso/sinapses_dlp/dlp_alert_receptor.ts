import { transitionPacketColor, ColorTransitionEvent } from './packet_color_state_machine';

export interface DlsAlertSynapse {
  readonly alertId: string;
  readonly packetId: string;
  readonly dlpRule: string;
  readonly colorEvent: ColorTransitionEvent;
}

export function receiveDlpAlertSynapse(packetId: string, dlpRule: string): DlsAlertSynapse {
  return {
    alertId: `dlp-${packetId}`,
    packetId,
    dlpRule,
    colorEvent: transitionPacketColor(packetId, 'CYAN_INGRESS', 'AMBER_DLP_ALERT', `Matched ${dlpRule}`),
  };
}
