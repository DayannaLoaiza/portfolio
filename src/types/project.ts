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

/**
 * Antes/despues que ya aparece en un resultado (mismas cifras y etiqueta).
 * Solo alimenta la grafica decorativa de Resultados (`aria-hidden`).
 */
export interface ProjectComparison {
  label: string;
  unit: string;
  before: number;
  after: number;
}

/**
 * Figura propia del hero de un caso, con sus rotulos (las mismas palabras de
 * su texto). Sin ella el caso usa la figura generica de su sector.
 * `T` es `string` en el proyecto resuelto y `Localized<string>` en los datos.
 */
export type ProjectFigure<T = string> =
  /** Modelo explotado en capas (Visor BIM). */
  | { variant: "bim-layers"; labels: { layers: T[]; layerNote?: T; markers?: T } }
  /** Del modelo y Oracle al presupuesto (Plataforma Presupuestos). */
  | {
      variant: "budget-flow";
      labels: { model: T; measures: T; prices: T; apu: T; budget: T };
    }
  /** Grupos de Entra ID que reparten roles a las apps (Cloud & Auth). */
  | { variant: "identity-roles"; labels: { roles: T; graph: T; database: T; retired: T } }
  /** Capas isometricas de Atomic Design con piezas de interfaz (Design System). */
  | { variant: "atomic-layers"; labels: { organisms: T; molecules: T; atoms: T } }
  /** Ciclo de compensacion: ruta → CO₂ → ClimateTrade → arboles (CO₂ Offset). */
  | { variant: "offset-cycle"; labels: { route: T; formulas: T; api: T; trees: T; footprint: T } }
  /** Plano de mapa en perspectiva con la ruta de entrega y sus paradas (Geo Normalizer). */
  | { variant: "route-perspective"; labels: { coordinates: T; routes: T } }
  /** Corrida trazable de origen a destino, con su registro (Migracion ETL). */
  | {
      variant: "run-trace";
      labels: { source: T; target: T; stages: T[]; run: T; fields: T[]; errors: T; events: T };
    };

/** Contenido de la pagina del caso de estudio. Texto plano, sin HTML. */
export interface ProjectCaseStudy {
  challenge: string;
  solution: string[];
  responsibilities: string[];
  architecture: string[];
  /** Opcional: si existe, la pagina muestra la seccion de infraestructura cloud. */
  infrastructure?: ProjectInfrastructureItem[];
  results: string[];
  /** Opcional: grafica antes/despues junto a los resultados. */
  comparison?: ProjectComparison;
  /** Opcional: figura propia del hero. */
  figure?: ProjectFigure;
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
  comparison?: Omit<ProjectComparison, "label"> & { label: Text };
  figure?: ProjectFigure<Localized<string>>;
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
