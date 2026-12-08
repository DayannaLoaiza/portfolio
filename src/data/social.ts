import type { NavLinkSource, SocialLink, TerminalLineSource } from "@/types/common";
import type { Localized } from "@/types/i18n";

/**
 * CV por idioma: rutas reales en /public (sensibles a mayusculas en el
 * servidor). Si el PDF de un idioma no existe, `src/lib/cv.ts` usa el del
 * idioma por defecto y lo indica en el boton.
 */
export const CV_URLS: Localized<string> = {
  es: "/files/Linda-Loaiza-HV.pdf",
  en: "/files/Linda-Loaiza-CV-EN.pdf",
};

export const CONTACT_EMAIL = "lindadayannaloaiza@gmail.com";

export const socialLinks: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/DayannaLoaiza", icon: "github" },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/lindadayannaloaiza/",
    icon: "linkedin",
  },
  { name: "Email", url: `mailto:${CONTACT_EMAIL}`, icon: "email" },
];

export const terminalLines: TerminalLineSource[] = [
  { type: "cmd", prompt: "▸", text: "experience" },
  { type: "out", highlight: "4+", text: { es: "años de experiencia", en: "years of experience" } },
  { type: "cmd", prompt: "▸", text: "projects" },
  {
    type: "out",
    highlight: "7+",
    text: {
      es: "proyectos entregados y en los que he contribuido",
      en: "projects delivered or contributed to",
    },
  },
];

export const navLinks: NavLinkSource[] = [
  { label: { es: "// inicio", en: "// home" }, href: "#home" },
  { label: { es: "proyectos", en: "projects" }, href: "#projects" },
  { label: { es: "skills", en: "skills" }, href: "#skills" },
  { label: { es: "contacto", en: "contact" }, href: "#contact" },
];
