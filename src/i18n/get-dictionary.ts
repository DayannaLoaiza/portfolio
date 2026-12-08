import type { Locale } from "./config";
import type { Dictionary } from "@/types/i18n";
import { es } from "./dictionaries/es";
import { en } from "./dictionaries/en";

const dictionaries: Record<Locale, Dictionary> = { es, en };

/**
 * Solo para Server Components: los Client Components reciben los textos ya
 * resueltos por props, asi su bundle no incluye los dos idiomas.
 */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
