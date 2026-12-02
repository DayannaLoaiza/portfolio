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
import "./ProjectCaseStudy.css";

interface ProjectCaseStudyProps {
  project: Project;
  prev: ProjectNavLink;
  next: ProjectNavLink;
  contactHref: string;
  cvHref: string;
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
  contactHref,
  cvHref,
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
            <span className="case-study__private">Código privado</span>
          )}
        </div>

        <ProjectMetrics metrics={project.metrics} size="large" />
      </header>

      <div className="case-study__body">
        <CaseSection id="cs-challenge" title="El reto">
          <p className="case-study__text">{caseStudy.challenge}</p>
        </CaseSection>

        <CaseSection id="cs-solution" title="La solución">
          <p
            className="case-study__text"
            dangerouslySetInnerHTML={{ __html: project.description }}
          />
          <CaseList items={caseStudy.solution} />
        </CaseSection>

        <CaseSection id="cs-role" title={`Mi rol: ${project.role} en ${project.company}`}>
          <CaseList items={caseStudy.responsibilities} />
        </CaseSection>

        <CaseSection id="cs-architecture" title="Arquitectura y stack">
          <CaseList items={caseStudy.architecture} />
          <TechStack
            techKeys={project.techKeys}
            scope={`case-${project.slug}`}
            label="Tecnologías utilizadas"
            showLabel={false}
          />
        </CaseSection>

        {caseStudy.infrastructure && caseStudy.infrastructure.length > 0 && (
          <CaseSection id="cs-infrastructure" title="Infraestructura cloud y buenas prácticas">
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

        <CaseSection id="cs-results" title="Resultados">
          <CaseList items={caseStudy.results} />
        </CaseSection>
      </div>

      <aside className="case-study__cta" aria-labelledby="cs-cta">
        <h2 id="cs-cta" className="case-study__cta-title">
          ¿Buscas a alguien que lleve un producto de la idea a producción?
        </h2>
        <p className="case-study__cta-text">
          Puedo sumarme a tu equipo como Software Engineer, Full Stack Developer
          o Tech Lead, o acompañar tu proyecto desde la arquitectura hasta el
          despliegue. Conversemos.
        </p>
        <div className="case-study__cta-actions">
          <Button href={contactHref}>Escríbeme</Button>
          <Button variant="ghost" href={cvHref} download>
            Descargar CV
          </Button>
        </div>
      </aside>

      <ProjectNav prev={prev} next={next} />
    </article>
  );
}
