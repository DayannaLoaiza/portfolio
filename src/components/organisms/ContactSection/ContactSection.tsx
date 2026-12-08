import { RichText } from "@/components/atoms/RichText/RichText";
import { SectionTitle } from "@/components/atoms/SectionTitle/SectionTitle";
import { SocialGlyph, externalLinkProps } from "@/components/atoms/SocialIcon/SocialIcon";
import type { CvLink } from "@/lib/cv";
import type { SocialLink } from "@/types/common";
import type { Dictionary } from "@/types/i18n";
import "./ContactSection.css";

interface ContactSectionProps {
  t: Dictionary["contact"];
  cv: CvLink;
  socialLinks: SocialLink[];
}

export function ContactSection({ t, cv, socialLinks }: ContactSectionProps) {
  return (
    <section id="contact" className="contact-section u-container" aria-labelledby="contact-title">
      <SectionTitle id="contact-title" title={t.title} />
      <div className="contact-section__card">
        <p className="contact-section__headline">
          <RichText segments={t.headline} />
        </p>
        <p className="contact-section__sub">{t.text}</p>
        <div className="contact-section__social">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              className="contact-section__link"
              href={link.url}
              {...externalLinkProps(link.icon)}
            >
              <span className="contact-section__icon">
                <SocialGlyph type={link.icon} />
              </span>
              {link.name}
            </a>
          ))}
          <a
            className="contact-section__link contact-section__link--accent"
            href={cv.href}
            hrefLang={cv.hrefLang}
            {...externalLinkProps("cv")}
          >
            <span className="contact-section__icon">
              <SocialGlyph type="cv" />
            </span>
            {cv.label}
          </a>
        </div>
      </div>
    </section>
  );
}
