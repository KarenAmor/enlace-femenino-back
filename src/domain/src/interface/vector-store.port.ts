export interface KnowledgeChunk {
  id: string;
  topic: string;
  country: string | null;
  content: string;
  score: number;
}

export interface IVectorStorePort {
  saveChunk(params: {
    topic: string;
    country?: string;
    content: string;
    metadata?: Record<string, unknown>;
    embedding: number[];
  }): Promise<void>;

  similaritySearch(
    embedding: number[],
    limit?: number,
    country?: string,
  ): Promise<KnowledgeChunk[]>;
}