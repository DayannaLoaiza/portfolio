"use client";

import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import type { ExperienceEntryData, ExperienceProjectLink } from "@/types/experience";
import { Badge } from "@/components/atoms/Badge/Badge";
import { useInView } from "@/hooks/useInView";
import "./ExperienceEntry.css";

interface ExperienceEntryProps {
  experience: ExperienceEntryData;
  projectLinks?: ExperienceProjectLink[];
  /** Etiqueta antes de los enlaces ("Casos de estudio:"). */
  caseStudiesLabel: string;
  /** Tramo del grafico de carriles (Server Component, decorativo). */
  graph: ReactNode;
  /** Indice del carril: enlaza la fila con su guia y su leyenda (resaltado). */
  lane: number;
  delay?: number;
}

/** "Feb 2024 — Actualidad" se marca con <time> en cada extremo con fecha. */
function Period({ experience }: { experience: ExperienceEntryData }) {
  const { start, end } = experience.period;
  return (
    <span className="experience-entry__period">
      <time dateTime={experience.startDate}>{start}</time>
      {" — "}
      {experience.endDate ? <time dateTime={experience.endDate}>{end}</time> : end}
    </span>
  );
}

export function ExperienceEntry({
  experience,
  projectLinks = [],
  caseStudiesLabel,
  graph,
  lane,
  delay = 0,
}: ExperienceEntryProps) {
  const { ref, isInView } = useInView({ threshold: 0.15 });

  return (
    <article
      ref={ref}
      className={`experience-entry${isInView ? " experience-entry--visible" : ""}`}
      data-lane={lane}
      style={{
        "--rc": `var(--sector-${experience.sectorKey})`,
        transitionDelay: `${delay}ms`,
      } as CSSProperties}
    >
      <div className="experience-entry__graph">{graph}</div>

      <div className="experience-entry__body">
        <div className="experience-entry__top">
          <h3 className="experience-entry__role">{experience.role}</h3>
          <Period experience={experience} />
        </div>
        <div className="experience-entry__who">
          <strong className="experience-entry__company">{experience.company}</strong>
          <span className="experience-entry__sector">{experience.sector}</span>
        </div>
        <div className="experience-entry__meta">
          <span className="experience-entry__badges">
            {experience.badges.map((badge) => (
              <Badge key={badge.label} variant="experience" experienceVariant={badge.variant}>
                {badge.label}
              </Badge>
            ))}
          </span>
          {projectLinks.length > 0 && (
            <p className="experience-entry__projects">
              <span className="experience-entry__projects-label">{caseStudiesLabel}</span>
              {projectLinks.map((link) => (
                <Link key={link.href} href={link.href} className="experience-entry__project-link">
                  {link.title}
                </Link>
              ))}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
