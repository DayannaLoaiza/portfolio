import type { CSSProperties, ReactNode } from "react";
import { SectionTitle } from "@/components/atoms/SectionTitle/SectionTitle";
import { StatusPill } from "@/components/atoms/StatusPill/StatusPill";
import { CaseCta } from "@/components/molecules/CaseCta/CaseCta";
import { CaseToc } from "@/components/molecules/CaseToc/CaseToc";
import { ProjectMetrics } from "@/components/molecules/ProjectMetrics/ProjectMetrics";
import { ProjectNav, type ProjectNavLink } from "@/components/molecules/ProjectNav/ProjectNav";
import { ResultsComparison } from "@/components/molecules/ResultsComparison/ResultsComparison";
import { CaseFigure, hasCaseFigure } from "@/components/molecules/CaseFigure/CaseFigure";
import { TechStack } from "@/components/molecules/TechStack/TechStack";
import type { CvLink } from "@/lib/cv";
import type { SocialLink } from "@/types/common";
import type { Sector } from "@/types/experience";
import type { Dictionary } from "@/types/i18n";
import type { Project } from "@/types/project";
import type { CaseSectionId, CaseSectionMeta } from "./case-sections";
import "./ProjectCaseStudy.css";

interface ProjectCaseStudyProps {
  project: Project;
  sector: Sector;
  sections: CaseSectionMeta[];
  /** Cabecera de la pagina (ruta, idioma, volver). */
  header: ReactNode;
  prev: ProjectNavLink;
  next: ProjectNavLink;
  t: Dictionary["caseStudy"];
  /** Titulo visible del indice ("Secciones"). */
  tocLabel: string;
  privateCode: string;
  contactHref: string;
  socialLinks: SocialLink[];
  cv: CvLink;
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M18 8h-1V6A5 5 0 0 0 7 6v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zM9 6a3 3 0 0 1 6 0v2H9V6z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" />
    </svg>
  );
}

/** Contenido de cada seccion; el encabezado lo pone `CaseSection`. */
function SectionBody({ id, project, t }: { id: CaseSectionId; project: Project; t: Dictionary["caseStudy"] }) {
  const { caseStudy } = project;
  switch (id) {
    case "cs-challenge":
      return <p className="case-study__quote">{caseStudy.challenge}</p>;
    case "cs-solution":
      return (
        <>
          <p
            className="case-study__text"
            dangerouslySetInnerHTML={{ __html: project.description }}
          />
          <ol className="case-study__steps">
            {caseStudy.solution.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </>
      );
    case "cs-role":
      return (
        <ul className="case-study__role">
          {caseStudy.responsibilities.map((item) => (
            <li key={item}>
              <CheckIcon />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "cs-architecture":
      return (
        <div className="case-study__arch">
          <ul className="case-study__list">
            {caseStudy.architecture.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <TechStack
            techKeys={project.techKeys}
            scope={`case-${project.slug}`}
            label={t.technologiesUsed}
            variant="tiles"
          />
        </div>
      );
    case "cs-infrastructure":
      return (
        <dl className="case-study__infra">
          {(caseStudy.infrastructure ?? []).map((item) => (
            <div key={item.name} className="case-study__infra-item">
              <dt>{item.name}</dt>
              <dd>{item.practice}</dd>
            </div>
          ))}
        </dl>
      );
    case "cs-results":
      return (
        <div className={`case-study__results${caseStudy.comparison ? "" : " case-study__results--single"}`}>
          {caseStudy.comparison && <ResultsComparison comparison={caseStudy.comparison} />}
          <ol className="case-study__outcomes">
            {caseStudy.results.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      );
  }
}

export function ProjectCaseStudy({
  project,
  sector,
  sections,
  header,
  prev,
  next,
  t,
  tocLabel,
  privateCode,
  contactHref,
  socialLinks,
  cv,
}: ProjectCaseStudyProps) {
  const { figure } = project.caseStudy;
  const withFigure = hasCaseFigure(sector.key, figure);
  const rootClass = [
    "case-study",
    `case-study--${sector.key}`,
    figure ? `case-study--${figure.variant}` : "",
  ].filter(Boolean).join(" ");

  return (
    <div
      className={rootClass}
      style={{ "--sc": `var(--sector-${sector.key})` } as CSSProperties}
    >
      <article aria-labelledby="case-study-title">
        <div className="case-study__top">
          <div className="u-container">
            {header}
            <header className="case-study__hero">
              <div className={`case-study__intro${withFigure ? "" : " case-study__intro--wide"}`}>
                <div className="case-study__text-col">
                  <p className="case-study__eyebrow">
                    <span>
                      <span className="case-study__sector">{sector.name}</span>
                      {" · "}
                      {project.category} · {project.year}
                    </span>
                  </p>
                  <h1 id="case-study-title" className="case-study__title">
                    {project.title}
                    <span className="case-study__title-dot" aria-hidden="true">
                      .
                    </span>
                    <span className="case-study__subtitle"> — {project.subtitle}</span>
                  </h1>
                  <p className="case-study__lead">{project.summary}</p>
                  <div className="case-study__meta">
                    <div className="case-study__who">
                      <strong>{project.company}</strong>
                      <span className="case-study__role-pill">{project.role}</span>
                    </div>
                    <div className="case-study__state">
                      <StatusPill status={project.status} />
                      {project.private && (
                        <span className="case-study__private">
                          <LockIcon />
                          {privateCode}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <CaseFigure sectorKey={sector.key} figure={figure} />
              </div>
              <ProjectMetrics metrics={project.metrics} variant="display" />
            </header>
          </div>
        </div>

        <div className="case-study__body u-container">
          <aside className="case-study__rail">
            <CaseToc label={tocLabel} sections={sections.map((s) => ({ id: s.id, label: s.navLabel }))} />
          </aside>
          <div className="case-study__sections">
            {sections.map((section, i) => (
              <section
                key={section.id}
                id={section.id}
                className="case-study__section"
                aria-labelledby={`${section.id}-title`}
              >
                <div className="case-study__section-head">
                  <span className="case-study__section-num" aria-hidden="true">
                    _{String(i + 1).padStart(2, "0")}.
                  </span>
                  <SectionTitle id={`${section.id}-title`} title={section.title} size="sm" />
                </div>
                <SectionBody id={section.id} project={project} t={t} />
              </section>
            ))}
          </div>
        </div>
      </article>

      <div className="case-study__closing u-container">
        <CaseCta
          title={t.ctaTitle}
          text={t.ctaText}
          contactLabel={t.ctaContact}
          contactHref={contactHref}
          socialLinks={socialLinks}
          cv={cv}
        />
        <ProjectNav
          prev={prev}
          next={next}
          labels={{ nav: t.otherProjects, previous: t.previous, next: t.next }}
        />
      </div>
    </div>
  );
}
