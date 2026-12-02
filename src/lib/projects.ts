import { projects } from "@/data/projects";
import type { Project } from "@/types/project";

export const PROJECTS_BASE_PATH = "/proyectos";

export function getProjectPath(slug: string): string {
  return `${PROJECTS_BASE_PATH}/${slug}`;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Proyectos vecinos (circular) para la navegacion anterior/siguiente. */
export function getAdjacentProjects(slug: string): { prev: Project; next: Project } | null {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1 || projects.length < 2) return null;
  const n = projects.length;
  return { prev: projects[(i - 1 + n) % n], next: projects[(i + 1) % n] };
}

/** Las descripciones llevan <strong> para el drawer; JSON-LD y meta van en texto plano. */
export function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, "");
}
