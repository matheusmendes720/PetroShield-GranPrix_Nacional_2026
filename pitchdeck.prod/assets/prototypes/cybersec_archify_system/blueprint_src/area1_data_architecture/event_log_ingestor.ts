export interface RawEventLog {
  logId: string;
  sourceSystem: 'SIEM' | 'EDR' | 'OT_SCADA' | 'FIREWALL' | 'IAM';
  rawTimestamp: string;
  facility: string;
  severityHint: 'low' | 'medium' | 'high' | 'critical';
  rawPayload: Record<string, unknown>;
}

export interface NormalizedEvent {
  eventId: string;
  sourceSystem: RawEventLog['sourceSystem'];
  normalizedAt: string;
  assetId: string;
  category: 'network' | 'identity' | 'ot_control' | 'endpoint';
  severityScore: number;
  summary: string;
  metadata: Record<string, string | number | boolean>;
}

const SEVERITY_MAP: Record<RawEventLog['severityHint'], number> = {
  low: 25,
  medium: 50,
  high: 75,
  critical: 95,
};

export function ingestSiemEvent(raw: RawEventLog): NormalizedEvent {
  return {
    eventId: `norm-siem-${raw.logId}`,
    sourceSystem: raw.sourceSystem,
    normalizedAt: new Date().toISOString(),
    assetId: String(raw.rawPayload['assetId'] ?? 'unknown-it-asset'),
    category: raw.sourceSystem === 'IAM' ? 'identity' : 'network',
    severityScore: SEVERITY_MAP[raw.severityHint],
    summary: `SIEM normalized event from ${raw.facility}`,
    metadata: {
      facility: raw.facility,
      source: raw.sourceSystem,
      rawTimestamp: raw.rawTimestamp,
    },
  };
}

export function ingestOtScadaLog(raw: RawEventLog): NormalizedEvent {
  return {
    eventId: `norm-ot-${raw.logId}`,
    sourceSystem: 'OT_SCADA',
    normalizedAt: new Date().toISOString(),
    assetId: String(raw.rawPayload['plcId'] ?? 'plc-refinery-01'),
    category: 'ot_control',
    severityScore: Math.min(100, SEVERITY_MAP[raw.severityHint] + 5),
    summary: `OT/SCADA telemetry ingested from ${raw.facility}`,
    metadata: {
      facility: raw.facility,
      protocol: String(raw.rawPayload['protocol'] ?? 'MODBUS_TCP'),
      rawTimestamp: raw.rawTimestamp,
    },
  };
}
