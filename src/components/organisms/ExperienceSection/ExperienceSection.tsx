import { SectionTitle } from "@/components/atoms/SectionTitle/SectionTitle";
import { ExperienceEntry } from "@/components/molecules/ExperienceEntry/ExperienceEntry";
import { experiences } from "@/data/experience";
import { getProjectBySlug, getProjectPath } from "@/lib/projects";
import type { Experience, ExperienceProjectLink } from "@/types/experience";
import "./ExperienceSection.css";

/** Resuelve los slugs a enlaces aqui para que la molecula no importe datos. */
function resolveProjectLinks(exp: Experience): ExperienceProjectLink[] {
  return (exp.projectSlugs ?? []).flatMap((slug) => {
    const project = getProjectBySlug(slug);
    return project ? [{ title: project.title, href: getProjectPath(slug) }] : [];
  });
}

/**
 * ExperienceEntry es cliente: se le pasa solo lo que pinta. `responsibilities`
 * vive en el JSON-LD y no debe viajar en el payload del componente.
 */
function toVisibleExperience(exp: Experience): Experience {
  const visible = { ...exp };
  delete visible.responsibilities;
  return visible;
}

export function ExperienceSection() {
  return (
    <section id="experience" className="experience-section" aria-labelledby="experience-title">
      <SectionTitle id="experience-title" title="Experiencia" />

      <div className="experience-section__list">
        {experiences.map((exp, i) => (
          <ExperienceEntry
            key={exp.company}
            experience={toVisibleExperience(exp)}
            projectLinks={resolveProjectLinks(exp)}
            delay={i * 150}
          />
        ))}
      </div>
    </section>
  );
}
