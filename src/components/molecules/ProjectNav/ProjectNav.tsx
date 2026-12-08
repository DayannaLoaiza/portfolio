import Link from "next/link";
import "./ProjectNav.css";

export interface ProjectNavLink {
  title: string;
  href: string;
  category: string;
  year: string;
  summary: string;
}

interface ProjectNavProps {
  prev: ProjectNavLink;
  next: ProjectNavLink;
  labels: { nav: string; previous: string; next: string };
}

/**
 * Enlaces reales entre casos de estudio: el anterior en una tarjeta pequeña y
 * el siguiente destacado (recorrido continuo y enlazado interno).
 */
export function ProjectNav({ prev, next, labels }: ProjectNavProps) {
  return (
    <nav className="project-nav" aria-label={labels.nav}>
      <Link href={prev.href} className="project-nav__prev" rel="prev">
        <span className="project-nav__dir">{labels.previous}</span>
        <span>
          <span className="project-nav__prev-title">{prev.title}</span>
          <span className="project-nav__meta">
            {prev.category} · {prev.year}
          </span>
        </span>
      </Link>
      <Link href={next.href} className="project-nav__next u-sweep-host" rel="next">
        <span className="project-nav__top">
          {labels.next}
          <span className="project-nav__meta">
            {next.category} · {next.year}
          </span>
        </span>
        <span className="project-nav__next-title">
          <span className="u-sweep-text">{next.title}</span>
        </span>
        <span className="project-nav__summary">{next.summary}</span>
        <span className="project-nav__arrow" aria-hidden="true">
          →
        </span>
      </Link>
    </nav>
  );
}
