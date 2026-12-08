import { hasLocale, type Locale } from "@/i18n/config";
import { CHAT_LIMITS } from "@/lib/chat/limits";
import type { ChatMessage } from "@/types/chat";

export interface ChatRequest {
  locale: Locale;
  messages: ChatMessage[];
}

/** Mensajes aceptados en el cuerpo antes de recortar el historial. */
const MAX_INCOMING_MESSAGES = 20;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/**
 * Une turnos seguidos del mismo rol (una respuesta fallida deja dos preguntas
 * seguidas, y varios modelos exigen alternar) y conserva los ultimos N,
 * empezando siempre por una pregunta.
 */
function normalizeHistory(messages: ChatMessage[]): ChatMessage[] {
  const merged: ChatMessage[] = [];
  for (const message of messages) {
    const last = merged.at(-1);
    if (last?.role === message.role) last.content = `${last.content}\n\n${message.content}`;
    else merged.push({ ...message });
  }
  const recent = merged.slice(-CHAT_LIMITS.historyMessages);
  return recent[0]?.role === "assistant" ? recent.slice(1) : recent;
}

/**
 * Valida el cuerpo de `/api/chat`. Solo roles `user` y `assistant` (nadie puede
 * inyectar un mensaje `system`), textos acotados y la ultima entrada es una
 * pregunta. Devuelve `null` ante cualquier forma inesperada.
 */
export function parseChatRequest(raw: string): ChatRequest | null {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!isRecord(data)) return null;

  const { locale, messages } = data;
  if (typeof locale !== "string" || !hasLocale(locale)) return null;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_INCOMING_MESSAGES) {
    return null;
  }

  const parsed: ChatMessage[] = [];
  for (const message of messages) {
    if (!isRecord(message)) return null;
    const { role, content } = message;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim();
    const max = role === "user" ? CHAT_LIMITS.maxQuestionChars : CHAT_LIMITS.maxAnswerChars;
    if (text.length === 0 || text.length > max) return null;
    parsed.push({ role, content: text });
  }
  if (parsed.at(-1)?.role !== "user") return null;

  return { locale, messages: normalizeHistory(parsed) };
}
