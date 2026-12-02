export interface ExperienceBadge {
  label: string;
  variant: "lead" | "fullstack" | "analyst" | "frontend";
}

export interface Experience {
  role: string;
  company: string;
  sector: string;
  period: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  badges: ExperienceBadge[];
  /**
   * Funciones del CV para roles sin casos de estudio. No se muestran en la
   * interfaz: alimentan el JSON-LD de Person (`alumniOf` → OrganizationRole).
   */
  responsibilities?: string[];
  /** Slugs de `projects` hechos en este rol: enlazan a sus casos de estudio. */
  projectSlugs?: string[];
}

/** Enlace ya resuelto que recibe ExperienceEntry (no importa datos). */
export interface ExperienceProjectLink {
  title: string;
  href: string;
}
