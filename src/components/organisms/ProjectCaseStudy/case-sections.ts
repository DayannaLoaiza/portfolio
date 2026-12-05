import { formatMessage } from "@/i18n/localize";
import type { Dictionary } from "@/types/i18n";
import type { Project } from "@/types/project";

export type CaseSectionId =
  | "cs-challenge"
  | "cs-solution"
  | "cs-role"
  | "cs-architecture"
  | "cs-infrastructure"
  | "cs-results";

export interface CaseSectionMeta {
  id: CaseSectionId;
  /** Encabezado visible de la seccion. */
  title: string;
  /** Etiqueta corta para el indice y la barra lateral. */
  navLabel: string;
}

/**
 * Secciones del caso de estudio en orden. Una sola fuente para los
 * encabezados, el indice y los puntos de la barra lateral.
 */
export function getCaseSections(project: Project, t: Dictionary["caseStudy"]): CaseSectionMeta[] {
  const role = formatMessage(t.role, { role: project.role, company: project.company });
  const sections: CaseSectionMeta[] = [
    { id: "cs-challenge", title: t.challenge, navLabel: t.challenge },
    { id: "cs-solution", title: t.solution, navLabel: t.solution },
    { id: "cs-role", title: role, navLabel: t.roleNav },
    { id: "cs-architecture", title: t.architecture, navLabel: t.architecture },
  ];
  if (project.caseStudy.infrastructure?.length) {
    sections.push({ id: "cs-infrastructure", title: t.infrastructure, navLabel: t.infrastructure });
  }
  sections.push({ id: "cs-results", title: t.results, navLabel: t.results });
  return sections;
}
