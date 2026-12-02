import { Experience } from "@/types/experience";

export const experiences: Experience[] = [
  {
    role: "Software Engineer",
    company: "Amarilo S.A.S",
    sector: "Construcción e Infraestructura",
    period: "Feb 2024 — Actualidad",
    startDate: "2024-02",
    current: true,
    badges: [
      { label: "Full Stack", variant: "fullstack" },
      { label: "Tech Lead", variant: "lead" },
    ],
    projectSlugs: ["visor-bim", "plataforma-bim", "infraestructura-cloud", "design-system-bim"],
  },
  {
    role: "Desarrolladora Full Stack Junior",
    company: "Carryt",
    sector: "Logística de Última Milla",
    period: "Feb 2023 — Feb 2024",
    startDate: "2023-02",
    endDate: "2024-02",
    badges: [{ label: "Full Stack", variant: "fullstack" }],
    projectSlugs: ["offset-co2", "normalizacion-direcciones"],
  },
  {
    role: "Analista",
    company: "Banco Cooperativo Coopcentral",
    sector: "Sector Financiero",
    period: "Nov 2019 — Feb 2023",
    startDate: "2019-11",
    endDate: "2023-02",
    badges: [{ label: "Analista", variant: "analyst" }],
    responsibilities: [
      "Administración del versionamiento con SVN y catalogación del software desarrollado al interior de la entidad.",
      "Revisión de los programas fuente para dar cumplimiento a los estándares de programación y metodologías de desarrollo.",
      "Actualización de los manuales técnicos del área.",
      "Verificación de las incidencias de pruebas de software reportadas por el área encargada.",
      "Generación de informes para la dirección de desarrollo y de los procesos estadísticos del área.",
    ],
  },
  {
    role: "Analista de Sistemas",
    company: "Siscomputo",
    sector: "Tecnologías de la Información",
    period: "Mar 2019 — Sep 2019",
    startDate: "2019-03",
    endDate: "2019-09",
    badges: [{ label: "Frontend", variant: "frontend" }],
    responsibilities: [
      "Adaptación y diseño de sistemas de información con Lotus Domino, jQuery, JavaScript y CSS según los requerimientos de los clientes.",
      "Mejoras funcionales a sistemas web y desarrollos a la medida.",
      "Pruebas del sistema para asegurar que cumple con sus funciones, con su respectiva documentación.",
    ],
  },
];
