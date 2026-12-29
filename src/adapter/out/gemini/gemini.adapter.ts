import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenAI } from '@google/genai';
import { IEmbeddingPort } from '../../../domain/src/interface/embedding.port';
import { ILlmPort } from '../../../domain/src/interface/llm.port';

@Injectable()
export class GeminiAdapter implements IEmbeddingPort, ILlmPort {
  private readonly ai: GoogleGenAI;
  private readonly embeddingModel: string;
  private readonly chatModel: string;

  constructor(private readonly config: ConfigService) {
    const apiKey = this.config.get<string>('GEMINI_API_KEY');
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY no está configurada en el .env');
    }

    this.ai = new GoogleGenAI({ apiKey });
    this.embeddingModel =
      this.config.get<string>('GEMINI_EMBEDDING_MODEL') ?? 'text-embedding-004';
    this.chatModel =
      this.config.get<string>('GEMINI_CHAT_MODEL') ?? 'gemini-2.5-flash';
  }

  async embedText(text: string): Promise<number[]> {
    const response = await this.ai.models.embedContent({
      model: this.embeddingModel,
      contents: text,
      config: {
        outputDimensionality: 768, // Coincide con vector(768) en Neon
      },
    });

    const values = response.embeddings?.[0]?.values;
    if (!values || values.length === 0) {
      throw new Error('No se pudo generar el embedding con Gemini');
    }

    return values;
  }

  async generateAnswer(question: string, contextChunks: string[]): Promise<string> {
    const context =
      contextChunks.length > 0
        ? contextChunks.map((c, i) => `[Fuente ${i + 1}]: ${c}`).join('\n\n')
        : 'No hay fuentes educativas disponibles para esta consulta.';

    const systemInstruction = `
Eres un asistente virtual educativo para MIPYMES (Sparkassenstiftung Alemana).
Reglas estrictas:
- Responde únicamente con orientación educativa basada en las fuentes provistas.
- NUNCA realices evaluaciones, aprobaciones ni rechazos de crédito.
- Usa un lenguaje claro, cercano y conciso (pensado para usuarios en móvil).
- Si la pregunta pide una decisión de crédito o no está en las fuentes, indícalo con respeto y sugiere contactar a una persona asesora.
`.trim();

    const response = await this.ai.models.generateContent({
      model: this.chatModel,
      contents: `Contexto educativo:\n${context}\n\nPregunta del usuario:\n${question}`,
      config: {
        systemInstruction,
        temperature: 0.2,
      },
    });

    return response.text ?? 'No pude generar una respuesta en este momento.';
  }
}