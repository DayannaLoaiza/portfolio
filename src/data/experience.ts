import type { ExperienceSource } from "@/types/experience";

/* El periodo visible se genera desde `startDate`/`endDate` con los meses del diccionario. */
export const experiences: ExperienceSource[] = [
  {
    role: { es: "Especialista Desarrollador", en: "Developer Specialist" },
    company: "Amarilo S.A.S",
    sector: { es: "Construcción e Infraestructura", en: "Construction & Infrastructure" },
    sectorKey: "construction",
    startDate: "2024-02",
    current: true,
    badges: [
      { label: "Full Stack", variant: "fullstack" },
      { label: "Tech Lead", variant: "lead" },
      // Solo en Amarilo: el desarrollo asistido por IA se dio en este rol (Visor BIM y Presupuestos).
      { label: { es: "IA", en: "AI" }, variant: "ai" },
    ],
    projectIds: ["visor-bim", "plataforma-bim", "infraestructura-cloud", "design-system-bim"],
  },
  {
    role: { es: "Desarrolladora Full Stack", en: "Full Stack Developer" },
    company: "PwC Colombia",
    // Junto a la insignia "Contrato independiente" se lee "Consultoría · Contrato independiente".
    sector: { es: "Consultoría", en: "Consulting" },
    sectorKey: "consulting",
    startDate: "2026-05",
    endDate: "2026-10",
    badges: [
      { label: "Data · ETL", variant: "data" },
      { label: { es: "Contrato independiente", en: "Independent contractor" }, variant: "contract" },
    ],
    projectIds: ["migracion-etl-sector-judicial"],
  },
  {
    role: { es: "Desarrolladora Full Stack Junior", en: "Junior Full Stack Developer" },
    company: "Carryt",
    sector: { es: "Logística de Última Milla", en: "Last-Mile Logistics" },
    sectorKey: "logistics",
    startDate: "2023-02",
    endDate: "2024-02",
    badges: [{ label: "Full Stack", variant: "fullstack" }],
    projectIds: ["offset-co2", "normalizacion-direcciones"],
  },
  {
    role: { es: "Analista", en: "Analyst" },
    company: "Banco Cooperativo Coopcentral",
    sector: { es: "Sector Financiero", en: "Financial Services" },
    sectorKey: "finance",
    startDate: "2019-11",
    endDate: "2023-02",
    badges: [{ label: { es: "Analista", en: "Analyst" }, variant: "analyst" }],
    responsibilities: [
      {
        es: "Administración del versionamiento con SVN y catalogación del software desarrollado al interior de la entidad.",
        en: "Managed version control with SVN and cataloged the software developed in-house.",
      },
      {
        es: "Revisión de los programas fuente para dar cumplimiento a los estándares de programación y metodologías de desarrollo.",
        en: "Reviewed source programs for compliance with programming standards and development methodologies.",
      },
      {
        es: "Actualización de los manuales técnicos del área.",
        en: "Updated the department's technical manuals.",
      },
      {
        es: "Verificación de las incidencias de pruebas de software reportadas por el área encargada.",
        en: "Verified the software testing issues reported by the responsible department.",
      },
      {
        es: "Generación de informes para la dirección de desarrollo y de los procesos estadísticos del área.",
        en: "Prepared reports for development management and on the department's statistical processes.",
      },
    ],
  },
  {
    role: { es: "Analista de Sistemas", en: "Systems Analyst" },
    company: "Siscomputo",
    sector: { es: "Tecnologías de la Información", en: "Information Technology" },
    sectorKey: "it",
    startDate: "2019-03",
    endDate: "2019-09",
    badges: [{ label: "Frontend", variant: "frontend" }],
    responsibilities: [
      {
        es: "Adaptación y diseño de sistemas de información con Lotus Domino, jQuery, JavaScript y CSS según los requerimientos de los clientes.",
        en: "Adapted and designed information systems with Lotus Domino, jQuery, JavaScript, and CSS based on client requirements.",
      },
      {
        es: "Mejoras funcionales a sistemas web y desarrollos a la medida.",
        en: "Delivered functional improvements to web systems and custom development.",
      },
      {
        es: "Pruebas del sistema para asegurar que cumple con sus funciones, con su respectiva documentación.",
        en: "Tested systems to ensure they performed their functions, with the corresponding documentation.",
      },
    ],
  },
];
