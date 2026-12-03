"use client";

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
  delay = 0,
}: ExperienceEntryProps) {
  const { ref, isInView } = useInView({ threshold: 0.15 });

  return (
    <article
      ref={ref}
      className={`experience-entry${experience.current ? " experience-entry--current" : ""}${isInView ? " experience-entry--visible" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="experience-entry__top">
        <span className="experience-entry__company">
          {experience.company} · {experience.sector}
        </span>
        <Period experience={experience} />
      </div>
      <h3 className="experience-entry__role">{experience.role}</h3>
      <div className="experience-entry__badges">
        {experience.badges.map((badge) => (
          <Badge key={badge.label} variant="experience" experienceVariant={badge.variant}>
            {badge.label}
          </Badge>
        ))}
      </div>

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
    </article>
  );
}
