import { getCaseSections, type CaseSectionId } from "@/components/organisms/ProjectCaseStudy/case-sections";
import { skillCategories } from "@/data/skills";
import { socialLinks } from "@/data/social";
import { LOCALES, LOCALE_META, X_DEFAULT_LOCALE, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { homePath, toMarkdownPath } from "@/i18n/routing";
import { getExperiences, getFeaturedCert, getListCerts, getTerminalLines } from "@/lib/content";
import { getCvLink } from "@/lib/cv";
import { getProjectPathResolver, getProjects, stripHtml } from "@/lib/projects";
import { FULL_NAME, absoluteUrl } from "@/lib/site";
import { techNames } from "@/lib/tech-names";
import type { Dictionary } from "@/types/i18n";
import type { Project } from "@/types/project";

/*
 * Version Markdown de las paginas para agentes de IA (unas 35 veces mas
 * liviana que el HTML). Sale de los mismos datos y textos que la interfaz y
 * muestra solo lo visible en las paginas (o en su meta description): nada de
 * `responsibilities` de la experiencia ni textos que solo viven en el JSON-LD.
 */

/**
 * A donde apuntan los enlaces entre paginas: `markdown` (las versiones `.md`,
 * para agentes) o `html` (las paginas, para el contexto del chat, cuyas
 * respuestas leen personas). Con `html` se omiten los enlaces a la propia
 * pagina y a sus otros idiomas.
 */
export interface MarkdownOptions {
  links?: "markdown" | "html";
}

const link = (label: string, path: string) => `[${label}](${absoluteUrl(path)})`;
const bullets = (items: string[]) => items.map((item) => `- ${item}`).join("\n");
const field = (label: string, value: string) => `- **${label}:** ${value}`;

/** Descripciones con `<strong>` (drawer) → negrita Markdown. */
function htmlToMarkdown(html: string): string {
  return stripHtml(html.replace(/<\/?strong>/g, "**"));
}

/** Enlaces a la misma pagina: version HTML y version en los otros idiomas. */
function pageLinks(locale: Locale, pathFor: (locale: Locale) => string, t: Dictionary["markdown"]) {
  const others = LOCALES.filter((l) => l !== locale)
    .map((l) => link(LOCALE_META[l].nativeName, toMarkdownPath(pathFor(l))))
    .join(" · ");
  return [field(t.htmlVersion, absoluteUrl(pathFor(locale))), field(t.otherLanguages, others)];
}

/** Frase del hero tal como se ve (los resaltados son solo visuales). */
function heroTagline(t: Dictionary): string {
  return `${t.hero.taglineTop} ${t.hero.taglineBottom.map((s) => s.text).join("")}`;
}

/** Enlace a otra pagina del sitio segun `MarkdownOptions.links`. */
function pageLink(label: string, path: string, opts: MarkdownOptions): string {
  return link(label, opts.links === "html" ? path : toMarkdownPath(path));
}

function joinBlocks(blocks: (string | false | undefined)[]): string {
  return `${blocks.filter(Boolean).join("\n\n")}\n`;
}

/* ---------- Home ---------- */

function projectsBlock(projects: Project[], t: Dictionary, opts: MarkdownOptions): string {
  const items = projects.map((p) =>
    [
      `### ${p.title} — ${p.subtitle}`,
      p.summary,
      [
        field(t.markdown.company, p.company),
        field(t.markdown.role, p.role),
        field(t.markdown.year, p.year),
        field(t.markdown.stack, p.techKeys.map((k) => techNames[k] ?? k).join(", ")),
        field(
          t.markdown.caseStudy,
          opts.links === "html"
            ? link(p.title, p.href)
            : `${link(p.title, toMarkdownPath(p.href))} · ${absoluteUrl(p.href)}`,
        ),
      ].join("\n"),
    ].join("\n\n"),
  );
  return [`## ${t.projects.title}`, ...items].join("\n\n");
}

function skillsBlock(t: Dictionary): string {
  const rows = skillCategories.map(
    (c) => `- **${c.name}:** ${c.skills.map((s) => s.name).join(", ")}`,
  );
  return [`## ${t.skills.title}`, rows.join("\n")].join("\n\n");
}

function experienceBlock(
  locale: Locale,
  t: Dictionary,
  projects: Project[],
  opts: MarkdownOptions,
): string {
  const items = getExperiences(locale, t.experience).map((exp) => {
    const cases = (exp.projectIds ?? [])
      .map((id) => projects.find((p) => p.id === id))
      .filter((p): p is Project => Boolean(p))
      .map((p) => pageLink(p.title, p.href, opts));
    return [
      `### ${exp.role} — ${exp.company}`,
      [
        field(t.markdown.period, `${exp.period.start} – ${exp.period.end}`),
        `- ${exp.sector}`,
        // Las mismas etiquetas visibles de la experiencia (Full Stack, Tech Lead…).
        exp.badges.length > 0 && `- ${exp.badges.map((b) => b.label).join(" · ")}`,
        cases.length > 0 && `- ${t.experience.caseStudies} ${cases.join(" · ")}`,
      ]
        .filter(Boolean)
        .join("\n"),
    ].join("\n\n");
  });
  return [`## ${t.experience.title}`, ...items].join("\n\n");
}

function certsBlock(locale: Locale, t: Dictionary): string {
  const featured = getFeaturedCert(locale);
  const lines = [
    `- **${featured.name}** — ${featured.issuer}`,
    ...featured.diplomas.map((d) => `  - ${t.certs.diplomaTag}: ${d.name}`),
    ...getListCerts(locale).map((c) => `- **${c.name}** — ${c.issuer} · ${c.year}`),
  ];
  return [`## ${t.certs.title}`, lines.join("\n"), t.certs.availableOnRequest].join("\n\n");
}

function contactBlock(locale: Locale, t: Dictionary): string {
  const cv = getCvLink(locale, t.common);
  // Mismos nombres y destinos que los enlaces de la interfaz (el correo, como `mailto:`).
  const links = [
    ...socialLinks.map((l) => `- [${l.name}](${l.url})`),
    `- ${link(cv.label, cv.href)}`,
  ];
  return [`## ${t.contact.title}`, t.contact.text, links.join("\n")].join("\n\n");
}

export function getHomeMarkdown(locale: Locale, opts: MarkdownOptions = {}): string {
  const t = getDictionary(locale);
  const projects = getProjects(locale);
  const facts = getTerminalLines(locale)
    .filter((line) => line.type === "out")
    .map((line) => [line.highlight, line.text].filter(Boolean).join(" "));

  return joinBlocks([
    `# ${FULL_NAME}`,
    `> ${t.meta.homeDescription}`,
    `${heroTagline(t)}\n\n${bullets(facts)}`,
    opts.links !== "html" && pageLinks(locale, homePath, t.markdown).join("\n"),
    projectsBlock(projects, t, opts),
    skillsBlock(t),
    experienceBlock(locale, t, projects, opts),
    certsBlock(locale, t),
    contactBlock(locale, t),
  ]);
}

/* ---------- Caso de estudio ---------- */

function caseSectionBody(id: CaseSectionId, project: Project): string {
  const cs = project.caseStudy;
  switch (id) {
    case "cs-challenge":
      return cs.challenge;
    case "cs-solution":
      return bullets(cs.solution);
    case "cs-role":
      return bullets(cs.responsibilities);
    case "cs-architecture":
      return bullets(cs.architecture);
    case "cs-infrastructure":
      return bullets((cs.infrastructure ?? []).map((i) => `**${i.name}:** ${i.practice}`));
    case "cs-results":
      return bullets(cs.results);
  }
}

export function getProjectMarkdown(
  project: Project,
  locale: Locale,
  opts: MarkdownOptions = {},
): string {
  const t = getDictionary(locale);
  const m = t.markdown;
  const externalLinks = project.links.filter((l) => l.type !== "case-study");

  return joinBlocks([
    `# ${project.title} — ${project.subtitle}`,
    `> ${project.summary}`,
    [
      field(m.company, project.company),
      field(m.role, project.role),
      field(m.year, project.year),
      field(m.status, project.private ? `${project.status.label} · ${t.common.privateCode}` : project.status.label),
      field(m.stack, project.techKeys.map((k) => techNames[k] ?? k).join(", ")),
      ...(opts.links === "html"
        ? [field(m.caseStudy, absoluteUrl(project.href))]
        : [
            ...pageLinks(locale, getProjectPathResolver(project.id), m),
            field(t.common.home, link(FULL_NAME, toMarkdownPath(homePath(locale)))),
          ]),
    ].join("\n"),
    htmlToMarkdown(project.description),
    project.metrics.length > 0 &&
      `## ${m.keyFigures}\n\n${bullets(project.metrics.map((x) => `**${x.value}** ${x.label}`))}`,
    ...getCaseSections(project, t.caseStudy).map(
      (section) => `## ${section.title}\n\n${caseSectionBody(section.id, project)}`,
    ),
    externalLinks.length > 0 &&
      `## ${m.links}\n\n${bullets(externalLinks.map((l) => `[${l.label}](${l.url})`))}`,
  ]);
}

/* ---------- /llms.txt (formato de llmstxt.org) ---------- */

export function getLlmsTxt(): string {
  // Primero el idioma x-default, luego los demas.
  const locales = [X_DEFAULT_LOCALE, ...LOCALES.filter((l) => l !== X_DEFAULT_LOCALE)];
  const intro = getDictionary(X_DEFAULT_LOCALE);

  const sections = locales.map((locale) => {
    const t = getDictionary(locale);
    const items = [
      `- ${link(t.common.home, toMarkdownPath(homePath(locale)))}: ${heroTagline(t)}`,
      ...getProjects(locale).map(
        (p) => `- ${link(`${p.title} — ${p.subtitle}`, toMarkdownPath(p.href))}: ${p.summary}`,
      ),
    ];
    return `## ${LOCALE_META[locale].nativeName}\n\n${items.join("\n")}`;
  });

  const profiles = socialLinks
    .filter((l) => l.url.startsWith("http"))
    .map((l) => `- [${l.name}](${l.url})`);

  return joinBlocks([
    `# ${FULL_NAME}`,
    `> ${intro.meta.homeDescription}`,
    intro.markdown.llmsNote,
    ...sections,
    `## ${intro.sidebar.items.contact}\n\n${profiles.join("\n")}`,
  ]);
}
