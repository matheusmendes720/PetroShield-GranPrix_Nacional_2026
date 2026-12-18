export type PacketColorLayer =
  | 'CYAN_INGRESS'
  | 'AMBER_DLP_ALERT'
  | 'ORANGE_L1_TRIAGE'
  | 'CRIMSON_L2_SOC'
  | 'VIOLET_L3_HITL'
  | 'EMERALD_VULN_CLOSED';

export interface ColorTransitionEvent {
  readonly packetId: string;
  readonly fromColor: PacketColorLayer;
  readonly toColor: PacketColorLayer;
  readonly hex: string;
  readonly reason: string;
}

const COLOR_HEX: Record<PacketColorLayer, string> = {
  CYAN_INGRESS: '#06B6D4',
  AMBER_DLP_ALERT: '#F59E0B',
  ORANGE_L1_TRIAGE: '#F97316',
  CRIMSON_L2_SOC: '#EF4444',
  VIOLET_L3_HITL: '#8B5CF6',
  EMERALD_VULN_CLOSED: '#10B981',
};

export function transitionPacketColor(
  packetId: string,
  fromColor: PacketColorLayer,
  toColor: PacketColorLayer,
  reason: string,
): ColorTransitionEvent {
  return { packetId, fromColor, toColor, hex: COLOR_HEX[toColor], reason };
}
