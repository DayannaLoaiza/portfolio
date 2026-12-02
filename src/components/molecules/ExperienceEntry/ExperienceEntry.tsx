"use client";

import Link from "next/link";
import { Experience, ExperienceProjectLink } from "@/types/experience";
import { Badge } from "@/components/atoms/Badge/Badge";
import { useInView } from "@/hooks/useInView";
import "./ExperienceEntry.css";

interface ExperienceEntryProps {
  experience: Experience;
  projectLinks?: ExperienceProjectLink[];
  delay?: number;
}

/** "Feb 2024 — Actualidad" se marca con <time> en cada extremo con fecha. */
function Period({ experience }: { experience: Experience }) {
  const [startLabel, endLabel] = experience.period.split(" — ");
  return (
    <span className="experience-entry__period">
      <time dateTime={experience.startDate}>{startLabel}</time>
      {" — "}
      {experience.endDate ? <time dateTime={experience.endDate}>{endLabel}</time> : endLabel}
    </span>
  );
}

export function ExperienceEntry({ experience, projectLinks = [], delay = 0 }: ExperienceEntryProps) {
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
          <span className="experience-entry__projects-label">Casos de estudio:</span>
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
