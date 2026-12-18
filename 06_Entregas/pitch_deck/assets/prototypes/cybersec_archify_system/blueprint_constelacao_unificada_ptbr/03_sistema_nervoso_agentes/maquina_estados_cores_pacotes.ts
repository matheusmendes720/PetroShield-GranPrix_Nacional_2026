/**
 * Sistema Nervoso — Máquina de Estados de Cores dos Pacotes ao Vivo
 * Ciano -> Âmbar (DLP) -> Laranja (L1) -> Carmesim (L2 SOC) -> Violeta (L3 HITL) -> Esmeralda (Fechado)
 */
export type CorCamadaPacote =
  | 'CIANO_INGRESSO'
  | 'AMBAR_ALERTA_DLP'
  | 'LARANJA_TRIAGEM_L1'
  | 'CARMESIM_SOC_L2'
  | 'VIOLETA_HITL_L3'
  | 'ESMERALDA_VULN_FECHADA';

export interface TransicaoCorPacote {
  readonly idPacote: string;
  readonly de: CorCamadaPacote;
  readonly para: CorCamadaPacote;
  readonly hex: string;
  readonly justificativa: string;
}

const PALETA_HEX: Record<CorCamadaPacote, string> = {
  CIANO_INGRESSO: '#06B6D4',
  AMBAR_ALERTA_DLP: '#F59E0B',
  LARANJA_TRIAGEM_L1: '#F97316',
  CARMESIM_SOC_L2: '#EF4444',
  VIOLETA_HITL_L3: '#8B5CF6',
  ESMERALDA_VULN_FECHADA: '#10B981',
};

export function transicionarCorPacote(
  idPacote: string,
  de: CorCamadaPacote,
  para: CorCamadaPacote,
  justificativa: string,
): TransicaoCorPacote {
  return { idPacote, de, para, hex: PALETA_HEX[para], justificativa };
}
