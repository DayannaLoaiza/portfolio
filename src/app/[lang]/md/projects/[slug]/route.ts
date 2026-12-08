import { notFound } from "next/navigation";
import { LOCALES, hasLocale } from "@/i18n/config";
import { getProjectMarkdown } from "@/lib/markdown";
import { getProjectBySlug, getProjects } from "@/lib/projects";
import { absoluteUrl } from "@/lib/site";
import { textResponse } from "@/lib/text-response";

/*
 * Caso de estudio en Markdown. URL publica: la del caso mas `.md`, o la del
 * caso con `Accept: text/markdown` (rewrites de `src/i18n/routing.ts`).
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => getProjects(lang).map((p) => ({ lang, slug: p.slug })));
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/[lang]/md/projects/[slug]">,
) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const project = getProjectBySlug(lang, slug);
  if (!project) notFound();
  return textResponse(getProjectMarkdown(project, lang), {
    contentType: "text/markdown",
    canonicalUrl: absoluteUrl(project.href),
  });
}
