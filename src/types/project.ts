import type { Localized, Text } from "./i18n";

export interface ProjectLink {
  label: string;
  url: string;
  type: "github" | "demo" | "figma" | "case-study";
}

export interface ProjectMetric {
  value: string;
  label: string;
  color: string;
}

export interface ProjectStatus {
  label: string;
  variant: "production" | "archived" | "open-source";
}

/** Servicio de infraestructura y la buena practica aplicada, sin datos del cliente. */
export interface ProjectInfrastructureItem {
  name: string;
  practice: string;
}

/** Contenido de la pagina del caso de estudio. Texto plano, sin HTML. */
export interface ProjectCaseStudy {
  challenge: string;
  solution: string[];
  responsibilities: string[];
  architecture: string[];
  /** Opcional: si existe, la pagina muestra la seccion de infraestructura cloud. */
  infrastructure?: ProjectInfrastructureItem[];
  results: string[];
}

/** Proyecto ya resuelto a un idioma: lo que reciben los componentes. */
export interface Project {
  /** Clave estable entre idiomas (el slug en espanol). */
  id: string;
  /** Segmento de URL en este idioma: minusculas y guiones. */
  slug: string;
  /** Ruta publica del caso de estudio en este idioma. */
  href: string;
  /** Titulo SEO de la pagina del proyecto (sin el nombre del sitio). */
  seoTitle: string;
  /** ~150 caracteres: meta description, OG y resumen bajo el h1. */
  summary: string;
  category: string;
  company: string;
  role: string;
  title: string;
  subtitle: string;
  /** Admite <strong>. */
  description: string;
  techKeys: string[];
  links: ProjectLink[];
  year: string;
  status: ProjectStatus;
  metrics: ProjectMetric[];
  private?: boolean;
  caseStudy: ProjectCaseStudy;
}

/** Lo que necesita la lista de la home: viaja al cliente sin el caso de estudio. */
export type ProjectSummary = Omit<Project, "caseStudy" | "seoTitle" | "summary">;

/* ---------- Fuente de datos (`src/data/projects.ts`) ---------- */

export interface ProjectCaseStudySource {
  challenge: Localized<string>;
  solution: Localized<string>[];
  responsibilities: Localized<string>[];
  architecture: Localized<string>[];
  infrastructure?: { name: Text; practice: Localized<string> }[];
  results: Localized<string>[];
}

export interface ProjectSource {
  id: string;
  slug: Localized<string>;
  seoTitle: Localized<string>;
  summary: Localized<string>;
  category: Text;
  company: string;
  role: Text;
  title: Text;
  subtitle: Text;
  description: Localized<string>;
  techKeys: string[];
  links: (Omit<ProjectLink, "label"> & { label: Text })[];
  year: string;
  status: { label: Localized<string>; variant: ProjectStatus["variant"] };
  metrics: { value: Text; label: Localized<string>; color: string }[];
  private?: boolean;
  caseStudy: ProjectCaseStudySource;
}
