/**
 * Crawlers de buscadores y asistentes de IA que el sitio permite de forma
 * explicita en robots.txt. Unica fuente: agregar o quitar un bot es una linea.
 *
 * - `search`: indexa para las respuestas con fuentes del buscador o asistente.
 * - `user`: lee una pagina cuando un usuario se lo pide al asistente. Algunos
 *   proveedores avisan que robots.txt puede no aplicar a estas lecturas.
 * - `training`: recoge contenido para entrenar modelos. Se permite a proposito:
 *   el contenido es publico y la meta es que los modelos conozcan el perfil.
 */
export interface Crawler {
  token: string;
  provider: string;
  purpose: "search" | "user" | "training";
}

export const AI_CRAWLERS: readonly Crawler[] = [
  // https://developers.openai.com/api/docs/bots
  { token: "OAI-SearchBot", provider: "OpenAI", purpose: "search" },
  { token: "ChatGPT-User", provider: "OpenAI", purpose: "user" },
  { token: "GPTBot", provider: "OpenAI", purpose: "training" },
  // https://support.claude.com/en/articles/8896518
  { token: "Claude-SearchBot", provider: "Anthropic", purpose: "search" },
  { token: "Claude-User", provider: "Anthropic", purpose: "user" },
  { token: "ClaudeBot", provider: "Anthropic", purpose: "training" },
  // https://developers.google.com/crawling/docs/google-extended
  // Token de control (no es un bot): entrenamiento y grounding en la app Gemini.
  // AI Overviews y AI Mode dependen de Googlebot y de Search Console.
  { token: "Google-Extended", provider: "Google", purpose: "training" },
  // https://docs.perplexity.ai/docs/resources/perplexity-crawlers
  { token: "PerplexityBot", provider: "Perplexity", purpose: "search" },
  { token: "Perplexity-User", provider: "Perplexity", purpose: "user" },
  // https://support.apple.com/en-us/119829
  { token: "Applebot", provider: "Apple", purpose: "search" },
  { token: "Applebot-Extended", provider: "Apple", purpose: "training" },
  // Indice de Bing: Copilot y otros asistentes que lo usan.
  { token: "bingbot", provider: "Microsoft", purpose: "search" },
  // https://duckduckgo.com/duckduckgo-help-pages/results/duckassistbot
  { token: "DuckAssistBot", provider: "DuckDuckGo", purpose: "search" },
  // https://developers.facebook.com/docs/sharing/webmasters/web-crawlers
  { token: "meta-externalagent", provider: "Meta", purpose: "training" },
  // https://commoncrawl.org/ccbot (corpus abierto que usan muchos modelos)
  { token: "CCBot", provider: "Common Crawl", purpose: "training" },
];
