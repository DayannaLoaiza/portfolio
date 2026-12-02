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

/** Contenido de la pagina /proyectos/[slug]. Texto plano, sin HTML. */
export interface ProjectCaseStudy {
  challenge: string;
  solution: string[];
  responsibilities: string[];
  architecture: string[];
  /** Opcional: si existe, la pagina muestra "Infraestructura cloud y buenas prácticas". */
  infrastructure?: ProjectInfrastructureItem[];
  results: string[];
}

export interface Project {
  /** Segmento de URL: minusculas y guiones. */
  slug: string;
  /** Titulo SEO de la pagina del proyecto (sin el nombre del sitio). */
  seoTitle: string;
  /** ~150 caracteres: meta description, OG y resumen bajo el h1. */
  summary: string;
  category: string;
  company: string;
  role: string;
  title: string;
  subtitle: string;
  description: string;
  techKeys: string[];
  links: ProjectLink[];
  year: string;
  status: ProjectStatus;
  metrics: ProjectMetric[];
  private?: boolean;
  caseStudy: ProjectCaseStudy;
}
