import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/atoms/JsonLd/JsonLd";
import { Breadcrumb } from "@/components/molecules/Breadcrumb/Breadcrumb";
import { LanguageSwitcher } from "@/components/molecules/LanguageSwitcher/LanguageSwitcher";
import { ProjectCaseStudy } from "@/components/organisms/ProjectCaseStudy/ProjectCaseStudy";
import { Footer } from "@/components/organisms/Footer/Footer";
import { CONTACT_EMAIL } from "@/data/social";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import {
  getAlternates,
  getLanguageLinks,
  homePath,
  projectsAnchorPath,
} from "@/i18n/routing";
import { getCvLink } from "@/lib/cv";
import {
  getAdjacentProjects,
  getProjectBySlug,
  getProjectPathResolver,
  getProjects,
} from "@/lib/projects";
import { getProjectGraph } from "@/lib/structured-data";
import { SHORT_NAME, baseOpenGraph, baseTwitter } from "@/lib/site";
import type { Project } from "@/types/project";
import "../../page.css";
import "./page.css";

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
  if (!project || !adjacent) notFound();

  const t = getDictionary(lang);
  const toNavLink = (p: Project) => ({ title: p.title, href: p.href });

  return (
    <>
      <JsonLd data={getProjectGraph(project, lang, t)} />
      <main id="main-content" className="main-content main-content--standalone">
        <div className="project-page">
          <div className="project-page__topbar">
            <Link href={homePath(lang)} className="project-page__brand">
              {SHORT_NAME.toLowerCase().replace(" ", ".")}
              <span className="project-page__brand-dot">_</span>
            </Link>
            <div className="project-page__actions">
              <Link href={projectsAnchorPath(lang)} className="project-page__back">
                {t.caseStudy.allProjects}
              </Link>
              <LanguageSwitcher
                label={t.common.languageSwitcher}
                links={getLanguageLinks(lang, getProjectPathResolver(project.id))}
              />
            </div>
          </div>

          <Breadcrumb
            label={t.caseStudy.breadcrumb}
            items={[{ label: t.common.home, href: homePath(lang) }, { label: project.title }]}
          />

          <ProjectCaseStudy
            project={project}
            prev={toNavLink(adjacent.prev)}
            next={toNavLink(adjacent.next)}
            t={t.caseStudy}
            privateCode={t.common.privateCode}
            contactHref={`mailto:${CONTACT_EMAIL}`}
            cv={getCvLink(lang, t.common)}
          />
        </div>
        <Footer builtBy={t.footer.builtBy} />
      </main>
    </>
  );
}
