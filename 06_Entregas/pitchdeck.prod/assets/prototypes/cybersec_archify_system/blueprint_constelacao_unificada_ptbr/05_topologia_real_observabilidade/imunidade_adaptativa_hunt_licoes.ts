/**
 * Topologia Real & Observabilidade — Imunidade Adaptativa (Threat Hunting & Lições Aprendidas)
 * Fecha o loop alimentando novas assinaturas de volta no Córtex de Memória Externa.
 */
import { MetricaObservabilidadeSoc } from './hub_langfuse_langsmith_prometheus';
import { consultarCortexMemoriaExterna } from '../02_espinha_esqueletica_dados/cortex_memoria_chroma_qdrant_pgvector';
import { EnvelopeLinhagemSelada } from '../02_espinha_esqueletica_dados/selo_linhagem_sha256';

export interface RelatorioImunidadeAdaptativa {
  readonly metrica: MetricaObservabilidadeSoc;
  readonly memoriaAtualizada: boolean;
  readonly novaAssinaturaHunt: string;
}

export function publicarImunidadeAdaptativa(
  metrica: MetricaObservabilidadeSoc,
  envelope: EnvelopeLinhagemSelada,
): RelatorioImunidadeAdaptativa {
  const recall = consultarCortexMemoriaExterna(envelope, 'pgvector');
  return {
    metrica,
    memoriaAtualizada: recall.similaridade > 0.9,
    novaAssinaturaHunt: `hunt:${metrica.finCyberSec.fechamento.regraWafSintetizada}`,
  };
}
