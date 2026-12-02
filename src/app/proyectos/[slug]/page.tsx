import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/atoms/JsonLd/JsonLd";
import { Breadcrumb } from "@/components/molecules/Breadcrumb/Breadcrumb";
import { ProjectCaseStudy } from "@/components/organisms/ProjectCaseStudy/ProjectCaseStudy";
import { Footer } from "@/components/organisms/Footer/Footer";
import { projects } from "@/data/projects";
import { CV_URL, CONTACT_EMAIL } from "@/data/social";
import {
  getAdjacentProjects,
  getProjectBySlug,
  getProjectPath,
} from "@/lib/projects";
import { getProjectGraph } from "@/lib/structured-data";
import { SHORT_NAME, baseOpenGraph, baseTwitter } from "@/lib/site";
import "../../page.css";
import "./page.css";

// Solo existen los slugs de `projects`: cualquier otro responde 404.
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const path = getProjectPath(project.slug);

  // `openGraph` y `twitter` se declaran completos: Next no los fusiona con
  // los del layout, los reemplaza.
  return {
    title: project.seoTitle,
    description: project.summary,
    alternates: { canonical: path },
    openGraph: {
      ...baseOpenGraph,
      type: "article",
      url: path,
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
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const adjacent = getAdjacentProjects(slug);
  if (!project || !adjacent) notFound();

  const toNavLink = (p: typeof project) => ({
    title: p.title,
    href: getProjectPath(p.slug),
  });

  return (
    <>
      <JsonLd data={getProjectGraph(project)} />
      <main id="main-content" className="main-content main-content--standalone">
        <div className="project-page">
          <div className="project-page__topbar">
            <Link href="/" className="project-page__brand">
              {SHORT_NAME.toLowerCase().replace(" ", ".")}
              <span className="project-page__brand-dot">_</span>
            </Link>
            <Link href="/#projects" className="project-page__back">
              ← Todos los proyectos
            </Link>
          </div>

          <Breadcrumb items={[{ label: "Inicio", href: "/" }, { label: project.title }]} />

          <ProjectCaseStudy
            project={project}
            prev={toNavLink(adjacent.prev)}
            next={toNavLink(adjacent.next)}
            contactHref={`mailto:${CONTACT_EMAIL}`}
            cvHref={CV_URL}
          />
        </div>
        <Footer />
      </main>
    </>
  );
}
