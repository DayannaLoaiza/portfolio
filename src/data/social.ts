import { SocialLink, TerminalLine } from "@/types/common";

/** Ruta real del PDF en /public (sensible a mayusculas en el servidor). */
export const CV_URL = "/files/Linda-Loaiza-HV.pdf";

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

export const terminalLines: TerminalLine[] = [
  { type: "cmd", prompt: "▸", text: "experience" },
  { type: "out", highlight: "4+", text: "años de experiencia" },
  { type: "cmd", prompt: "▸", text: "projects" },
  { type: "out", highlight: "7+", text: "proyectos entregados y en los que he contribuido" },
];

export const navLinks = [
  { label: "// inicio", href: "#home" },
  { label: "proyectos", href: "#projects" },
  { label: "skills", href: "#skills" },
  { label: "contacto", href: "#contact" },
];
