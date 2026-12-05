import type { Dictionary } from "@/types/i18n";

/* US English. Glosario y criterios de traduccion: ver CLAUDE.md (i18n). */
export const en: Dictionary = {
  meta: {
    siteDescription:
      "Software Engineer and Full Stack Developer. I build web platforms for construction (BIM · Autodesk APS), last-mile logistics, and banking. Remote.",
    homeDescription:
      "Software Engineer and Full Stack Developer. Web platforms for construction (BIM · Autodesk APS), last-mile logistics, and banking.",
    personDescription:
      "Software Engineer and Full Stack Developer. I build web platforms for the construction industry (BIM and Autodesk Platform Services), last-mile logistics, and banking.",
    employerDescription: "Construction company · Construction and infrastructure",
    projectListName: "Projects by {name}",
    credentialDiploma: "Diploma program",
    credentialCertificate: "Certification",
  },
  common: {
    skipToContent: "Skip to main content",
    downloadCv: "Download CV",
    downloadCvFallback: "Download CV (Spanish)",
    privateCode: "Private codebase",
    home: "Home",
    languageSwitcher: "Language",
  },
  nav: {
    label: "Main navigation",
  },
  sidebar: {
    label: "Section and social navigation",
    sections: "Sections",
    items: {
      home: "Home",
      projects: "Projects",
      skills: "Skills",
      experience: "Experience",
      certs: "Certifications",
      contact: "Contact",
    },
  },
  hero: {
    label: "Introduction",
    badge: "Ready to build",
    taglineTop: "I build next-generation digital products",
    taglineBottom: [
      { text: "where " },
      { text: "clean code", highlight: true },
      { text: ", " },
      { text: "smart design", highlight: true },
      { text: ", and " },
      { text: "automation", highlight: true },
      { text: " converge." },
    ],
    viewProjects: "View projects ↓",
  },
  photo: {
    alt: "Linda Dayanna Loaiza, Software Engineer and Full Stack Developer",
    status: "let's connect",
  },
  projects: {
    title: "Projects",
    viewDetail: "view details ↗",
    viewCaseStudy: "View case study →",
    closeDetail: "Close {title} details",
  },
  skills: {
    title: "Skills",
    technologiesCount: "{count} technologies",
  },
  experience: {
    title: "Experience",
    caseStudies: "Case studies:",
    present: "Present",
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  },
  certs: {
    title: "Certifications",
    availableOnRequest: "// all certificates available upon request",
    diplomaTag: "Diploma program",
  },
  contact: {
    title: "Contact",
    headline: [{ text: "Let's build something " }, { text: "together.", highlight: true }],
    text: "Whether you want to improve a project, have a job opportunity, or just want to say hi, feel free to reach out.",
  },
  footer: {
    builtBy: "Designed and built by",
  },
  caseStudy: {
    allProjects: "← All projects",
    breadcrumb: "Breadcrumb",
    challenge: "The challenge",
    solution: "The solution",
    role: "My role: {role} at {company}",
    roleNav: "My role",
    architecture: "Architecture and stack",
    technologiesUsed: "Technologies used",
    infrastructure: "Cloud infrastructure and best practices",
    results: "Results",
    ctaTitle: [
      { text: "Looking for someone to take a product " },
      { text: "from idea to production", highlight: true },
      { text: "?" },
    ],
    ctaText:
      "I can join your team as a Software Engineer, Full Stack Developer, or Tech Lead, or support your project from architecture through deployment. Let's talk.",
    ctaContact: "Email me",
    otherProjects: "More projects",
    previous: "← Previous",
    next: "Next →",
  },
  markdown: {
    htmlVersion: "HTML version",
    otherLanguages: "Other languages",
    company: "Company",
    role: "Role",
    year: "Year",
    status: "Status",
    stack: "Stack",
    keyFigures: "Key figures",
    links: "Links",
    caseStudy: "Case study",
    period: "Period",
    llmsNote:
      "Bilingual portfolio (Spanish and English). Every page has a Markdown version: append .md to the URL or send Accept: text/markdown.",
  },
  notFound: {
    title: "Page not found",
    back: "← Back to home",
  },
};
