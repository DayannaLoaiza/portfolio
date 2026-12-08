/**
 * Respuesta de texto para las versiones Markdown y `/llms.txt`.
 * `Link rel="canonical"` apunta a la pagina HTML: Google lo admite en
 * recursos que no son HTML y consolida el contenido en ella (sin `noindex`).
 */
export function textResponse(
  body: string,
  { contentType, canonicalUrl }: { contentType: "text/markdown" | "text/plain"; canonicalUrl?: string },
): Response {
  const headers = new Headers({
    "Content-Type": `${contentType}; charset=utf-8`,
    "X-Content-Type-Options": "nosniff",
    Vary: "Accept",
  });
  if (canonicalUrl) headers.set("Link", `<${canonicalUrl}>; rel="canonical"`);
  return new Response(body, { headers });
}
