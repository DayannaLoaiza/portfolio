import type { ReactNode } from "react";
import type { Project } from "@/types/project";
import { Button } from "@/components/atoms/Button/Button";
import { StatusPill } from "@/components/atoms/StatusPill/StatusPill";
import { ProjectMetrics } from "@/components/molecules/ProjectMetrics/ProjectMetrics";
import { TechStack } from "@/components/molecules/TechStack/TechStack";
import {
  ProjectNav,
  type ProjectNavLink,
} from "@/components/molecules/ProjectNav/ProjectNav";
import { formatMessage } from "@/i18n/localize";
import type { CvLink } from "@/lib/cv";
import type { Dictionary } from "@/types/i18n";
import "./ProjectCaseStudy.css";

interface ProjectCaseStudyProps {
  project: Project;
  prev: ProjectNavLink;
  next: ProjectNavLink;
  t: Dictionary["caseStudy"];
  privateCode: string;
  contactHref: string;
  cv: CvLink;
}

interface CaseSectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

function CaseSection({ id, title, children }: CaseSectionProps) {
  return (
    <section className="case-study__section" aria-labelledby={id}>
      <h2 id={id} className="case-study__heading">
        {title}
      </h2>
      {children}
    </section>
  );
}

function CaseList({ items }: { items: string[] }) {
  return (
    <ul className="case-study__list">
      {items.map((item) => (
        <li key={item} className="case-study__list-item">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ProjectCaseStudy({
  project,
  prev,
  next,
  t,
  privateCode,
  contactHref,
  cv,
}: ProjectCaseStudyProps) {
  const { caseStudy } = project;

  return (
    <article className="case-study" aria-labelledby="case-study-title">
      <header className="case-study__header">
        <p className="case-study__eyebrow">
          {project.category} · {project.year}
        </p>
        <h1 id="case-study-title" className="case-study__title">
          {project.title}
          <span className="case-study__subtitle"> — {project.subtitle}</span>
        </h1>
        <p className="case-study__lead">{project.summary}</p>

        <div className="case-study__meta">
          <span className="case-study__company">{project.company}</span>
          <span className="case-study__role">{project.role}</span>
          <StatusPill status={project.status} />
          {project.private && (
            <span className="case-study__private">{privateCode}</span>
          )}
        </div>

        <ProjectMetrics metrics={project.metrics} size="large" />
      </header>

      <div className="case-study__body">
        <CaseSection id="cs-challenge" title={t.challenge}>
          <p className="case-study__text">{caseStudy.challenge}</p>
        </CaseSection>

        <CaseSection id="cs-solution" title={t.solution}>
          <p
            className="case-study__text"
            dangerouslySetInnerHTML={{ __html: project.description }}
          />
          <CaseList items={caseStudy.solution} />
        </CaseSection>

        <CaseSection id="cs-role" title={formatMessage(t.role, { role: project.role, company: project.company })}>
          <CaseList items={caseStudy.responsibilities} />
        </CaseSection>

        <CaseSection id="cs-architecture" title={t.architecture}>
          <CaseList items={caseStudy.architecture} />
          <TechStack
            techKeys={project.techKeys}
            scope={`case-${project.slug}`}
            label={t.technologiesUsed}
            showLabel={false}
          />
        </CaseSection>

        {caseStudy.infrastructure && caseStudy.infrastructure.length > 0 && (
          <CaseSection id="cs-infrastructure" title={t.infrastructure}>
            <dl className="case-study__infra">
              {caseStudy.infrastructure.map((item) => (
                <div key={item.name} className="case-study__infra-item">
                  <dt className="case-study__infra-name">{item.name}</dt>
                  <dd className="case-study__infra-practice">{item.practice}</dd>
                </div>
              ))}
            </dl>
          </CaseSection>
        )}

        <CaseSection id="cs-results" title={t.results}>
          <CaseList items={caseStudy.results} />
        </CaseSection>
      </div>

      <aside className="case-study__cta" aria-labelledby="cs-cta">
        <h2 id="cs-cta" className="case-study__cta-title">
          {t.ctaTitle}
        </h2>
        <p className="case-study__cta-text">{t.ctaText}</p>
        <div className="case-study__cta-actions">
          <Button href={contactHref}>{t.ctaContact}</Button>
          <Button variant="ghost" href={cv.href} hrefLang={cv.hrefLang} download>
            {cv.label}
          </Button>
        </div>
      </aside>

      <ProjectNav
        prev={prev}
        next={next}
        labels={{ nav: t.otherProjects, previous: t.previous, next: t.next }}
      />
    </article>
  );
}
