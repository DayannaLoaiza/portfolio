import { socialLinks } from "@/data/social";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { homePath } from "@/i18n/routing";
import { getChatFacts } from "@/lib/chat/facts";
import { getExperiences } from "@/lib/content";
import { getCvLink } from "@/lib/cv";
import { getHomeMarkdown, getProjectMarkdown } from "@/lib/markdown";
import { getProjects } from "@/lib/projects";
import { FULL_NAME, absoluteUrl } from "@/lib/site";

/*
 * Contexto del chat: todo el contenido del portafolio en un idioma (cabe entero
 * en el prompt, sin RAG). Sale de los mismos generadores que la version
 * Markdown, con enlaces a las paginas HTML porque las respuestas las leen
 * personas. Agrega las `responsibilities` de la experiencia (publicas en el
 * JSON-LD, no visibles en la interfaz) para responder sobre todos los empleos.
 */

/** Presupuesto aproximado del contexto (≈ 3,5 caracteres por token). */
const CONTEXT_TOKEN_BUDGET = 14_000;
const CHARS_PER_TOKEN = 3.5;

function responsibilitiesBlock(locale: Locale): string {
  const t = getDictionary(locale);
  const items = getExperiences(locale, t.experience)
    .filter((exp) => exp.responsibilities?.length)
    .map(
      (exp) =>
        `### ${exp.role} — ${exp.company}\n\n${exp.responsibilities!.map((r) => `- ${r}`).join("\n")}`,
    );
  return [`## ${t.experience.title}: responsibilities`, ...items].join("\n\n");
}

/** Unicas URLs que el modelo puede enlazar (el panel solo enlaza las del sitio y `mailto:`). */
function pagesBlock(locale: Locale): string {
  const t = getDictionary(locale);
  const cv = getCvLink(locale, t.common);
  const lines = [
    `- ${FULL_NAME} — ${t.common.home}: ${absoluteUrl(homePath(locale))}`,
    ...getProjects(locale).map((p) => `- ${p.title}: ${absoluteUrl(p.href)}`),
    `- ${cv.label} (PDF): ${absoluteUrl(cv.href)}`,
    ...socialLinks.map((l) => `- ${l.name}: ${l.url}`),
  ];
  return lines.join("\n");
}

/** Baja un nivel los encabezados para que queden bajo "# PORTFOLIO CONTENT". */
const demoteHeadings = (markdown: string) => markdown.replace(/^(#+) /gm, "#$1 ");

/** Se arma una vez por idioma (`buildSystemPrompt` guarda el resultado). */
export function getChatContext(locale: Locale): string {
  const opts = { links: "html" } as const;
  const context = [
    "# COMPUTED FACTS",
    getChatFacts(locale),
    "# PAGES",
    pagesBlock(locale),
    "# PORTFOLIO CONTENT",
    demoteHeadings(getHomeMarkdown(locale, opts)),
    demoteHeadings(responsibilitiesBlock(locale)),
    ...getProjects(locale).map((p) => demoteHeadings(getProjectMarkdown(p, locale, opts))),
  ].join("\n\n");

  const estimatedTokens = Math.round(context.length / CHARS_PER_TOKEN);
  if (estimatedTokens > CONTEXT_TOKEN_BUDGET) {
    console.warn(
      `[chat] El contexto (${locale}) ronda los ${estimatedTokens} tokens, por encima del presupuesto de ${CONTEXT_TOKEN_BUDGET}: cada pregunta gasta mas cuota.`,
    );
  }

  return context;
}
