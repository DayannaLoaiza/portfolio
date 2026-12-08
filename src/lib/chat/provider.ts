import { getChatProviderConfig } from "@/lib/chat/config";
import type { ChatMessage } from "@/types/chat";

/*
 * Llamada al modelo, aislada del Route Handler: hoy Workers AI por su endpoint
 * compatible con OpenAI (`/chat/completions` con `stream: true`). Otro
 * proveedor con SDK propio (p. ej. Claude con `@anthropic-ai/sdk`) solo
 * necesita otra implementacion de `streamChat` con la misma firma.
 */

/**
 * Tope de salida. En Gemma 4 el razonamiento cuenta como tokens de salida
 * (un "Hola" razona ~190): con 800 se agotaba antes de escribir la respuesta.
 * Solo se pagan los tokens generados, no el tope.
 */
const MAX_COMPLETION_TOKENS = 4096;

/** Muestreo recomendado por Google para Gemma 4 en todos los casos de uso. */
const SAMPLING = { temperature: 1.0, top_p: 0.95 } as const;

/**
 * Razonamiento encendido a proposito: mejora las preguntas abiertas
 * (resumenes, comparaciones, encaje con un rol). Llega en `reasoning_content`
 * y nunca se muestra ni se reenvia en el historial (pauta de Google).
 * `chat_template_kwargs` es propio de Workers AI: solo para modelos `@cf/`.
 */
const WORKERS_AI_OPTIONS = { chat_template_kwargs: { enable_thinking: true } } as const;

/** Codigo de Workers AI para la cuota diaria gratis agotada (otros 429, como 3040, son saturacion). */
const DAILY_QUOTA_ERROR_CODE = 3036;

export type ChatProviderError = "quota" | "unavailable";

export type ChatStreamResult =
  | { ok: true; chunks: AsyncGenerator<string> }
  | { ok: false; error: ChatProviderError };

interface StreamChatInput {
  system: string;
  messages: ChatMessage[];
  signal: AbortSignal;
}

export async function streamChat({ system, messages, signal }: StreamChatInput): Promise<ChatStreamResult> {
  const config = getChatProviderConfig();
  if (!config) return { ok: false, error: "unavailable" };

  let response: Response;
  try {
    response = await fetch(`${config.baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: config.model,
        stream: true,
        stream_options: { include_usage: true },
        max_completion_tokens: MAX_COMPLETION_TOKENS,
        ...SAMPLING,
        ...(config.model.startsWith("@cf/") ? WORKERS_AI_OPTIONS : {}),
        messages: [{ role: "system", content: system }, ...messages],
      }),
      signal,
      cache: "no-store",
    });
  } catch {
    return { ok: false, error: "unavailable" };
  }

  if (!response.ok || !response.body) {
    // Solo codigos: nunca el contenido de la conversacion.
    const codes = await readErrorCodes(response);
    console.warn(`[chat] El proveedor respondio ${response.status}${codes.length ? ` (codigo ${codes.join(",")})` : ""}`);
    return { ok: false, error: toProviderError(response.status, codes) };
  }

  return { ok: true, chunks: readContentDeltas(response.body) };
}

/** 429 → cuota solo si es la diaria (o si no se sabe); saturacion u otros → no disponible. */
function toProviderError(status: number, codes: number[]): ChatProviderError {
  if (status !== 429) return "unavailable";
  return codes.length === 0 || codes.includes(DAILY_QUOTA_ERROR_CODE) ? "quota" : "unavailable";
}

/** Codigos de error del cuerpo (`errors[].code` de Cloudflare o `error.code` de OpenAI). */
async function readErrorCodes(response: Response): Promise<number[]> {
  try {
    const data: unknown = await response.json();
    if (typeof data !== "object" || data === null) return [];
    const { errors, error } = data as { errors?: unknown; error?: unknown };
    const candidates = [...(Array.isArray(errors) ? errors : []), error];
    return candidates
      .map((item) => Number((item as { code?: unknown } | null)?.code))
      .filter((code) => Number.isInteger(code));
  } catch {
    await response.body?.cancel().catch(() => {});
    return [];
  }
}

interface SseEvent {
  content?: string;
  finishReason?: string;
  /** `usage` del ultimo fragmento (con `stream_options.include_usage`). */
  usage?: { completion_tokens?: number; neurons?: number };
}

const DONE = Symbol("done");

/** Una linea SSE → texto de la respuesta y metadatos (ignora el razonamiento). */
function parseSseLine(line: string): SseEvent | typeof DONE | null {
  const trimmed = line.trim();
  if (!trimmed.startsWith("data:")) return null;
  const payload = trimmed.slice(5).trim();
  if (payload === "[DONE]") return DONE;
  try {
    const data = JSON.parse(payload);
    const choice = data?.choices?.[0];
    const content = choice?.delta?.content;
    return {
      content: typeof content === "string" && content.length > 0 ? content : undefined,
      finishReason: typeof choice?.finish_reason === "string" ? choice.finish_reason : undefined,
      usage: typeof data?.usage === "object" && data.usage !== null ? data.usage : undefined,
    };
  } catch {
    return null;
  }
}

const formatNumber = (value: number | undefined) =>
  typeof value === "number" ? String(Math.round(value * 100) / 100) : "?";

async function* readContentDeltas(body: ReadableStream<Uint8Array>): AsyncGenerator<string> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let hasText = false;
  let finishReason: string | undefined;
  let usage: SseEvent["usage"];
  let completed = false;

  const handle = (event: SseEvent): string | undefined => {
    finishReason = event.finishReason ?? finishReason;
    usage = event.usage ?? usage;
    if (event.content) hasText = true;
    return event.content;
  };

  try {
    read: while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        const event = parseSseLine(line);
        if (event === DONE) break read;
        const content = event && handle(event);
        if (content) yield content;
      }
    }
    const last = parseSseLine(buffer + decoder.decode());
    const content = last && last !== DONE ? handle(last) : undefined;
    if (content) yield content;
    completed = true;
  } finally {
    // Corta la respuesta del proveedor si el visitante cancelo o hubo error.
    await reader.cancel().catch(() => {});
    // Solo numeros y codigos: nunca el contenido de la conversacion.
    if (completed) {
      console.info(
        `[chat] neuronas=${formatNumber(usage?.neurons)} tokens_salida=${formatNumber(usage?.completion_tokens)} finish=${finishReason ?? "?"}`,
      );
      if (!hasText) console.warn(`[chat] Respuesta sin texto (finish_reason=${finishReason ?? "?"})`);
    }
  }
}
