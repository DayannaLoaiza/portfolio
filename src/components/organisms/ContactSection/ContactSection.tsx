import { SectionTitle } from "@/components/atoms/SectionTitle/SectionTitle";
import { SocialIcon } from "@/components/atoms/SocialIcon/SocialIcon";
import { socialLinks } from "@/data/social";
import type { CvLink } from "@/lib/cv";
import type { Dictionary } from "@/types/i18n";
import "./ContactSection.css";

interface ContactSectionProps {
  t: Dictionary["contact"];
  cv: CvLink;
}

export function ContactSection({ t, cv }: ContactSectionProps) {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <SectionTitle id="contact-title" title={t.title} />
      <p className="contact-section__headline">{t.headline}</p>
      <p className="contact-section__sub">{t.text}</p>
      <div className="contact-section__social">
        {socialLinks.map((link) => (
          <SocialIcon key={link.name} type={link.icon} href={link.url} title={link.name} />
        ))}
        <SocialIcon type="cv" href={cv.href} title={cv.label} />
      </div>
    </section>
  );
}
