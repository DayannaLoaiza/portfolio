import type { Localized, Text } from "./i18n";

export interface Diploma {
  name: string;
}

export interface FeaturedCertification {
  tag: string;
  name: string;
  issuer: string;
  year: string;
  pills: string[];
  diplomas: Diploma[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  badge: string;
  color: string;
  iconKey: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: "github" | "linkedin" | "email" | "cv";
}

export interface TerminalLine {
  type: "cmd" | "out";
  prompt?: string;
  /** Texto plano; nunca HTML. */
  text: string;
  /** Cifra resaltada en acento antes del texto (solo lineas `out`). */
  highlight?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

/** Bloque del 404 en un idioma. */
export interface NotFoundMessage {
  lang: string;
  title: string;
  back: string;
  homeHref: string;
}

/* ---------- Fuentes de datos localizadas ---------- */

export interface FeaturedCertificationSource {
  tag: Localized<string>;
  name: Localized<string>;
  issuer: string;
  year: string;
  pills: string[];
  diplomas: { name: Localized<string> }[];
}

export interface CertificationSource {
  name: Text;
  issuer: string;
  year: string;
  badge: Localized<string>;
  color: string;
  iconKey: string;
}

export interface TerminalLineSource extends Omit<TerminalLine, "text"> {
  text: Text;
}

export interface NavLinkSource {
  label: Localized<string>;
  href: string;
}
