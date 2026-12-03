/**
 * Configuracion de idiomas. Sin imports: `next.config.ts` la carga con ruta
 * relativa para generar los rewrites y redirects.
 *
 * Agregar un idioma: sumarlo a LOCALES y LOCALE_META, crear su diccionario y
 * completar los textos `Localized` que `tsc` marque como faltantes.
 */
export const LOCALES = ["es", "en"] as const;
export type Locale = (typeof LOCALES)[number];

/** Idioma servido sin prefijo: conserva las URLs indexadas antes del i18n. */
export const DEFAULT_LOCALE: Locale = "es";

/** Version para quien no habla ninguno de los idiomas (hreflang x-default). */
export const X_DEFAULT_LOCALE: Locale = "en";

/** Segmento interno de la ruta de proyectos (`app/[lang]/projects`). */
export const INTERNAL_PROJECTS_SEGMENT = "projects";

export const LOCALE_META: Record<
  Locale,
  {
    /** Codigo BCP 47 para `<html lang>`, `hreflang` e `inLanguage`. */
    htmlLang: string;
    /** Formato `ll_CC` de Open Graph. */
    ogLocale: string;
    /** Nombre del idioma escrito en ese idioma. */
    nativeName: string;
    /** Segmento publico de la ruta de proyectos. */
    projectsSegment: string;
  }
> = {
  es: { htmlLang: "es", ogLocale: "es_CO", nativeName: "Español", projectsSegment: "proyectos" },
  en: { htmlLang: "en", ogLocale: "en_US", nativeName: "English", projectsSegment: "projects" },
};

export function hasLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}
