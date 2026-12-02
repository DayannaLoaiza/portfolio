import Link from "next/link";
import "./ProjectNav.css";

export interface ProjectNavLink {
  title: string;
  href: string;
}

interface ProjectNavProps {
  prev: ProjectNavLink;
  next: ProjectNavLink;
}

/** Enlaces reales entre casos de estudio: enlazado interno y recorrido continuo. */
export function ProjectNav({ prev, next }: ProjectNavProps) {
  return (
    <nav className="project-nav" aria-label="Otros proyectos">
      <Link href={prev.href} className="project-nav__link" rel="prev">
        <span className="project-nav__dir">← Anterior</span>
        <span className="project-nav__title">{prev.title}</span>
      </Link>
      <Link href={next.href} className="project-nav__link project-nav__link--next" rel="next">
        <span className="project-nav__dir">Siguiente →</span>
        <span className="project-nav__title">{next.title}</span>
      </Link>
    </nav>
  );
}
