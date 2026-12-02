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
import { projects } from "@/data/projects";
import { featuredCert, listCerts } from "@/data/certifications";
import { socialLinks } from "@/data/social";
import { experiences } from "@/data/experience";
import { techNames } from "@/lib/tech-names";
import { getProjectPath, stripHtml } from "@/lib/projects";
import {
  FULL_NAME,
  OG_IMAGE,
  SHORT_NAME,
  SITE_CREATED_AT,
  SITE_LANG,
  SITE_NAME,
  SITE_UPDATED_AT,
  absoluteUrl,
} from "@/lib/site";
import type { Project } from "@/types/project";

/*
 * Las entidades se identifican con `@id` para que los bloques de cada pagina
 * (layout + pagina) se refieran a la misma persona y al mismo sitio en vez de
 * declarar entidades sueltas.
 */
const PERSON_ID = absoluteUrl("/#person");
const WEBSITE_ID = absoluteUrl("/#website");
const PROJECTS_LIST_ID = absoluteUrl("/#projects");

const personRef = { "@id": PERSON_ID };

function projectKeywords(project: Project): string {
  return project.techKeys.map((k) => techNames[k] ?? k).join(", ");
}

function getCredentials(): EducationalOccupationalCredential[] {
  // `issuer` del destacado incluye el año ("MinTic · UdeA · 2022"): se descarta.
  const featuredIssuer = featuredCert.issuer
    .split(" · ")
    .filter((part) => part !== featuredCert.year)
    .join(" · ");

  return [
    ...featuredCert.diplomas.map((d) => ({
      "@type": "EducationalOccupationalCredential" as const,
      name: d.name,
      credentialCategory: "Diplomado",
      recognizedBy: { "@type": "Organization" as const, name: featuredIssuer },
      dateCreated: featuredCert.year,
    })),
    ...listCerts.map((c) => ({
      "@type": "EducationalOccupationalCredential" as const,
      name: c.name,
      credentialCategory: "Certificación",
      recognizedBy: { "@type": "Organization" as const, name: c.issuer },
      dateCreated: c.year,
    })),
  ];
}

/**
 * Empleos anteriores como `OrganizationRole` (patron Role de schema.org):
 * cargo, fechas y funciones del CV sin mostrarlos en la interfaz.
 */
function getPastRoles() {
  return experiences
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

function getPerson(): Person {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: FULL_NAME,
    // La forma corta como variante: ambas resuelven a la misma entidad.
    alternateName: SHORT_NAME,
    // Como array los tres roles se resuelven por separado.
    jobTitle: ["Software Engineer", "Full Stack Developer", "Tech Lead"],
    description:
      "Software Engineer y Full Stack Developer. Construyo plataformas web para el sector construcción (BIM y Autodesk Platform Services), logística de última milla y banca.",
    url: absoluteUrl(),
    image: absoluteUrl(OG_IMAGE.url),
    sameAs: socialLinks
      .filter((l) => l.url.startsWith("http"))
      .map((l) => l.url),
    // `Organization` no tiene `industry` en schema.org: el sector va en `description`.
    worksFor: {
      "@type": "Organization",
      name: "Amarilo S.A.S",
      description: "Constructora · sector construcción e infraestructura",
    },
    alumniOf: getPastRoles(),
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
      "DevOps",
      "BIM",
      "Autodesk Platform Services",
      "Forge Viewer",
      "AEC",
    ],
    hasCredential: getCredentials(),
    email: "lindadayannaloaiza@gmail.com",
  };
}

function getWebSite(): WebSite {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: absoluteUrl(),
    inLanguage: SITE_LANG,
    publisher: personRef,
  };
}

/** Entidades globales: se inyectan en el layout para todas las paginas. */
export function getSiteGraph(): Graph {
  return { "@context": "https://schema.org", "@graph": [getPerson(), getWebSite()] };
}

/**
 * Home. Google admite `ProfilePage` en paginas cuyo foco principal es una
 * persona afiliada al sitio: todo el portfolio trata de ella.
 */
export function getHomeGraph(): Graph {
  const profilePage: ProfilePage = {
    "@type": "ProfilePage",
    "@id": absoluteUrl("/#profilepage"),
    url: absoluteUrl(),
    name: SITE_NAME,
    inLanguage: SITE_LANG,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: personRef,
    dateCreated: SITE_CREATED_AT,
    dateModified: SITE_UPDATED_AT,
  };

  const projectList: ItemList = {
    "@type": "ItemList",
    "@id": PROJECTS_LIST_ID,
    name: `Proyectos de ${FULL_NAME}`,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(getProjectPath(project.slug)),
      name: `${project.title} — ${project.subtitle}`,
    })),
  };

  return { "@context": "https://schema.org", "@graph": [profilePage, projectList] };
}

/** Pagina /proyectos/[slug]: el caso de estudio y su ruta de navegacion. */
export function getProjectGraph(project: Project): Graph {
  const url = absoluteUrl(getProjectPath(project.slug));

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
    inLanguage: SITE_LANG,
    image: absoluteUrl(OG_IMAGE.url),
    creator: personRef,
    sourceOrganization: { "@type": "Organization", name: project.company },
    isPartOf: { "@id": PROJECTS_LIST_ID },
  };

  const breadcrumb: BreadcrumbList = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl() },
      // El ultimo elemento puede omitir `item`: Google usa la URL de la pagina.
      { "@type": "ListItem", position: 2, name: project.title },
    ],
  };

  return { "@context": "https://schema.org", "@graph": [work, breadcrumb] };
}
