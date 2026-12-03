import {
  DEFAULT_LOCALE,
  INTERNAL_PROJECTS_SEGMENT,
  LOCALES,
  LOCALE_META,
  X_DEFAULT_LOCALE,
  type Locale,
} from "./config";

/*
 * Rutas publicas por idioma. El idioma por defecto va sin prefijo (`/`,
 * `/proyectos/visor-bim`); los demas, con prefijo (`/en`, `/en/projects/bim-viewer`).
 * Sin imports con alias: `next.config.ts` tambien carga este archivo.
 */

function localePrefix(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? "" : `/${locale}`;
}

export function homePath(locale: Locale): string {
  return localePrefix(locale) || "/";
}

export function projectsIndexPath(locale: Locale): string {
  return `${localePrefix(locale)}/${LOCALE_META[locale].projectsSegment}`;
}

export function projectPath(locale: Locale, slug: string): string {
  return `${projectsIndexPath(locale)}/${slug}`;
}

/** Ancla de la seccion de proyectos en la home del idioma. */
export function projectsAnchorPath(locale: Locale): string {
  return `${localePrefix(locale) || "/"}#projects`;
}

/**
 * `alternates` de la metadata: canonical propio y hreflang de cada idioma mas
 * `x-default`. Next resuelve las rutas a URLs absolutas con `metadataBase`.
 */
export function getAlternates(locale: Locale, pathFor: (locale: Locale) => string) {
  return {
    canonical: pathFor(locale),
    languages: getLanguageAlternates(pathFor),
  };
}

export function getLanguageAlternates(pathFor: (locale: Locale) => string) {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[LOCALE_META[l].htmlLang] = pathFor(l);
  languages["x-default"] = pathFor(X_DEFAULT_LOCALE);
  return languages;
}

/*
 * Reglas de `next.config.ts`. Orden documentado: redirects → rewrites
 * `beforeFiles`; un rewrite no vuelve a pasar por los redirects, asi que
 * `/` → `/es` (interno) y `/es` → `/` (externo) no forman un bucle.
 */
export function getI18nRewrites() {
  const prefix = `/${DEFAULT_LOCALE}`;
  const segment = LOCALE_META[DEFAULT_LOCALE].projectsSegment;
  return [
    { source: "/", destination: prefix },
    { source: `/${segment}/:slug`, destination: `${prefix}/${INTERNAL_PROJECTS_SEGMENT}/:slug` },
  ];
}

export function getI18nRedirects() {
  const prefix = `/${DEFAULT_LOCALE}`;
  // Sin indice de proyectos: quien recorte la URL de un caso de estudio
  // vuelve a la seccion de la home en vez de ver un 404.
  const projectIndexes = LOCALES.map((locale) => ({
    source: projectsIndexPath(locale),
    destination: projectsAnchorPath(locale),
    permanent: false,
  }));
  // La version con prefijo del idioma por defecto duplicaria el contenido.
  const defaultLocaleDuplicates = [
    { source: prefix, destination: "/", permanent: true },
    {
      source: `${prefix}/${INTERNAL_PROJECTS_SEGMENT}/:slug`,
      destination: projectPath(DEFAULT_LOCALE, ":slug"),
      permanent: true,
    },
  ];
  return [...projectIndexes, ...defaultLocaleDuplicates];
}

export interface LanguageLink {
  locale: Locale;
  href: string;
  /** Codigo visible ("ES"). */
  code: string;
  /** Nombre en su propio idioma ("Español"): nombre accesible del enlace. */
  name: string;
  hrefLang: string;
  current: boolean;
}

/** Enlaces a la misma pagina en cada idioma, para el selector. */
export function getLanguageLinks(current: Locale, pathFor: (locale: Locale) => string): LanguageLink[] {
  return LOCALES.map((locale) => ({
    locale,
    href: pathFor(locale),
    code: locale.toUpperCase(),
    name: LOCALE_META[locale].nativeName,
    hrefLang: LOCALE_META[locale].htmlLang,
    current: locale === current,
  }));
}
