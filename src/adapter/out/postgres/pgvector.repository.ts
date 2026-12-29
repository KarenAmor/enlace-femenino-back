import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import {
  IVectorStorePort,
  KnowledgeChunk,
} from '../../../domain/src/interface/vector-store.port';

@Injectable()
export class PgVectorRepository implements IVectorStorePort {
  constructor(private readonly dataSource: DataSource) {}

  async saveChunk(params: {
    topic: string;
    country?: string;
    content: string;
    metadata?: Record<string, unknown>;
    embedding: number[];
  }): Promise<void> {
    const vectorStr = `[${params.embedding.join(',')}]`;

    await this.dataSource.query(
      `INSERT INTO knowledge_chunks (topic, country, content, metadata, embedding)
       VALUES ($1, $2, $3, $4::jsonb, $5::vector)`,
      [
        params.topic,
        params.country ?? null,
        params.content,
        JSON.stringify(params.metadata ?? {}),
        vectorStr,
      ],
    );
  }

  async similaritySearch(
    embedding: number[],
    limit = 4,
    country?: string,
  ): Promise<KnowledgeChunk[]> {
    const vectorStr = `[${embedding.join(',')}]`;

    if (country) {
      return this.dataSource.query(
        `SELECT id, topic, country, content, 1 - (embedding <=> $1::vector) AS score
         FROM knowledge_chunks
         WHERE country = $2 OR country IS NULL
         ORDER BY embedding <=> $1::vector
         LIMIT $3`,
        [vectorStr, country, limit],
      );
    }

    return this.dataSource.query(
      `SELECT id, topic, country, content, 1 - (embedding <=> $1::vector) AS score
       FROM knowledge_chunks
       ORDER BY embedding <=> $1::vector
       LIMIT $2`,
      [vectorStr, limit],
    );
  }
}