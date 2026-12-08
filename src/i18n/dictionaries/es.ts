import type { Dictionary } from "@/types/i18n";

export const es: Dictionary = {
  meta: {
    siteDescription:
      "Software Engineer y Full Stack Developer. Construyo plataformas web para construcción (BIM · Autodesk APS), logística de última milla y banca. Remoto.",
    homeDescription:
      "Software Engineer y Full Stack Developer. Plataformas web para construcción (BIM · Autodesk APS), logística de última milla y banca.",
    personDescription:
      "Software Engineer y Full Stack Developer. Construyo plataformas web para el sector construcción (BIM y Autodesk Platform Services), logística de última milla y banca.",
    employerDescription: "Constructora · sector construcción e infraestructura",
    projectListName: "Proyectos de {name}",
    credentialDiploma: "Diplomado",
    credentialCertificate: "Certificación",
  },
  common: {
    skipToContent: "Ir al contenido principal",
    downloadCv: "Descargar CV",
    downloadCvFallback: "Descargar CV",
    privateCode: "Código privado",
    home: "Inicio",
    languageSwitcher: "Idioma",
  },
  nav: {
    label: "Navegación principal",
  },
  sidebar: {
    label: "Navegación por secciones y redes",
    sections: "Secciones",
    items: {
      home: "Inicio",
      projects: "Proyectos",
      skills: "Skills",
      experience: "Experiencia",
      certs: "Certificaciones",
      contact: "Contacto",
    },
  },
  hero: {
    label: "Presentación",
    badge: "Lista para construir",
    taglineTop: "Construyo productos digitales de nueva generación",
    taglineBottom: [
      { text: "donde el " },
      { text: "código limpio", highlight: true },
      { text: ", el " },
      { text: "diseño inteligente", highlight: true },
      { text: " y la " },
      { text: "automatización", highlight: true },
      { text: " convergen." },
    ],
    viewProjects: "Ver proyectos ↓",
  },
  photo: {
    alt: "Linda Dayanna Loaiza, Software Engineer y Full Stack Developer",
    status: "conectemos",
  },
  projects: {
    title: "Proyectos",
    viewDetail: "ver detalle ↗",
    viewCaseStudy: "Ver caso de estudio →",
    closeDetail: "Cerrar detalle de {title}",
  },
  skills: {
    title: "Skills",
    technologiesCount: "{count} tecnologías",
  },
  experience: {
    title: "Experiencia",
    caseStudies: "Casos de estudio:",
    present: "Actualidad",
    months: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
  },
  certs: {
    title: "Certificaciones",
    availableOnRequest: "// todas las certificaciones disponibles a solicitud",
    diplomaTag: "Diplomado",
  },
  contact: {
    title: "Contacto",
    headline: [{ text: "Construyamos algo " }, { text: "juntos.", highlight: true }],
    text: "Si quieres mejorar un proyecto, tienes una oportunidad de trabajo o simplemente quieres saludar, no dudes en contactarme.",
  },
  footer: {
    builtBy: "Diseñado y desarrollado por",
  },
  caseStudy: {
    allProjects: "← Todos los proyectos",
    breadcrumb: "Ruta de navegación",
    challenge: "El reto",
    solution: "La solución",
    role: "Mi rol: {role} en {company}",
    roleNav: "Mi rol",
    architecture: "Arquitectura y stack",
    technologiesUsed: "Tecnologías utilizadas",
    infrastructure: "Infraestructura cloud y buenas prácticas",
    results: "Resultados",
    ctaTitle: [
      { text: "¿Buscas a alguien que lleve un producto " },
      { text: "de la idea a producción", highlight: true },
      { text: "?" },
    ],
    ctaText:
      "Puedo sumarme a tu equipo como Software Engineer, Full Stack Developer o Tech Lead, o acompañar tu proyecto desde la arquitectura hasta el despliegue. Conversemos.",
    ctaContact: "Escríbeme",
    otherProjects: "Otros proyectos",
    previous: "← Anterior",
    next: "Siguiente →",
  },
  markdown: {
    htmlVersion: "Versión HTML",
    otherLanguages: "Otros idiomas",
    company: "Empresa",
    role: "Rol",
    year: "Año",
    status: "Estado",
    stack: "Stack",
    keyFigures: "Cifras clave",
    links: "Enlaces",
    caseStudy: "Caso de estudio",
    period: "Periodo",
    llmsNote:
      "Portafolio bilingüe (español e inglés). Cada página tiene una versión Markdown: agrega .md a la URL o pide Accept: text/markdown.",
  },
  chat: {
    open: "Pregúntale a la IA",
    title: "Asistente del portafolio",
    intro:
      "Pregunta lo que quieras sobre los proyectos, la experiencia, las skills o las certificaciones de Linda.",
    suggestionsLabel: "Preguntas sugeridas",
    suggestions: [
      "¿En cuántos proyectos ha usado Next.js?",
      "Resume su perfil en 3 puntos",
      "¿Qué ha hecho en el sector construcción?",
    ],
    inputLabel: "Tu pregunta",
    placeholder: "Escribe tu pregunta…",
    send: "Enviar",
    stop: "Detener",
    close: "Cerrar el chat",
    you: "Tú",
    assistant: "Asistente",
    waiting: "Pensando…",
    disclaimer:
      "Respuestas generadas con IA a partir del contenido de este sitio; pueden contener errores. No compartas datos personales.",
    errorQuota: "El asistente alcanzó su límite de uso por hoy. Vuelve mañana o escríbele a Linda.",
    errorUnavailable: "El asistente no está disponible en este momento. Inténtalo de nuevo o escríbele a Linda.",
    contactLink: "Enviar un correo",
    newTab: "(abre en otra pestaña)",
  },
  notFound: {
    title: "Página no encontrada",
    back: "← Volver al inicio",
  },
};
