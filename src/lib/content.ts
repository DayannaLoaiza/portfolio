import { experiences } from "@/data/experience";
import { featuredCert, listCerts } from "@/data/certifications";
import { navLinks, terminalLines } from "@/data/social";
import { LOCALES, LOCALE_META, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { homePath } from "@/i18n/routing";
import { localize } from "@/i18n/localize";
import type {
  Certification,
  FeaturedCertification,
  NavLink,
  NotFoundMessage,
  TerminalLine,
} from "@/types/common";
import type { Experience, Sector } from "@/types/experience";
import type { Dictionary } from "@/types/i18n";

/** "2024-02" → "Feb 2024" con las abreviaturas del diccionario (no `Intl`: en es daria "feb"/"sept"). */
function formatYearMonth(yearMonth: string, months: Dictionary["experience"]["months"]): string {
  const [year, month] = yearMonth.split("-");
  return `${months[Number(month) - 1]} ${year}`;
}

export function getExperiences(locale: Locale, t: Dictionary["experience"]): Experience[] {
  return experiences.map((exp) => ({
    role: localize(exp.role, locale),
    company: exp.company,
    sector: localize(exp.sector, locale),
    sectorKey: exp.sectorKey,
    startDate: exp.startDate,
    endDate: exp.endDate,
    current: exp.current,
    period: {
      start: formatYearMonth(exp.startDate, t.months),
      end: exp.endDate ? formatYearMonth(exp.endDate, t.months) : t.present,
    },
    badges: exp.badges.map((b) => ({ label: localize(b.label, locale), variant: b.variant })),
    responsibilities: exp.responsibilities?.map((r) => localize(r, locale)),
    projectIds: exp.projectIds,
  }));
}

/**
 * Sector de un proyecto: el de la experiencia que lo enlaza en `projectIds`
 * (no se duplica el dato en `projects.ts`).
 */
export function getProjectSector(locale: Locale, projectId: string): Sector | undefined {
  const exp = experiences.find((e) => e.projectIds?.includes(projectId));
  return exp && { key: exp.sectorKey, name: localize(exp.sector, locale) };
}

export function getFeaturedCert(locale: Locale): FeaturedCertification {
  return {
    ...featuredCert,
    tag: localize(featuredCert.tag, locale),
    name: localize(featuredCert.name, locale),
    diplomas: featuredCert.diplomas.map((d) => ({ name: localize(d.name, locale) })),
  };
}

export function getListCerts(locale: Locale): Certification[] {
  return listCerts.map((c) => ({
    ...c,
    name: localize(c.name, locale),
    badge: localize(c.badge, locale),
  }));
}

export function getTerminalLines(locale: Locale): TerminalLine[] {
  return terminalLines.map((line) => ({ ...line, text: localize(line.text, locale) }));
}

export function getNavLinks(locale: Locale): NavLink[] {
  return navLinks.map((link) => ({ href: link.href, label: localize(link.label, locale) }));
}

/** Textos del 404 en todos los idiomas (ver NotFoundView). */
export function getNotFoundMessages(): NotFoundMessage[] {
  return LOCALES.map((locale) => ({
    lang: LOCALE_META[locale].htmlLang,
    homeHref: homePath(locale),
    ...getDictionary(locale).notFound,
  }));
}
