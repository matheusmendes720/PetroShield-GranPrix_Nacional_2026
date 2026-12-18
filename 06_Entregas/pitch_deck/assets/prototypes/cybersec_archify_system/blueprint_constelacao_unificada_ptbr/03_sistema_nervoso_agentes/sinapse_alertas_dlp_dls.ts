/**
 * Sistema Nervoso — Sinapse de Alertas DLP / DLS
 */
import { ClassificacaoAmeacaLlm } from './classificador_raciocinio_llm';
import { transicionarCorPacote, TransicaoCorPacote } from './maquina_estados_cores_pacotes';

export interface AlertaSinapseDlpDls {
  readonly idAlerta: string;
  readonly classificacao: ClassificacaoAmeacaLlm;
  readonly transicaoCor: TransicaoCorPacote;
}

export function dispararSinapseDlpDls(classificacao: ClassificacaoAmeacaLlm): AlertaSinapseDlpDls {
  return {
    idAlerta: `dlp-${classificacao.idPacote}`,
    classificacao,
    transicaoCor: transicionarCorPacote(
      classificacao.idPacote,
      'CIANO_INGRESSO',
      'AMBAR_ALERTA_DLP',
      'Alerta DLP/DLS disparado pelo classificador LLM',
    ),
  };
}
