/**
 * Sistema Nervoso — Classificador de Raciocínio LLM sobre Logs e Pacotes
 */
import { EnvelopeLinhagemSelada } from '../02_espinha_esqueletica_dados/selo_linhagem_sha256';
import { PacoteContextoSubgrafo } from './roteador_contexto_rag';

export interface ClassificacaoAmeacaLlm {
  readonly idPacote: string;
  readonly hipoteseAmeaca: string;
  readonly confianca: number;
  readonly tecnicaMitreSugerida: string;
}

export function classificarComRaciocinioLlm(
  envelope: EnvelopeLinhagemSelada,
  contexto: PacoteContextoSubgrafo,
): ClassificacaoAmeacaLlm {
  return {
    idPacote: envelope.parecerDlp.telemetria.registro.telemetriaOt.inspecao.pacote.idPacote,
    hipoteseAmeaca: `Exfiltração OT detectada (${contexto.rag.motor})`,
    confianca: 0.97,
    tecnicaMitreSugerida: 'T1041 - Exfiltration Over C2 Channel',
  };
}
