import { notFound } from "next/navigation";
import { LOCALES, hasLocale } from "@/i18n/config";
import { homePath } from "@/i18n/routing";
import { getHomeMarkdown } from "@/lib/markdown";
import { absoluteUrl } from "@/lib/site";
import { textResponse } from "@/lib/text-response";

/*
 * Home en Markdown. URL publica: `/index.md` y `/en/index.md`, o la home con
 * `Accept: text/markdown` (rewrites de `src/i18n/routing.ts`).
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function GET(_request: Request, { params }: RouteContext<"/[lang]/md">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return textResponse(getHomeMarkdown(lang), {
    contentType: "text/markdown",
    canonicalUrl: absoluteUrl(homePath(lang)),
  });
}
