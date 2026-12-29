export interface ILlmPort {
  generateAnswer(prompt: string, contextChunks: string[]): Promise<string>;
}