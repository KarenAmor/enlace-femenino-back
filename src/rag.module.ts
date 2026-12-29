import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GeminiAdapter } from './adapter/out/gemini/gemini.adapter';
import { PgVectorRepository } from './adapter/out/postgres/pgvector.repository';

@Module({
  imports: [ConfigModule],
  providers: [
    GeminiAdapter,
    PgVectorRepository,
    { provide: 'IEmbeddingPort', useExisting: GeminiAdapter },
    { provide: 'ILlmPort', useExisting: GeminiAdapter },
    { provide: 'IVectorStorePort', useClass: PgVectorRepository },
  ],
  exports: ['IEmbeddingPort', 'ILlmPort', 'IVectorStorePort'],
})
export class RagModule {}