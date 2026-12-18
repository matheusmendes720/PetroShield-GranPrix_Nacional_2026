import {
  PacketFrame,
  capturePacketTrace,
} from './area1_data_architecture/packet_tracer';
import {
  RawEventLog,
  ingestOtScadaLog,
  ingestSiemEvent,
} from './area1_data_architecture/event_log_ingestor';
import { distillAndDigest } from './area1_data_architecture/etl_distill_digest';
import { classifyTelemetryWithReasoning } from './area1_data_architecture/llm_reasoning_classifier';
import { correlateDlsAlert } from './area2_soc_active_defense/dls_alert_ingestor';
import { enquadrarNoSoc } from './area2_soc_active_defense/soc_enquadramento';
import { executeLiveTreatment } from './area2_soc_active_defense/active_live_treatment';
import { closeTracedVulnerability } from './area2_soc_active_defense/active_vuln_closer';
import {
  LessonsLearntReport,
  runRecoveryAndHunt,
} from './area2_soc_active_defense/recovery_hunt_lessons';
import {
  emitLangfuseTrace,
  recordPrometheusMetric,
} from './observability_plane/telemetry_hub';

export function runCyberSecClosedLoopPipeline(): LessonsLearntReport {
  emitLangfuseTrace('pipeline_start', 'pipeline', {
    architecture: 'PetroShield-CyberSec-AI-SOC',
  });

  const sampleFrames: PacketFrame[] = [
    {
      frameId: 'fr-001',
      timestamp: new Date().toISOString(),
      srcIp: '10.20.4.15',
      dstIp: '10.40.1.10',
      srcPort: 51422,
      dstPort: 502,
      protocol: 'MODBUS_TCP',
      payloadBytes: 5120,
      flags: ['SYN'],
      vlanId: 40,
    },
  ];

  const traceSession = capturePacketTrace('sensor-ot-01', 'eth0', sampleFrames);

  const rawSiem: RawEventLog = {
    logId: 'siem-901',
    sourceSystem: 'IAM',
    rawTimestamp: new Date().toISOString(),
    facility: 'refinery-core',
    severityHint: 'high',
    rawPayload: { assetId: 'svc-ot-bridge' },
  };

  const rawOt: RawEventLog = {
    logId: 'ot-404',
    sourceSystem: 'OT_SCADA',
    rawTimestamp: new Date().toISOString(),
    facility: 'refinery-core',
    severityHint: 'critical',
    rawPayload: { plcId: 'plc-refinery-01', protocol: 'MODBUS_TCP' },
  };

  const normalizedEvents = [ingestSiemEvent(rawSiem), ingestOtScadaLog(rawOt)];
  const digested = distillAndDigest(traceSession, normalizedEvents);
  const classification = classifyTelemetryWithReasoning(digested, 'qdrant');

  const dlsAlert = correlateDlsAlert(classification);
  const socCase = enquadrarNoSoc(dlsAlert);
  const containment = executeLiveTreatment(socCase, 'plc-refinery-01');

  const postFixTrace = capturePacketTrace('sensor-ot-01', 'eth0', []);
  const closure = closeTracedVulnerability(containment, postFixTrace);
  const report = runRecoveryAndHunt(closure, 'qdrant');

  recordPrometheusMetric('petroshield_pipeline_runs_total', 1, {
    loopClosed: String(report.loopClosed),
  });

  return report;
}
