"use client";

import { SocialIcon } from "@/components/atoms/SocialIcon/SocialIcon";
import { useActiveSection } from "@/hooks/useActiveSection";
import type { SocialLink } from "@/types/common";
import "./Sidebar.css";

export interface SidebarSection {
  id: string;
  label: string;
}

interface SidebarProps {
  /** Nombre accesible de la barra completa. */
  label: string;
  /** Nombre accesible de la navegacion por secciones. */
  sectionsLabel: string;
  /** Secciones de la pagina, en orden (home o caso de estudio). */
  sections: SidebarSection[];
  socialLinks: SocialLink[];
}

export function Sidebar({ label, sectionsLabel, sections, socialLinks }: SidebarProps) {
  const activeIndex = useActiveSection(sections.map((s) => s.id));

  return (
    <aside className="sidebar" aria-label={label}>
      <div className="sidebar__dot" aria-hidden="true" />
      <nav className="sidebar__dots" aria-label={sectionsLabel}>
        {sections.map(({ id, label: sectionLabel }, i) => (
          <a
            key={id}
            href={`#${id}`}
            className={`sidebar__sdot${i === activeIndex ? " sidebar__sdot--active" : ""}`}
            aria-label={sectionLabel}
            aria-current={i === activeIndex ? "true" : undefined}
          />
        ))}
      </nav>
      {socialLinks.map((link) => (
        <SocialIcon
          key={link.name}
          type={link.icon}
          href={link.url}
          title={link.name}
          size="sm"
        />
      ))}
      <span className="sidebar__label">Linda Dayanna Loaiza</span>
    </aside>
  );
}
