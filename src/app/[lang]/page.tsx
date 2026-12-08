import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/atoms/JsonLd/JsonLd";
import { Sidebar } from "@/components/organisms/Sidebar/Sidebar";
import { Header } from "@/components/organisms/Header/Header";
import { HeroSection } from "@/components/organisms/HeroSection/HeroSection";
import { ProjectsSection } from "@/components/organisms/ProjectsSection/ProjectsSection";
import { SkillsSection } from "@/components/organisms/SkillsSection/SkillsSection";
import { ExperienceSection } from "@/components/organisms/ExperienceSection/ExperienceSection";
import { CertsSection } from "@/components/organisms/CertsSection/CertsSection";
import { ContactSection } from "@/components/organisms/ContactSection/ContactSection";
import { Footer } from "@/components/organisms/Footer/Footer";
import { marqueeItems, skillCategories } from "@/data/skills";
import { socialLinks } from "@/data/social";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getAlternates, getLanguageLinks, homePath } from "@/i18n/routing";
import {
  getExperiences,
  getFeaturedCert,
  getListCerts,
  getNavLinks,
  getTerminalLines,
} from "@/lib/content";
import { getCvLink } from "@/lib/cv";
import { getProjects, toProjectSummary } from "@/lib/projects";
import { getHomeGraph } from "@/lib/structured-data";
import { HOME_TITLE, baseOpenGraph, baseTwitter } from "@/lib/site";
import "./page.css";

/** Ids de las secciones de la home, en orden; la etiqueta sale del diccionario. */
const HOME_SECTION_IDS = ["home", "projects", "skills", "experience", "certs", "contact"] as const;

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const description = getDictionary(lang).meta.homeDescription;

  return {
    description,
    alternates: getAlternates(lang, homePath),
    openGraph: {
      ...baseOpenGraph(lang),
      type: "profile",
      firstName: "Linda Dayanna",
      lastName: "Loaiza",
      url: homePath(lang),
      title: HOME_TITLE,
      description,
    },
    twitter: { ...baseTwitter, title: HOME_TITLE, description },
  };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const t = getDictionary(lang);
  const projects = getProjects(lang);
  const cv = getCvLink(lang, t.common);

  return (
    <>
      <JsonLd data={getHomeGraph(lang, t)} />
      <Sidebar
        label={t.sidebar.label}
        sectionsLabel={t.sidebar.sections}
        sections={HOME_SECTION_IDS.map((id) => ({ id, label: t.sidebar.items[id] }))}
        socialLinks={socialLinks}
      />
      <main id="main-content" className="main-content">
        <HeroSection
          t={t.hero}
          photo={t.photo}
          header={
            <Header
              navLabel={t.nav.label}
              navLinks={getNavLinks(lang)}
              languageLabel={t.common.languageSwitcher}
              languageLinks={getLanguageLinks(lang, homePath)}
            />
          }
          terminalLines={getTerminalLines(lang)}
          cv={cv}
        />
        <ProjectsSection
          projects={projects.map(toProjectSummary)}
          t={t.projects}
          privateCode={t.common.privateCode}
        />
        <SkillsSection t={t.skills} categories={skillCategories} marqueeItems={marqueeItems} />
        <ExperienceSection
          t={t.experience}
          experiences={getExperiences(lang, t.experience)}
          projects={projects}
        />
        <CertsSection t={t.certs} featured={getFeaturedCert(lang)} certs={getListCerts(lang)} />
        <ContactSection t={t.contact} cv={cv} socialLinks={socialLinks} />
        <Footer builtBy={t.footer.builtBy} />
      </main>
    </>
  );
}
