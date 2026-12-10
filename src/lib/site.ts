import { LOCALES, LOCALE_META, type Locale } from "@/i18n/config";

/**
 * Constantes del sitio compartidas por metadata, JSON-LD, sitemap y robots.
 * Unica fuente de verdad para no repetir la URL ni el nombre en cada archivo.
 */
export const SITE_URL = "https://lindaloaiza.com";
export const FULL_NAME = "Linda Dayanna Loaiza";
export const SHORT_NAME = "Linda Loaiza";
export const SITE_NAME = `${FULL_NAME} — Portfolio`;
/**
 * 53 caracteres: por encima de ~60 Google recorta el titulo en resultados.
 * "Software Engineer" sigue en el h1, el `jobTitle` y las descripciones.
 */
export const HOME_TITLE = `${FULL_NAME} | Full Stack · AI Engineer · BIM`;

/** Fecha de la primera publicacion del portfolio (primer commit). */
export const SITE_CREATED_AT = "2026-03-16";
/**
 * Ultima edicion humana del contenido. Google pide que `dateModified` y el
 * `lastmod` del sitemap reflejen cambios reales, no la fecha de cada build:
 * actualizala al editar `src/data/` o los diccionarios.
 */
export const SITE_UPDATED_AT = "2026-12-10";

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: `${FULL_NAME} — Software Engineer & Full Stack Developer`,
};

/**
 * Next combina la metadata de layout y pagina de forma superficial: si una
 * pagina define `openGraph` o `twitter`, reemplaza el objeto completo del
 * layout (y pierde la imagen y el locale). Cada pagina hace spread de estas bases.
 */
export function baseOpenGraph(locale: Locale) {
  return {
    siteName: SITE_NAME,
    locale: LOCALE_META[locale].ogLocale,
    alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => LOCALE_META[l].ogLocale),
    images: [OG_IMAGE],
  };
}

export const baseTwitter = {
  card: "summary_large_image" as const,
  images: [OG_IMAGE.url],
};

export function absoluteUrl(path = "/"): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}
