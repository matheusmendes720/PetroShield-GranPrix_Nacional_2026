import { PacketTraceSession } from './packet_tracer';
import { NormalizedEvent } from './event_log_ingestor';

export interface DigestedTelemetry {
  digestId: string;
  createdAt: string;
  traceSessionId: string;
  correlatedEventIds: string[];
  affectedAssets: string[];
  compositeRiskScore: number;
  distilledNarrative: string;
}

export function distillAndDigest(
  trace: PacketTraceSession,
  events: NormalizedEvent[]
): DigestedTelemetry {
  const affectedAssets = Array.from(new Set(events.map((e) => e.assetId)));
  const maxEventSeverity = events.reduce(
    (max, ev) => Math.max(max, ev.severityScore),
    0
  );
  const compositeRiskScore = Math.min(
    100,
    Math.round(trace.anomalyScore * 50 + maxEventSeverity * 0.5)
  );

  return {
    digestId: `dig-${Date.now().toString(36)}`,
    createdAt: new Date().toISOString(),
    traceSessionId: trace.sessionId,
    correlatedEventIds: events.map((e) => e.eventId),
    affectedAssets,
    compositeRiskScore,
    distilledNarrative: `Correlated ${trace.frames.length} packets (anomaly=${trace.anomalyScore}) with ${events.length} normalized events across ${affectedAssets.join(', ')}.`,
  };
}
