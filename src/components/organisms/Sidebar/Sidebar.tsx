"use client";

import { useEffect, useState } from "react";
import { SocialIcon } from "@/components/atoms/SocialIcon/SocialIcon";
import type { SocialLink } from "@/types/common";
import type { Dictionary } from "@/types/i18n";
import "./Sidebar.css";

/** Ids de las secciones de la home, en orden; la etiqueta sale del diccionario. */
const SECTION_IDS = ["home", "projects", "skills", "experience", "certs", "contact"] as const;

interface SidebarProps {
  t: Dictionary["sidebar"];
  socialLinks: SocialLink[];
}

export function Sidebar({ t, socialLinks }: SidebarProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const sectionElements = SECTION_IDS.map((id) => document.getElementById(id));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = (SECTION_IDS as readonly string[]).indexOf(entry.target.id);
            if (index !== -1) setActiveIndex(index);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    sectionElements.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <aside className="sidebar" aria-label={t.label}>
      <div className="sidebar__dot" />
      <nav className="sidebar__dots" aria-label={t.sections}>
        {SECTION_IDS.map((id, i) => (
          <a
            key={id}
            href={`#${id}`}
            className={`sidebar__sdot${i === activeIndex ? " sidebar__sdot--active" : ""}`}
            aria-label={t.items[id]}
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
