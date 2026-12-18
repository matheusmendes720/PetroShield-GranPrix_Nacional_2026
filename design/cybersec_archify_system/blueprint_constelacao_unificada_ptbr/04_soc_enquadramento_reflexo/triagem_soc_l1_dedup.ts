/**
 * SOC & Reflexo Ativo — Triagem SOC Nível 1 (Deduplicação e Prioridade)
 */
import { OrdemOrquestracaoSupervisor } from '../03_sistema_nervoso_agentes/orquestrador_supervisor_langgraph';
import { transicionarCorPacote, TransicaoCorPacote } from '../03_sistema_nervoso_agentes/maquina_estados_cores_pacotes';

export interface ResultadoTriagemL1 {
  readonly ordem: OrdemOrquestracaoSupervisor;
  readonly scorePrioridade: number;
  readonly transicaoCor: TransicaoCorPacote;
}

export function executarTriagemSocL1(ordem: OrdemOrquestracaoSupervisor): ResultadoTriagemL1 {
  const idPacote = ordem.alerta.classificacao.idPacote;
  return {
    ordem,
    scorePrioridade: 94,
    transicaoCor: transicionarCorPacote(idPacote, 'AMBAR_ALERTA_DLP', 'LARANJA_TRIAGEM_L1', 'Triagem L1 priorizada'),
  };
}
