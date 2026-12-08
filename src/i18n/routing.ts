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

/*
 * Version Markdown de cada pagina, para agentes de IA: la URL publica mas
 * `.md` (`/proyectos/visor-bim.md`); las homes usan `index.md` (`/index.md`,
 * `/en/index.md`). Internamente la sirven los Route Handlers de `app/[lang]/md`.
 */
const MARKDOWN_SEGMENT = "md";
/** Slugs validos (minusculas y guiones): acota el patron de los rewrites. */
const SLUG_PATTERN = "[a-z0-9-]+";

function isHomePath(path: string): boolean {
  return LOCALES.some((locale) => homePath(locale) === path);
}

/** Ruta publica `.md` de cualquier pagina publica. */
export function toMarkdownPath(path: string): string {
  if (path === "/") return "/index.md";
  return isHomePath(path) ? `${path}/index.md` : `${path}.md`;
}

/**
 * `alternates` de la metadata: canonical propio, hreflang de cada idioma mas
 * `x-default` y la version Markdown (`<link rel="alternate" type="text/markdown">`).
 * Next resuelve las rutas a URLs absolutas con `metadataBase`.
 */
export function getAlternates(locale: Locale, pathFor: (locale: Locale) => string) {
  return {
    canonical: pathFor(locale),
    languages: getLanguageAlternates(pathFor),
    types: { "text/markdown": toMarkdownPath(pathFor(locale)) },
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
    // Primero las de Markdown: si no, `/` → `/es` ganaria a la negociacion.
    ...getMarkdownRewrites(),
    { source: "/", destination: prefix },
    { source: `/${segment}/:slug`, destination: `${prefix}/${INTERNAL_PROJECTS_SEGMENT}/:slug` },
  ];
}

/** Destino interno (Route Handler) de la version Markdown. */
function markdownHomeDestination(locale: Locale): string {
  return `/${locale}/${MARKDOWN_SEGMENT}`;
}

function markdownProjectDestination(locale: Locale): string {
  return `/${locale}/${MARKDOWN_SEGMENT}/${INTERNAL_PROJECTS_SEGMENT}/:slug`;
}

/**
 * Paginas HTML que tambien responden en Markdown si la peticion trae
 * `Accept: text/markdown` (negociacion de contenido, patron documentado por
 * Next). Sus respuestas llevan `Vary: Accept` (ver `getMarkdownHeaders`).
 */
function getNegotiableRoutes(): { source: string; destination: string }[] {
  return LOCALES.flatMap((locale) => [
    { source: homePath(locale), destination: markdownHomeDestination(locale) },
    {
      source: `${projectsIndexPath(locale)}/:slug(${SLUG_PATTERN})`,
      destination: markdownProjectDestination(locale),
    },
  ]);
}

const ACCEPTS_MARKDOWN = [
  { type: "header" as const, key: "accept", value: "(.*)text/markdown(.*)" },
];

function getMarkdownRewrites() {
  const negotiated = getNegotiableRoutes().map((route) => ({ ...route, has: ACCEPTS_MARKDOWN }));
  const suffixed = LOCALES.flatMap((locale) => [
    { source: toMarkdownPath(homePath(locale)), destination: markdownHomeDestination(locale) },
    {
      source: `${projectsIndexPath(locale)}/:slug(${SLUG_PATTERN})\\.md`,
      destination: markdownProjectDestination(locale),
    },
  ]);
  return [...negotiated, ...suffixed];
}

/** La CDN debe separar en cache la variante HTML y la Markdown de la misma URL. */
export function getMarkdownHeaders() {
  return getNegotiableRoutes().map(({ source }) => ({
    source,
    headers: [{ key: "Vary", value: "Accept" }],
  }));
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
