/**
 * Espinha Esquelética — Córtex de Memória Externa (Chroma, Qdrant e pgvector)
 */
import { EnvelopeLinhagemSelada } from './selo_linhagem_sha256';

export type MotorVetorial = 'chroma' | 'qdrant' | 'pgvector';

export interface ContextoRecuperadoRag {
  readonly motor: MotorVetorial;
  readonly similaridade: number;
  readonly assinaturasCorrelatas: string[];
}

export function consultarCortexMemoriaExterna(
  envelope: EnvelopeLinhagemSelada,
  motor: MotorVetorial = 'qdrant',
): ContextoRecuperadoRag {
  return {
    motor,
    similaridade: 0.95,
    assinaturasCorrelatas: [envelope.hashSha256, 'MITRE-T1041-OT-EXFIL'],
  };
}
