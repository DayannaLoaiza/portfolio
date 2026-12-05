import { projects } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import { localize } from "@/i18n/localize";
import { projectPath } from "@/i18n/routing";
import type { Localized } from "@/types/i18n";
import type { Project, ProjectFigure, ProjectSource, ProjectSummary } from "@/types/project";

/** Resuelve los rotulos de la figura del hero (mismas claves, un idioma). */
function resolveFigure(figure: ProjectFigure<Localized<string>>, locale: Locale): ProjectFigure {
  const t = (value: Localized<string>) => localize(value, locale);
  const opt = (value?: Localized<string>) => value && t(value);
  switch (figure.variant) {
    case "bim-layers": {
      const { layers, layerNote, markers } = figure.labels;
      return {
        variant: figure.variant,
        labels: { layers: layers.map(t), layerNote: opt(layerNote), markers: opt(markers) },
      };
    }
    case "offset-cycle": {
      const { route, formulas, api, trees, footprint } = figure.labels;
      return {
        variant: figure.variant,
        labels: {
          route: t(route),
          formulas: t(formulas),
          api: t(api),
          trees: t(trees),
          footprint: t(footprint),
        },
      };
    }
    case "route-perspective": {
      const { coordinates, routes } = figure.labels;
      return { variant: figure.variant, labels: { coordinates: t(coordinates), routes: t(routes) } };
    }
    case "run-trace": {
      const { source, target, stages, run, fields, errors, events } = figure.labels;
      return {
        variant: figure.variant,
        labels: {
          source: t(source),
          target: t(target),
          stages: stages.map(t),
          run: t(run),
          fields: fields.map(t),
          errors: t(errors),
          events: t(events),
        },
      };
    }
    case "atomic-layers": {
      const { organisms, molecules, atoms } = figure.labels;
      return {
        variant: figure.variant,
        labels: { organisms: t(organisms), molecules: t(molecules), atoms: t(atoms) },
      };
    }
    case "identity-roles": {
      const { roles, graph, database, retired } = figure.labels;
      return {
        variant: figure.variant,
        labels: { roles: t(roles), graph: t(graph), database: t(database), retired: t(retired) },
      };
    }
    case "budget-flow": {
      const { model, measures, prices, apu, budget } = figure.labels;
      return {
        variant: figure.variant,
        labels: {
          model: t(model),
          measures: t(measures),
          prices: t(prices),
          apu: t(apu),
          budget: t(budget),
        },
      };
    }
  }
}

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
      comparison: caseStudy.comparison && {
        ...caseStudy.comparison,
        label: t(caseStudy.comparison.label),
      },
      figure: caseStudy.figure && resolveFigure(caseStudy.figure, locale),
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
