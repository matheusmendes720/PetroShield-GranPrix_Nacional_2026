/**
 * Sistema Nervoso — Orquestrador Supervisor LangGraph (Multi-Agentes)
 */
import { AlertaSinapseDlpDls } from './sinapse_alertas_dlp_dls';
import { PacoteContextoSubgrafo } from './roteador_contexto_rag';

export interface OrdemOrquestracaoSupervisor {
  readonly alerta: AlertaSinapseDlpDls;
  readonly contexto: PacoteContextoSubgrafo;
  readonly subgrafoDestino: 'soc_enquadramento';
}

export function orquestrarSupervisorLangGraph(
  alerta: AlertaSinapseDlpDls,
  contexto: PacoteContextoSubgrafo,
): OrdemOrquestracaoSupervisor {
  return { alerta, contexto, subgrafoDestino: 'soc_enquadramento' };
}
