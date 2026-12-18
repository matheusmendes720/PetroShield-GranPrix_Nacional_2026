import { LineageEnvelope } from '../espinha_esqueletica/schema_lineage_spine';

export type VectorStoreBackend = 'chroma' | 'qdrant' | 'pgvector';

export interface MemoryRecallResult {
  readonly backend: VectorStoreBackend;
  readonly matchedIds: string[];
  readonly similarityScore: number;
}

export function indexInOuterMemory(envelope: LineageEnvelope, backend: VectorStoreBackend = 'qdrant'): MemoryRecallResult {
  return {
    backend,
    matchedIds: [envelope.checksum],
    similarityScore: 0.94,
  };
}
