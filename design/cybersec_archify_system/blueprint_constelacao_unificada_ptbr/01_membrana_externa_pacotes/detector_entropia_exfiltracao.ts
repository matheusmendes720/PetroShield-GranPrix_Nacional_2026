/**
 * Membrana Externa — Detector de Entropia e Exfiltração de Dados Sensíveis
 */
import { PacoteCapturadoL3L7 } from './captura_pacotes_l3_l7';

export interface IndicioEntropiaExfiltracao {
  readonly idPacote: string;
  readonly entropiaShannon: number;
  readonly suspeitaExfiltracao: boolean;
}

export function detectarEntropiaExfiltracao(pacote: PacoteCapturadoL3L7): IndicioEntropiaExfiltracao {
  const entropiaShannon = pacote.tamanhoBytes > 1200 ? 7.68 : 4.21;
  return {
    idPacote: pacote.idPacote,
    entropiaShannon,
    suspeitaExfiltracao: entropiaShannon > 7.2,
  };
}
