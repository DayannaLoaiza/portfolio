import type { Locale } from "@/i18n/config";

export type { Locale };

/** Un valor por idioma: `tsc` falla si falta alguno. */
export type Localized<T> = Record<Locale, T>;

/**
 * Texto que puede ser igual en todos los idiomas (nombres propios, cifras,
 * tecnologias) o traducido. La prosa usa siempre `Localized<string>`.
 */
export type Text = string | Localized<string>;

/** Segmento de un texto con partes resaltadas (sin HTML en el diccionario). */
export interface RichSegment {
  text: string;
  highlight?: boolean;
}

/**
 * Textos de interfaz. Valores serializables (pueden viajar a Client
 * Components); las variables van como `{nombre}` y se resuelven con
 * `formatMessage`.
 */
export interface Dictionary {
  meta: {
    /** Description global del layout (~155 caracteres). */
    siteDescription: string;
    /** Description de la home (~155 caracteres). */
    homeDescription: string;
    /** `Person.description` del JSON-LD. */
    personDescription: string;
    /** `Person.worksFor.description`. */
    employerDescription: string;
    /** `{name}`: nombre completo. */
    projectListName: string;
    credentialDiploma: string;
    credentialCertificate: string;
  };
  common: {
    skipToContent: string;
    downloadCv: string;
    /** Boton de CV cuando el PDF de este idioma aun no existe. */
    downloadCvFallback: string;
    privateCode: string;
    home: string;
    languageSwitcher: string;
  };
  nav: {
    label: string;
  };
  sidebar: {
    label: string;
    sections: string;
    items: {
      home: string;
      projects: string;
      skills: string;
      experience: string;
      certs: string;
      contact: string;
    };
  };
  hero: {
    label: string;
    badge: string;
    taglineTop: string;
    taglineBottom: RichSegment[];
    viewProjects: string;
  };
  photo: {
    alt: string;
    status: string;
  };
  projects: {
    title: string;
    viewDetail: string;
    viewCaseStudy: string;
    /** `{title}`: titulo del proyecto. */
    closeDetail: string;
  };
  skills: {
    title: string;
    /** `{count}`: numero de tecnologias. */
    technologiesCount: string;
  };
  experience: {
    title: string;
    caseStudies: string;
    present: string;
    /** Abreviaturas de enero a diciembre. */
    months: [string, string, string, string, string, string, string, string, string, string, string, string];
  };
  certs: {
    title: string;
    availableOnRequest: string;
    diplomaTag: string;
  };
  contact: {
    title: string;
    /** Mismo texto de siempre, en segmentos para resaltar el cierre. */
    headline: RichSegment[];
    text: string;
  };
  footer: {
    builtBy: string;
  };
  caseStudy: {
    allProjects: string;
    breadcrumb: string;
    challenge: string;
    solution: string;
    /** `{role}` y `{company}`. */
    role: string;
    /** Etiqueta corta del rol en el indice y en la barra lateral. */
    roleNav: string;
    architecture: string;
    technologiesUsed: string;
    infrastructure: string;
    results: string;
    /** Mismo texto de siempre, en segmentos para resaltar una frase. */
    ctaTitle: RichSegment[];
    ctaText: string;
    ctaContact: string;
    otherProjects: string;
    previous: string;
    next: string;
  };
  /** Version Markdown de las paginas y `/llms.txt` (lectura de agentes de IA). */
  markdown: {
    htmlVersion: string;
    otherLanguages: string;
    company: string;
    role: string;
    year: string;
    status: string;
    stack: string;
    keyFigures: string;
    links: string;
    caseStudy: string;
    period: string;
    /** Nota de `/llms.txt` (solo se usa la del idioma x-default). */
    llmsNote: string;
  };
  /** Chat con IA sobre el contenido del sitio (boton flotante y panel). */
  chat: {
    open: string;
    title: string;
    intro: string;
    suggestionsLabel: string;
    suggestions: [string, string, string];
    inputLabel: string;
    placeholder: string;
    send: string;
    stop: string;
    close: string;
    /** Nombres accesibles de cada turno. */
    you: string;
    assistant: string;
    waiting: string;
    disclaimer: string;
    errorQuota: string;
    errorUnavailable: string;
    contactLink: string;
    /** Aviso de que un enlace abre en otra pestaña (lectores de pantalla). */
    newTab: string;
  };
  notFound: {
    title: string;
    back: string;
  };
}
