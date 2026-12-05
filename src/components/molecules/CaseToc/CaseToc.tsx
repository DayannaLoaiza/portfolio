"use client";

import { useActiveSection } from "@/hooks/useActiveSection";
import "./CaseToc.css";

interface CaseTocProps {
  /** Titulo visible del indice ("Secciones"). */
  label: string;
  sections: { id: string; label: string }[];
}

/** Indice del caso de estudio: enlaces a cada seccion con la activa marcada. */
export function CaseToc({ label, sections }: CaseTocProps) {
  const activeIndex = useActiveSection(sections.map((s) => s.id));

  return (
    <nav className="case-toc" aria-labelledby="case-toc-label">
      <p id="case-toc-label" className="case-toc__label">
        {label}
      </p>
      <ol className="case-toc__list">
        {sections.map((section, i) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className={`case-toc__link${i === activeIndex ? " case-toc__link--active" : ""}`}
              aria-current={i === activeIndex ? "true" : undefined}
            >
              <span className="case-toc__num" aria-hidden="true">
                _{String(i + 1).padStart(2, "0")}
              </span>
              {section.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
