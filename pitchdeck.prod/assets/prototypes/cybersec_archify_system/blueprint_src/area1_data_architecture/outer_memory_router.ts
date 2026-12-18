export type MemoryStore = 'chroma' | 'qdrant' | 'pgvector';

export interface ContextHit {
  hitId: string;
  store: MemoryStore;
  similarity: number;
  mitreTechniqueId: string;
  summary: string;
  playbookRef: string;
}

export interface MemoryLessonRecord {
  lessonId: string;
  store: MemoryStore;
  persistedAt: string;
  tags: string[];
  summary: string;
}

export function queryOuterMemory(
  queryText: string,
  preferredStore: MemoryStore = 'qdrant',
  topK = 3
): ContextHit[] {
  const baseHits: ContextHit[] = [
    {
      hitId: `mem-${preferredStore}-01`,
      store: preferredStore,
      similarity: 0.94,
      mitreTechniqueId: 'T0831',
      summary: `Historical match for "${queryText.slice(0, 48)}" — Manipulation of Control in OT PLC`,
      playbookRef: 'PB-OT-ISOLATION-04',
    },
    {
      hitId: `mem-${preferredStore}-02`,
      store: preferredStore,
      similarity: 0.87,
      mitreTechniqueId: 'T1078',
      summary: 'Prior lateral movement via compromised service account credentials',
      playbookRef: 'PB-IAM-REVOKE-02',
    },
  ];

  return baseHits.slice(0, topK);
}

export function persistLessonToMemory(
  store: MemoryStore,
  summary: string,
  tags: string[]
): MemoryLessonRecord {
  return {
    lessonId: `lesson-${store}-${Date.now().toString(36)}`,
    store,
    persistedAt: new Date().toISOString(),
    tags,
    summary,
  };
}
