import type { Localized, Text } from "./i18n";

export interface ExperienceBadge {
  label: string;
  variant: "lead" | "fullstack" | "analyst" | "frontend" | "data" | "contract";
}

/** Experiencia ya resuelta a un idioma. */
export interface Experience {
  role: string;
  company: string;
  sector: string;
  /** `YYYY-MM`. */
  startDate: string;
  endDate?: string;
  current?: boolean;
  /** Etiquetas visibles del periodo ("Feb 2024" / "Actualidad"). */
  period: { start: string; end: string };
  badges: ExperienceBadge[];
  /**
   * Funciones del CV para roles sin casos de estudio. No se muestran en la
   * interfaz: alimentan el JSON-LD de Person (`alumniOf` → OrganizationRole).
   */
  responsibilities?: string[];
  /** Ids de `projects` hechos en este rol: enlazan a sus casos de estudio. */
  projectIds?: string[];
}

/** Lo que pinta ExperienceEntry (cliente): sin datos que solo usa el JSON-LD. */
export type ExperienceEntryData = Omit<Experience, "responsibilities" | "projectIds">;

/** Enlace ya resuelto que recibe ExperienceEntry (no importa datos). */
export interface ExperienceProjectLink {
  title: string;
  href: string;
}

export interface ExperienceSource {
  role: Text;
  company: string;
  sector: Localized<string>;
  startDate: string;
  endDate?: string;
  current?: boolean;
  badges: { label: Text; variant: ExperienceBadge["variant"] }[];
  responsibilities?: Localized<string>[];
  projectIds?: string[];
}
