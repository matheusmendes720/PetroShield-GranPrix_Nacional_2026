import { PacketProbeFrame } from '../membrana_externa/packet_probe_l3_l7';
import { SiemScadaEvent } from '../membrana_externa/siem_scada_bridge';

export interface SensitiveDataTag {
  readonly classification: 'PUBLIC' | 'INTERNAL' | 'LGPD_PII' | 'OT_SECRET' | 'CREDENTIAL_LEAK';
  readonly confidence: number;
  readonly matchedMembraneRule: string;
}

export function classifySensitiveMembrane(frame: PacketProbeFrame, event: SiemScadaEvent): SensitiveDataTag {
  if (frame.payloadEntropy > 7.2 || event.severityHint === 'critical') {
    return {
      classification: 'OT_SECRET',
      confidence: 0.96,
      matchedMembraneRule: 'DLP-OT-EXFIL-001',
    };
  }
  return {
    classification: 'INTERNAL',
    confidence: 0.88,
    matchedMembraneRule: 'DLP-BASE-000',
  };
}
