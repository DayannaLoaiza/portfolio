import { RichText } from "@/components/atoms/RichText/RichText";
import { SocialGlyph, externalLinkProps } from "@/components/atoms/SocialIcon/SocialIcon";
import type { CvLink } from "@/lib/cv";
import type { SocialLink } from "@/types/common";
import type { RichSegment } from "@/types/i18n";
import "./CaseCta.css";

interface CaseCtaProps {
  title: RichSegment[];
  text: string;
  contactLabel: string;
  contactHref: string;
  /** Redes secundarias (sin el correo: ya es el boton principal). */
  socialLinks: SocialLink[];
  cv: CvLink;
}

/** Invitacion al final del caso de estudio (cierre, opcion A). */
export function CaseCta({ title, text, contactLabel, contactHref, socialLinks, cv }: CaseCtaProps) {
  return (
    <aside className="case-cta" aria-labelledby="cs-cta">
      <div>
        <h2 id="cs-cta" className="case-cta__title">
          <RichText segments={title} />
        </h2>
        <p className="case-cta__text">{text}</p>
      </div>
      <div className="case-cta__actions">
        <a className="case-cta__button" href={contactHref}>
          {contactLabel}
          <i aria-hidden="true">→</i>
        </a>
        <div className="case-cta__secondary">
          {socialLinks.map((link) => (
            <a key={link.name} href={link.url} {...externalLinkProps(link.icon)}>
              <SocialGlyph type={link.icon} />
              {link.name}
            </a>
          ))}
          <a href={cv.href} hrefLang={cv.hrefLang} download>
            <SocialGlyph type="cv" />
            {cv.label}
          </a>
        </div>
      </div>
    </aside>
  );
}
