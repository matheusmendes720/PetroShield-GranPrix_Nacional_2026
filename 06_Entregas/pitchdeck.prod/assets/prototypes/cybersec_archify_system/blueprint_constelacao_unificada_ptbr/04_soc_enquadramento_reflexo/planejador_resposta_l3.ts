/**
 * SOC & Reflexo Ativo — Planejador de Resposta Nível 3 (Playbooks)
 */
import { CasoEnquadramentoL2 } from './enquadramento_l2_mitre_lgpd';

export interface PlanoRespostaL3 {
  readonly caso: CasoEnquadramentoL2;
  readonly playbookId: string;
  readonly exigeAprovacaoHitl: boolean;
}

export function planejarRespostaL3(caso: CasoEnquadramentoL2): PlanoRespostaL3 {
  return {
    caso,
    playbookId: 'PB-PETROSHIELD-ISOLAR-E-FECHAR-09',
    exigeAprovacaoHitl: true,
  };
}
