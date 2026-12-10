import type { Localized, Text } from "./i18n";

/**
 * Clave estable del sector (no se muestra): elige el color del sector y la
 * figura del caso de estudio. El nombre visible es `sector`.
 */
export type SectorKey = "construction" | "consulting" | "logistics" | "finance" | "it";

/** Sector ya resuelto a un idioma. */
export interface Sector {
  key: SectorKey;
  name: string;
}

export interface ExperienceBadge {
  label: string;
  variant: "lead" | "fullstack" | "analyst" | "frontend" | "data" | "contract" | "ai";
}

/** Experiencia ya resuelta a un idioma. */
export interface Experience {
  role: string;
  company: string;
  sector: string;
  sectorKey: SectorKey;
  /** `YYYY-MM`. */
  startDate: string;
  endDate?: string;
  current?: boolean;
  /** Etiquetas visibles del periodo ("Feb 2024" / "Actualidad"). */
  period: { start: string; end: string };
  badges: ExperienceBadge[];
  /**
   * Funciones del CV para roles sin casos de estudio. No se muestran en la
   * interfaz: alimentan el JSON-LD de Person (`alumniOf` → OrganizationRole)
   * y el contexto del chat con IA (`src/lib/chat/context.ts`).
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
  sectorKey: SectorKey;
  startDate: string;
  endDate?: string;
  current?: boolean;
  badges: { label: Text; variant: ExperienceBadge["variant"] }[];
  responsibilities?: Localized<string>[];
  projectIds?: string[];
}
