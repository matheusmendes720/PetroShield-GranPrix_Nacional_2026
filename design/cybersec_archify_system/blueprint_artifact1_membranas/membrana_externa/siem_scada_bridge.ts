export interface SiemScadaEvent {
  readonly eventId: string;
  readonly source: 'SIEM' | 'OT_SCADA' | 'FIREWALL';
  readonly facility: string;
  readonly rawMessage: string;
  readonly severityHint: 'low' | 'medium' | 'high' | 'critical';
}

export function bridgeSiemScadaTelemetry(source: SiemScadaEvent['source'], rawMessage: string): SiemScadaEvent {
  return {
    eventId: `evt-${Date.now()}`,
    source,
    facility: 'refinery-core-ot',
    rawMessage,
    severityHint: rawMessage.includes('UNAUTHORIZED') ? 'critical' : 'medium',
  };
}
