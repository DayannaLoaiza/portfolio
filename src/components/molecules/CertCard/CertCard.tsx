import type { CSSProperties, ReactNode } from "react";
import { CertCorners } from "@/components/atoms/CertCorners/CertCorners";
import { toThemeRgb } from "@/lib/theme-colors";
import type { Certification } from "@/types/common";
import "./CertCard.css";

const certIcons: Record<string, ReactNode> = {
  scrum: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" />
    </svg>
  ),
  pmi: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  ),
  platzi: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zm-1 14.5v-9l7 4.5-7 4.5z" />
    </svg>
  ),
};

interface CertCardProps {
  cert: Certification;
}

/** Credencial: sello con anillo que gira, nombre, emisor y estampa. */
export function CertCard({ cert }: CertCardProps) {
  return (
    <article className="cert-card" style={{ "--lc": toThemeRgb(cert.color) } as CSSProperties}>
      <CertCorners />
      <div className="cert-card__seal" aria-hidden="true">
        <svg className="cert-card__ring" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="30" />
        </svg>
        <span className="cert-card__core">{certIcons[cert.iconKey]}</span>
      </div>
      <div className="cert-card__info">
        <h3 className="cert-card__name">{cert.name}</h3>
        <p className="cert-card__meta">
          {cert.issuer} · {cert.year}
        </p>
      </div>
      <span className="cert-card__stamp">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" />
        </svg>
        {cert.badge}
      </span>
    </article>
  );
}
