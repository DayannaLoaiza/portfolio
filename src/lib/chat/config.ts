/**
 * Configuracion del proveedor del chat (solo servidor). Las credenciales viven
 * en variables de entorno sin `NEXT_PUBLIC_`, asi nunca llegan al navegador.
 *
 * - `CLOUDFLARE_ACCOUNT_ID` + `CLOUDFLARE_AI_API_TOKEN`: Workers AI (token con
 *   permisos Workers AI Read/Edit). Sin ellos el chat no se muestra.
 * - `CHAT_MODEL` (opcional): modelo de Workers AI.
 * - `CHAT_BASE_URL` (opcional): otra URL base compatible con OpenAI (pruebas
 *   locales o un gateway).
 * - `CHAT_ENABLED=false`: apaga el chat sin borrar las credenciales.
 *
 * El layout es estatico: un cambio de estas variables pide un nuevo deploy.
 */

/** Gemma 4 26B: disponible en el plan Workers Free, contexto de 256k tokens. */
const DEFAULT_MODEL = "@cf/google/gemma-4-26b-a4b-it";

export interface ChatProviderConfig {
  /** URL base compatible con OpenAI (sin `/chat/completions`). */
  baseUrl: string;
  apiKey: string;
  model: string;
}

export function getChatProviderConfig(): ChatProviderConfig | null {
  if (process.env.CHAT_ENABLED === "false") return null;
  const apiKey = process.env.CLOUDFLARE_AI_API_TOKEN;
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const baseUrl =
    process.env.CHAT_BASE_URL ||
    (accountId ? `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/v1` : "");
  if (!apiKey || !baseUrl) return null;
  return {
    baseUrl: baseUrl.replace(/\/+$/, ""),
    apiKey,
    model: process.env.CHAT_MODEL || DEFAULT_MODEL,
  };
}

export function isChatEnabled(): boolean {
  return getChatProviderConfig() !== null;
}
