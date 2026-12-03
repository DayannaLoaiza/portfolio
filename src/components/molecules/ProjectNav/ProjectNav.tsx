import Link from "next/link";
import "./ProjectNav.css";

export interface ProjectNavLink {
  title: string;
  href: string;
}

interface ProjectNavProps {
  prev: ProjectNavLink;
  next: ProjectNavLink;
  labels: { nav: string; previous: string; next: string };
}

/** Enlaces reales entre casos de estudio: enlazado interno y recorrido continuo. */
export function ProjectNav({ prev, next, labels }: ProjectNavProps) {
  return (
    <nav className="project-nav" aria-label={labels.nav}>
      <Link href={prev.href} className="project-nav__link" rel="prev">
        <span className="project-nav__dir">{labels.previous}</span>
        <span className="project-nav__title">{prev.title}</span>
      </Link>
      <Link href={next.href} className="project-nav__link project-nav__link--next" rel="next">
        <span className="project-nav__dir">{labels.next}</span>
        <span className="project-nav__title">{next.title}</span>
      </Link>
    </nav>
  );
}
