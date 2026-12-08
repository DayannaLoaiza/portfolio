import { isChatEnabled } from "@/lib/chat/config";
import { CHAT_LIMITS } from "@/lib/chat/limits";
import { buildSystemPrompt } from "@/lib/chat/prompt";
import { streamChat } from "@/lib/chat/provider";
import { parseChatRequest } from "@/lib/chat/validate";
import type { ChatErrorCode } from "@/types/chat";

/*
 * Chat sobre el contenido del portafolio. POST con `{ locale, messages }`;
 * responde la respuesta del modelo como texto en streaming. No registra el
 * contenido de las preguntas ni de las respuestas.
 */

/**
 * Gemma 4 razona antes de responder (hasta 4096 tokens de salida): margen
 * amplio, dentro de los 300 s de Vercel Hobby con Fluid compute. `maxDuration`
 * limita tambien el streaming de la respuesta.
 */
export const maxDuration = 120;

const UPSTREAM_TIMEOUT_MS = 110_000;

function chatError(error: ChatErrorCode, status: number): Response {
  return Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });
}

/**
 * Solo peticiones del propio sitio (produccion, previews o localhost): el
 * navegador fija `Origin`, asi otra web no puede usar el chat. Los scripts lo
 * pueden falsificar: para eso esta la regla de rate limit del firewall.
 */
function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Generador → stream de bytes; si el visitante corta, se cancela el proveedor. */
function toTextStream(chunks: AsyncGenerator<string>): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  return new ReadableStream({
    async pull(controller) {
      try {
        const { value, done } = await chunks.next();
        if (done) controller.close();
        else controller.enqueue(encoder.encode(value));
      } catch (error) {
        controller.error(error);
      }
    },
    async cancel() {
      await chunks.return(undefined);
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  if (!isChatEnabled()) return chatError("unavailable", 503);
  if (!isSameOrigin(request)) return chatError("forbidden", 403);

  if (Number(request.headers.get("content-length") ?? 0) > CHAT_LIMITS.maxBodyBytes) {
    return chatError("invalid", 413);
  }
  const raw = await request.text();
  if (new TextEncoder().encode(raw).length > CHAT_LIMITS.maxBodyBytes) {
    return chatError("invalid", 413);
  }

  const chat = parseChatRequest(raw);
  if (!chat) return chatError("invalid", 400);

  const result = await streamChat({
    system: buildSystemPrompt(chat.locale),
    messages: chat.messages,
    signal: AbortSignal.any([request.signal, AbortSignal.timeout(UPSTREAM_TIMEOUT_MS)]),
  });
  if (!result.ok) return chatError(result.error, result.error === "quota" ? 429 : 502);

  return new Response(toTextStream(result.chunks), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
