export interface TraceSpan {
  traceId: string;
  spanId: string;
  name: string;
  stage: 'area1' | 'area2' | 'observability' | 'pipeline';
  startedAt: string;
  durationMs: number;
  attributes: Record<string, string | number | boolean>;
}

export interface MetricSample {
  name: string;
  value: number;
  labels: Record<string, string>;
  recordedAt: string;
}

export function emitLangfuseTrace(
  name: string,
  stage: TraceSpan['stage'],
  attributes: Record<string, string | number | boolean>,
  durationMs = 12
): TraceSpan {
  return {
    traceId: `tr-${Date.now().toString(36)}`,
    spanId: `sp-${Math.random().toString(36).slice(2, 10)}`,
    name,
    stage,
    startedAt: new Date().toISOString(),
    durationMs,
    attributes,
  };
}

export function recordPrometheusMetric(
  name: string,
  value: number,
  labels: Record<string, string>
): MetricSample {
  return {
    name,
    value,
    labels,
    recordedAt: new Date().toISOString(),
  };
}
