export interface IEmbeddingPort {
  embedText(text: string): Promise<number[]>;
}