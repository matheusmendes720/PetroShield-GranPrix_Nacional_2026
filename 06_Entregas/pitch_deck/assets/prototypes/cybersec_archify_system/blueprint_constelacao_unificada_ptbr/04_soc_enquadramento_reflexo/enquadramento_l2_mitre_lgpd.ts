/**
 * SOC & Reflexo Ativo — Enquadramento SOC Nível 2 (MITRE ATT&CK + LGPD)
 */
import { ResultadoTriagemL1 } from './triagem_soc_l1_dedup';
import { transicionarCorPacote, TransicaoCorPacote } from '../03_sistema_nervoso_agentes/maquina_estados_cores_pacotes';

export interface CasoEnquadramentoL2 {
  readonly triagem: ResultadoTriagemL1;
  readonly mitreTecnica: string;
  readonly enquadramentoLgpd: string;
  readonly transicaoCor: TransicaoCorPacote;
}

export function enquadrarSocL2MitreLgpd(triagem: ResultadoTriagemL1): CasoEnquadramentoL2 {
  const idPacote = triagem.ordem.alerta.classificacao.idPacote;
  return {
    triagem,
    mitreTecnica: triagem.ordem.alerta.classificacao.tecnicaMitreSugerida,
    enquadramentoLgpd: 'LGPD Art. 48 — Incidente Crítico de Dados Sensíveis',
    transicaoCor: transicionarCorPacote(idPacote, 'LARANJA_TRIAGEM_L1', 'CARMESIM_SOC_L2', 'Enquadramento MITRE + LGPD'),
  };
}
