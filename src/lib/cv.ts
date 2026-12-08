import fs from "node:fs";
import path from "node:path";
import { CV_URLS } from "@/data/social";
import { DEFAULT_LOCALE, LOCALE_META, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/types/i18n";

export interface CvLink {
  href: string;
  label: string;
  /** Idioma del PDF cuando no coincide con el de la pagina. */
  hrefLang?: string;
}

/** Se evalua en el build (SSG): comprueba que el PDF exista en /public. */
function existsInPublic(url: string): boolean {
  return fs.existsSync(path.join(process.cwd(), "public", url));
}

/**
 * CV del idioma de la pagina. Si ese PDF aun no existe se enlaza el del idioma
 * por defecto, con un texto que lo advierte ("Download CV (Spanish)").
 */
export function getCvLink(locale: Locale, t: Dictionary["common"]): CvLink {
  if (existsInPublic(CV_URLS[locale])) {
    return { href: CV_URLS[locale], label: t.downloadCv };
  }
  return {
    href: CV_URLS[DEFAULT_LOCALE],
    label: t.downloadCvFallback,
    hrefLang: LOCALE_META[DEFAULT_LOCALE].htmlLang,
  };
}
