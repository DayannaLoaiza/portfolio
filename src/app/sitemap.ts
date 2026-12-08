import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { LOCALES, type Locale } from "@/i18n/config";
import { getLanguageAlternates, homePath } from "@/i18n/routing";
import { getProjectPathResolver } from "@/lib/projects";
import { SITE_UPDATED_AT, absoluteUrl } from "@/lib/site";

type Entry = MetadataRoute.Sitemap[number];

/**
 * Una entrada por pagina y por idioma. Cada una lista todas sus versiones
 * (incluida ella misma, como exige Google) y `x-default`.
 */
function localizedEntries(
  pathFor: (locale: Locale) => string,
  options: Pick<Entry, "changeFrequency" | "priority">,
): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    Object.entries(getLanguageAlternates(pathFor)).map(([lang, path]) => [lang, absoluteUrl(path)]),
  );

  return LOCALES.map((locale) => ({
    url: absoluteUrl(pathFor(locale)),
    lastModified: SITE_UPDATED_AT,
    alternates: { languages },
    ...options,
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...localizedEntries(homePath, { changeFrequency: "monthly", priority: 1 }),
    ...projects.flatMap((project) =>
      localizedEntries(getProjectPathResolver(project.id), {
        changeFrequency: "yearly",
        priority: 0.8,
      }),
    ),
  ];
}
