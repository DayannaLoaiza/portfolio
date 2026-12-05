import { getLlmsTxt } from "@/lib/markdown";
import { textResponse } from "@/lib/text-response";

/*
 * Indice para modelos de IA (propuesta llmstxt.org). Ningun proveedor ha
 * confirmado que lo lea; sale de los mismos datos, asi que no cuesta mantenerlo.
 */
export const dynamic = "force-static";

export function GET() {
  return textResponse(getLlmsTxt(), { contentType: "text/plain" });
}
