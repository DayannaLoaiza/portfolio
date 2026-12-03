import { SectionTitle } from "@/components/atoms/SectionTitle/SectionTitle";
import { ExperienceEntry } from "@/components/molecules/ExperienceEntry/ExperienceEntry";
import type { Experience, ExperienceEntryData, ExperienceProjectLink } from "@/types/experience";
import type { Dictionary } from "@/types/i18n";
import type { Project } from "@/types/project";
import "./ExperienceSection.css";

interface ExperienceSectionProps {
  t: Dictionary["experience"];
  experiences: Experience[];
  /** Proyectos del mismo idioma, para enlazar cada rol con sus casos de estudio. */
  projects: Pick<Project, "id" | "title" | "href">[];
}

/** Resuelve los ids a enlaces aqui para que la molecula no importe datos. */
function resolveProjectLinks(
  exp: Experience,
  projects: ExperienceSectionProps["projects"],
): ExperienceProjectLink[] {
  return (exp.projectIds ?? []).flatMap((id) => {
    const project = projects.find((p) => p.id === id);
    return project ? [{ title: project.title, href: project.href }] : [];
  });
}

/**
 * ExperienceEntry es cliente: se le pasa solo lo que pinta. `responsibilities`
 * vive en el JSON-LD y no debe viajar en el payload del componente.
 */
function toEntryData(exp: Experience): ExperienceEntryData {
  const visible: Partial<Experience> = { ...exp };
  delete visible.responsibilities;
  delete visible.projectIds;
  return visible as ExperienceEntryData;
}

export function ExperienceSection({ t, experiences, projects }: ExperienceSectionProps) {
  return (
    <section id="experience" className="experience-section" aria-labelledby="experience-title">
      <SectionTitle id="experience-title" title={t.title} />

      <div className="experience-section__list">
        {experiences.map((exp, i) => (
          <ExperienceEntry
            key={exp.company}
            experience={toEntryData(exp)}
            projectLinks={resolveProjectLinks(exp, projects)}
            caseStudiesLabel={t.caseStudies}
            delay={i * 150}
          />
        ))}
      </div>
    </section>
  );
}
