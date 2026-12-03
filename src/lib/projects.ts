import { projects } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import { localize } from "@/i18n/localize";
import { projectPath } from "@/i18n/routing";
import type { Project, ProjectSource, ProjectSummary } from "@/types/project";

function resolveProject(source: ProjectSource, locale: Locale): Project {
  const t = (value: Parameters<typeof localize>[0]) => localize(value, locale);
  const { caseStudy } = source;
  const slug = source.slug[locale];

  return {
    id: source.id,
    slug,
    href: projectPath(locale, slug),
    seoTitle: t(source.seoTitle),
    summary: t(source.summary),
    category: t(source.category),
    company: source.company,
    role: t(source.role),
    title: t(source.title),
    subtitle: t(source.subtitle),
    description: t(source.description),
    techKeys: source.techKeys,
    links: source.links.map((link) => ({ ...link, label: t(link.label) })),
    year: source.year,
    status: { label: t(source.status.label), variant: source.status.variant },
    metrics: source.metrics.map((m) => ({ value: t(m.value), label: t(m.label), color: m.color })),
    private: source.private,
    caseStudy: {
      challenge: t(caseStudy.challenge),
      solution: caseStudy.solution.map(t),
      responsibilities: caseStudy.responsibilities.map(t),
      architecture: caseStudy.architecture.map(t),
      infrastructure: caseStudy.infrastructure?.map((item) => ({
        name: t(item.name),
        practice: t(item.practice),
      })),
      results: caseStudy.results.map(t),
    },
  };
}

export function getProjects(locale: Locale): Project[] {
  return projects.map((p) => resolveProject(p, locale));
}

export function getProjectBySlug(locale: Locale, slug: string): Project | undefined {
  const source = projects.find((p) => p.slug[locale] === slug);
  return source && resolveProject(source, locale);
}

export function getProjectById(locale: Locale, id: string): Project | undefined {
  const source = projects.find((p) => p.id === id);
  return source && resolveProject(source, locale);
}

/** Ruta del mismo proyecto en cualquier idioma (hreflang, selector de idioma). */
export function getProjectPathResolver(id: string): (locale: Locale) => string {
  const source = projects.find((p) => p.id === id);
  if (!source) throw new Error(`Proyecto desconocido: ${id}`);
  return (locale) => projectPath(locale, source.slug[locale]);
}

/** Proyectos vecinos (circular) para la navegacion anterior/siguiente. */
export function getAdjacentProjects(
  locale: Locale,
  slug: string,
): { prev: Project; next: Project } | null {
  const list = getProjects(locale);
  const i = list.findIndex((p) => p.slug === slug);
  if (i === -1 || list.length < 2) return null;
  const n = list.length;
  return { prev: list[(i - 1 + n) % n], next: list[(i + 1) % n] };
}

/** La lista de la home viaja al cliente: sin el caso de estudio ni la metadata SEO. */
export function toProjectSummary(project: Project): ProjectSummary {
  const summary: Partial<Project> = { ...project };
  delete summary.caseStudy;
  delete summary.seoTitle;
  delete summary.summary;
  return summary as ProjectSummary;
}

/** Las descripciones llevan <strong> para el drawer; JSON-LD y meta van en texto plano. */
export function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, "");
}
