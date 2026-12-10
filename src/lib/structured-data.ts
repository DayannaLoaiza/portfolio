import type {
  BreadcrumbList,
  CreativeWork,
  EducationalOccupationalCredential,
  Graph,
  ItemList,
  Person,
  ProfilePage,
  WebSite,
} from "schema-dts";
import { CONTACT_EMAIL, socialLinks } from "@/data/social";
import { DEFAULT_LOCALE, LOCALES, LOCALE_META, type Locale } from "@/i18n/config";
import { formatMessage } from "@/i18n/localize";
import { homePath } from "@/i18n/routing";
import { getExperiences, getFeaturedCert, getListCerts } from "@/lib/content";
import { getProjectPathResolver, getProjects, stripHtml } from "@/lib/projects";
import { techNames } from "@/lib/tech-names";
import {
  FULL_NAME,
  OG_IMAGE,
  SHORT_NAME,
  SITE_CREATED_AT,
  SITE_NAME,
  SITE_UPDATED_AT,
  absoluteUrl,
} from "@/lib/site";
import type { Dictionary } from "@/types/i18n";
import type { Project } from "@/types/project";

/*
 * Las entidades se identifican con `@id` para que los bloques de cada pagina
 * (layout + pagina) se refieran a la misma persona y al mismo sitio en vez de
 * declarar entidades sueltas. Person y WebSite son unicos para todos los
 * idiomas; las paginas (ProfilePage, ItemList, CreativeWork) tienen un `@id`
 * por idioma porque cada version vive en su propia URL.
 */
const PERSON_ID = absoluteUrl("/#person");
const WEBSITE_ID = absoluteUrl("/#website");

const personRef = { "@id": PERSON_ID };

function inLanguage(locale: Locale): string {
  return LOCALE_META[locale].htmlLang;
}

function homeUrl(locale: Locale): string {
  return absoluteUrl(homePath(locale));
}

function projectsListId(locale: Locale): string {
  return `${homeUrl(locale)}#projects`;
}

function projectWorkId(id: string, locale: Locale): string {
  return `${absoluteUrl(getProjectPathResolver(id)(locale))}#work`;
}

function projectKeywords(project: Project): string {
  return project.techKeys.map((k) => techNames[k] ?? k).join(", ");
}

function getCredentials(locale: Locale, t: Dictionary["meta"]): EducationalOccupationalCredential[] {
  const featuredCert = getFeaturedCert(locale);
  // `issuer` del destacado incluye el año ("MinTic · UdeA · 2022"): se descarta.
  const featuredIssuer = featuredCert.issuer
    .split(" · ")
    .filter((part) => part !== featuredCert.year)
    .join(" · ");

  return [
    ...featuredCert.diplomas.map((d) => ({
      "@type": "EducationalOccupationalCredential" as const,
      name: d.name,
      credentialCategory: t.credentialDiploma,
      recognizedBy: { "@type": "Organization" as const, name: featuredIssuer },
      dateCreated: featuredCert.year,
    })),
    ...getListCerts(locale).map((c) => ({
      "@type": "EducationalOccupationalCredential" as const,
      name: c.name,
      credentialCategory: t.credentialCertificate,
      recognizedBy: { "@type": "Organization" as const, name: c.issuer },
      dateCreated: c.year,
    })),
  ];
}

/**
 * Empleos anteriores como `OrganizationRole` (patron Role de schema.org):
 * cargo, fechas y funciones del CV sin mostrarlos en la interfaz.
 */
function getPastRoles(locale: Locale, dict: Dictionary) {
  return getExperiences(locale, dict.experience)
    .filter((exp) => !exp.current)
    .map((exp) => ({
      "@type": "OrganizationRole" as const,
      roleName: exp.role,
      startDate: exp.startDate,
      endDate: exp.endDate,
      ...(exp.responsibilities?.length && {
        description: exp.responsibilities.join(" "),
      }),
      alumniOf: {
        "@type": "Organization" as const,
        name: exp.company,
        description: exp.sector,
      },
    }));
}

