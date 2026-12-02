import type { Metadata } from "next";
import { JsonLd } from "@/components/atoms/JsonLd/JsonLd";
import { Sidebar } from "@/components/organisms/Sidebar/Sidebar";
import { HeroSection } from "@/components/organisms/HeroSection/HeroSection";
import { ProjectsSection } from "@/components/organisms/ProjectsSection/ProjectsSection";
import { SkillsSection } from "@/components/organisms/SkillsSection/SkillsSection";
import { ExperienceSection } from "@/components/organisms/ExperienceSection/ExperienceSection";
import { CertsSection } from "@/components/organisms/CertsSection/CertsSection";
import { ContactSection } from "@/components/organisms/ContactSection/ContactSection";
import { Footer } from "@/components/organisms/Footer/Footer";
import { getHomeGraph } from "@/lib/structured-data";
import { FULL_NAME, baseOpenGraph, baseTwitter } from "@/lib/site";
import "./page.css";

const HOME_TITLE = `${FULL_NAME} | Software Engineer · Full Stack · BIM`;
const HOME_DESCRIPTION =
  "Software Engineer y Full Stack Developer. Plataformas web para construcción (BIM · Autodesk APS), logística de última milla y banca.";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    ...baseOpenGraph,
    type: "profile",
    firstName: "Linda Dayanna",
    lastName: "Loaiza",
    url: "/",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
  twitter: { ...baseTwitter, title: HOME_TITLE, description: HOME_DESCRIPTION },
};

export default function Home() {
  return (
    <>
      <JsonLd data={getHomeGraph()} />
      <Sidebar />
      <main id="main-content" className="main-content">
        <HeroSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <CertsSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
}
