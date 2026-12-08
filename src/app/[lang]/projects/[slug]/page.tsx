import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/atoms/JsonLd/JsonLd";
import { CaseHeader } from "@/components/molecules/CaseHeader/CaseHeader";
import type { ProjectNavLink } from "@/components/molecules/ProjectNav/ProjectNav";
import { ProjectCaseStudy } from "@/components/organisms/ProjectCaseStudy/ProjectCaseStudy";
import { getCaseSections } from "@/components/organisms/ProjectCaseStudy/case-sections";
import { Footer } from "@/components/organisms/Footer/Footer";
import { Sidebar } from "@/components/organisms/Sidebar/Sidebar";
import { CONTACT_EMAIL, socialLinks } from "@/data/social";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import {
  getAlternates,
  getLanguageLinks,
  homePath,
  projectsAnchorPath,
} from "@/i18n/routing";
import { getProjectSector } from "@/lib/content";
import { getCvLink } from "@/lib/cv";
import {
  getAdjacentProjects,
  getProjectBySlug,
  getProjectPathResolver,
  getProjects,
} from "@/lib/projects";
import { getProjectGraph } from "@/lib/structured-data";
import { baseOpenGraph, baseTwitter } from "@/lib/site";
import type { Project } from "@/types/project";
import "../../page.css";

// Solo existen los slugs de cada idioma: cualquier otro responde 404.
export const dynamicParams = false;

type Props = PageProps<"/[lang]/projects/[slug]">;

/** Se ejecuta una vez por cada `lang` del layout: slugs traducidos de ese idioma. */
export function generateStaticParams({ params }: { params: { lang: string } }) {
  if (!hasLocale(params.lang)) return [];
  return getProjects(params.lang).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const project = getProjectBySlug(lang, slug);
  if (!project) return {};

  // `openGraph` y `twitter` se declaran completos: Next no los fusiona con
  // los del layout, los reemplaza.
  return {
    title: project.seoTitle,
    description: project.summary,
    alternates: getAlternates(lang, getProjectPathResolver(project.id)),
    openGraph: {
      ...baseOpenGraph(lang),
      type: "article",
      url: project.href,
      title: project.seoTitle,
      description: project.summary,
    },
    twitter: {
      ...baseTwitter,
      title: project.seoTitle,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const project = getProjectBySlug(lang, slug);
  const adjacent = getAdjacentProjects(lang, slug);
  const sector = project && getProjectSector(lang, project.id);
  if (!project || !adjacent || !sector) notFound();

  const t = getDictionary(lang);
  const sections = getCaseSections(project, t.caseStudy);
  const toNavLink = (p: Project): ProjectNavLink => ({
    title: p.title,
    href: p.href,
    category: p.category,
    year: p.year,
    summary: p.summary,
  });

  return (
    <>
      <JsonLd data={getProjectGraph(project, lang, t)} />
      <Sidebar
        label={t.sidebar.label}
        sectionsLabel={t.sidebar.sections}
        sections={sections.map((s) => ({ id: s.id, label: s.navLabel }))}
        socialLinks={socialLinks}
      />
      <main id="main-content" className="main-content">
        <ProjectCaseStudy
          project={project}
          sector={sector}
          sections={sections}
          header={
            <CaseHeader
              breadcrumbLabel={t.caseStudy.breadcrumb}
              breadcrumb={[
                { label: t.common.home, href: homePath(lang) },
                { label: t.projects.title, href: projectsAnchorPath(lang) },
                { label: project.title },
              ]}
              languageLabel={t.common.languageSwitcher}
              languageLinks={getLanguageLinks(lang, getProjectPathResolver(project.id))}
              back={{ label: t.caseStudy.allProjects, href: projectsAnchorPath(lang) }}
            />
          }
          prev={toNavLink(adjacent.prev)}
          next={toNavLink(adjacent.next)}
          t={t.caseStudy}
          tocLabel={t.sidebar.sections}
          privateCode={t.common.privateCode}
          contactHref={`mailto:${CONTACT_EMAIL}`}
          socialLinks={socialLinks.filter((link) => link.icon !== "email")}
          cv={getCvLink(lang, t.common)}
        />
        <Footer builtBy={t.footer.builtBy} />
      </main>
    </>
  );
}