function getPerson(locale: Locale, dict: Dictionary): Person {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: FULL_NAME,
    // La forma corta como variante: ambas resuelven a la misma entidad.
    alternateName: SHORT_NAME,
    // Como array cada rol se resuelve por separado.
    jobTitle: ["Software Engineer", "Full Stack Developer", "AI Engineer", "Tech Lead"],
    description: dict.meta.personDescription,
    url: absoluteUrl(),
    image: absoluteUrl(OG_IMAGE.url),
    sameAs: socialLinks
      .filter((l) => l.url.startsWith("http"))
      .map((l) => l.url),
    // `Organization` no tiene `industry` en schema.org: el sector va en `description`.
    worksFor: {
      "@type": "Organization",
      name: "Amarilo S.A.S",
      description: dict.meta.employerDescription,
    },
    alumniOf: getPastRoles(locale, dict),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bogotá",
      addressCountry: "CO",
    },
    knowsAbout: [
      "React",
      "Next.js",
      "Node.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "Azure",
      "Azure Databricks",
      "ETL",
      "DevOps",
      "BIM",
      "Autodesk Platform Services",
      "Forge Viewer",
      "AEC",
      "AI-Assisted Software Development",
      "Spec-Driven Development",
    ],
    hasCredential: getCredentials(locale, dict.meta),
    email: CONTACT_EMAIL,
  };
}

function getWebSite(): WebSite {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: absoluteUrl(),
    inLanguage: LOCALES.map(inLanguage),
    publisher: personRef,
  };
}

/** Entidades globales: se inyectan en el layout de cada idioma. */
export function getSiteGraph(locale: Locale, dict: Dictionary): Graph {
  return {
    "@context": "https://schema.org",
    "@graph": [getPerson(locale, dict), getWebSite()],
  };
}

/**
 * Home. Google admite `ProfilePage` en paginas cuyo foco principal es una
 * persona afiliada al sitio: todo el portfolio trata de ella.
 */
export function getHomeGraph(locale: Locale, dict: Dictionary): Graph {
  const url = homeUrl(locale);

  const profilePage: ProfilePage = {
    "@type": "ProfilePage",
    "@id": `${url}#profilepage`,
    url,
    name: SITE_NAME,
    inLanguage: inLanguage(locale),
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: personRef,
    dateCreated: SITE_CREATED_AT,
    dateModified: SITE_UPDATED_AT,
  };

  const projectList: ItemList = {
    "@type": "ItemList",
    "@id": projectsListId(locale),
    name: formatMessage(dict.meta.projectListName, { name: FULL_NAME }),
    itemListElement: getProjects(locale).map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(project.href),
      name: `${project.title} — ${project.subtitle}`,
    })),
  };

  return { "@context": "https://schema.org", "@graph": [profilePage, projectList] };
}

/** Caso de estudio: la obra, sus traducciones y su ruta de navegacion. */
export function getProjectGraph(project: Project, locale: Locale, dict: Dictionary): Graph {
  const url = absoluteUrl(project.href);
  const translations = LOCALES.filter((l) => l !== locale).map((l) => ({
    "@id": projectWorkId(project.id, l),
  }));

  const work: CreativeWork = {
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    url,
    name: `${project.title} — ${project.subtitle}`,
    headline: project.seoTitle,
    abstract: project.summary,
    description: stripHtml(project.description),
    about: project.category,
    keywords: projectKeywords(project),
    // `year` admite rangos ("2024 - 2025"), que no son fechas validas para
    // `dateCreated`; `temporalCoverage` si acepta texto.
    temporalCoverage: project.year,
    inLanguage: inLanguage(locale),
    image: absoluteUrl(OG_IMAGE.url),
    creator: personRef,
    sourceOrganization: { "@type": "Organization", name: project.company },
    isPartOf: { "@id": projectsListId(locale) },
    // El original esta en el idioma por defecto; las demas versiones son traducciones.
    ...(locale === DEFAULT_LOCALE
      ? { workTranslation: translations }
      : { translationOfWork: { "@id": projectWorkId(project.id, DEFAULT_LOCALE) } }),
  };

  const breadcrumb: BreadcrumbList = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: dict.common.home, item: homeUrl(locale) },
      // El ultimo elemento puede omitir `item`: Google usa la URL de la pagina.
      { "@type": "ListItem", position: 2, name: project.title },
    ],
  };

  return { "@context": "https://schema.org", "@graph": [work, breadcrumb] };
}
