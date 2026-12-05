import { CertCorners } from "@/components/atoms/CertCorners/CertCorners";
import type { FeaturedCertification } from "@/types/common";
import "./FeaturedCertCard.css";

interface FeaturedCertCardProps {
  cert: FeaturedCertification;
  /** Etiqueta de cada diploma ("Diplomado"). */
  diplomaTag: string;
}

/* Mismos hexagonos que los anillos de PhotoHex (viewBox 190×210). */
const HEX_OUTER = "95,3 183,49 183,161 95,207 7,161 7,49";
const HEX_INNER = "95,13 173,56 173,154 95,197 17,154 17,56";

/** Credencial destacada: sello hexagonal, guilloché y diplomados en grilla. */
export function FeaturedCertCard({ cert, diplomaTag }: FeaturedCertCardProps) {
  return (
    <article className="featured-cert">
      <CertCorners />
      <div className="featured-cert__top">
        <div className="featured-cert__seal" aria-hidden="true">
          <svg className="featured-cert__ring featured-cert__ring--outer" viewBox="0 0 190 210">
            <polygon points={HEX_OUTER} />
          </svg>
          <svg className="featured-cert__ring featured-cert__ring--inner" viewBox="0 0 190 210">
            <polygon points={HEX_INNER} />
          </svg>
          <span className="featured-cert__core">
            <svg viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
            </svg>
            <span className="featured-cert__year">{cert.year}</span>
          </span>
        </div>

        <div className="featured-cert__body">
          <div className="featured-cert__tag">
            <span className="featured-cert__dot" aria-hidden="true" />
            {cert.tag}
          </div>
          <h3 className="featured-cert__name">{cert.name}</h3>
          <p className="featured-cert__issuer">{cert.issuer}</p>
          <ul className="featured-cert__pills">
            {cert.pills.map((pill) => (
              <li key={pill} className="featured-cert__pill">
                {pill}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ul className="featured-cert__diplomas">
        {cert.diplomas.map((diploma) => (
          <li key={diploma.name} className="featured-cert__diploma">
            <span className="featured-cert__hex" aria-hidden="true" />
            <span>
              <span className="featured-cert__diploma-name">{diploma.name}</span>
              <span className="featured-cert__diploma-tag">{diplomaTag}</span>
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}
