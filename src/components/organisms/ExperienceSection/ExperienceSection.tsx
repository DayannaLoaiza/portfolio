import type { CSSProperties } from "react";
import { SectionTitle } from "@/components/atoms/SectionTitle/SectionTitle";
import { ExperienceEntry } from "@/components/molecules/ExperienceEntry/ExperienceEntry";
import { ExperienceLaneGraph } from "@/components/molecules/ExperienceLaneGraph/ExperienceLaneGraph";
import { buildExperienceLanes } from "@/lib/experience-lanes";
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

const laneVars = (sectorKey: string, x?: number) =>
  ({ "--rc": `var(--sector-${sectorKey})`, left: x } as CSSProperties);

export function ExperienceSection({ t, experiences, projects }: ExperienceSectionProps) {
  const { lanes, rows, width } = buildExperienceLanes(experiences);

  return (
    <section id="experience" className="experience-section u-container" aria-labelledby="experience-title">
      <SectionTitle id="experience-title" title={t.title} />

      <div className="experience-lanes" style={{ "--lanes-w": `${width}px` } as CSSProperties}>
        {/* Guias punteadas de cada carril y leyenda de sectores (decorativas:
            el sector de cada empleo ya se lee en su fila). */}
        <div className="experience-lanes__guides" aria-hidden="true">
          {lanes.map((lane, i) => (
            <span
              key={i}
              className="experience-lanes__guide"
              data-lane={i}
              style={laneVars(lane.sectorKey, lane.x)}
            />
          ))}
        </div>
        <div className="experience-lanes__head" aria-hidden="true">
          <div className="experience-lanes__dots">
            {lanes.map((lane, i) => (
              <i key={i} data-lane={i} style={laneVars(lane.sectorKey, lane.x)} />
            ))}
          </div>
          <div className="experience-lanes__legend">
            {lanes.map((lane, i) => (
              <span key={i} data-lane={i} style={laneVars(lane.sectorKey)}>
                {lane.sector}
              </span>
            ))}
          </div>
        </div>

        {rows.map((row, i) => (
          <ExperienceEntry
            key={row.experience.company}
            experience={toEntryData(row.experience)}
            projectLinks={resolveProjectLinks(row.experience, projects)}
            caseStudiesLabel={t.caseStudies}
            lane={row.lane}
            delay={i * 120}
            graph={
              <ExperienceLaneGraph
                lanes={lanes}
                lane={row.lane}
                segments={row.segments}
                width={width}
                idPrefix={`lane-${i}`}
              />
            }
          />
        ))}
      </div>
    </section>
  );
}
