/**
 * SOC & Reflexo Ativo — Portão de Aprovação Humana (HITL via TUI)
 */
import { PlanoRespostaL3 } from './planejador_resposta_l3';
import { transicionarCorPacote, TransicaoCorPacote } from '../03_sistema_nervoso_agentes/maquina_estados_cores_pacotes';

export interface ReciboAprovacaoHitl {
  readonly plano: PlanoRespostaL3;
  readonly operadorTui: string;
  readonly transicaoCor: TransicaoCorPacote;
}

export function aprovarNoPortaoHitlTui(plano: PlanoRespostaL3): ReciboAprovacaoHitl {
  const idPacote = plano.caso.triagem.ordem.alerta.classificacao.idPacote;
  return {
    plano,
    operadorTui: 'analista-soc-senior-tui',
    transicaoCor: transicionarCorPacote(idPacote, 'CARMESIM_SOC_L2', 'VIOLETA_HITL_L3', 'Contenção aprovada via TUI'),
  };
}
