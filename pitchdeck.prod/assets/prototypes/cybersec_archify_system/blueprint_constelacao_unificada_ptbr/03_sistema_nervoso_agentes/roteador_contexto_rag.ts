/**
 * Sistema Nervoso — Roteador de Contexto RAG Multi-Subgrafo
 */
import { ContextoRecuperadoRag } from '../02_espinha_esqueletica_dados/cortex_memoria_chroma_qdrant_pgvector';

export interface PacoteContextoSubgrafo {
  readonly subgrafoAlvo: 'monitor' | 'detect' | 'analyse' | 'respond';
  readonly rag: ContextoRecuperadoRag;
}

export function rotearContextoRag(
  subgrafoAlvo: PacoteContextoSubgrafo['subgrafoAlvo'],
  rag: ContextoRecuperadoRag,
): PacoteContextoSubgrafo {
  return { subgrafoAlvo, rag };
}
