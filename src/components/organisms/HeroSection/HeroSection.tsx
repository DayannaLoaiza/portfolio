import type { ReactNode } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { PhotoHex } from "@/components/molecules/PhotoHex/PhotoHex";
import { TerminalBlock } from "@/components/molecules/TerminalBlock/TerminalBlock";
import type { CvLink } from "@/lib/cv";
import type { TerminalLine } from "@/types/common";
import type { Dictionary } from "@/types/i18n";
import "./HeroSection.css";

interface HeroSectionProps {
  t: Dictionary["hero"];
  photo: Dictionary["photo"];
  /** Cabecera con la navegacion y el selector de idioma. */
  header: ReactNode;
  terminalLines: TerminalLine[];
  cv: CvLink;
}

export function HeroSection({ t, photo, header, terminalLines, cv }: HeroSectionProps) {
  return (
    <section id="home" className="hero-section" aria-label={t.label}>
      <div className="hero-section__glow" />
      {header}

      <div className="hero-section__grid">
        <PhotoHex alt={photo.alt} status={photo.status} />

        <div className="hero-section__text">
          <div className="hero-section__badge">
            <span className="hero-section__badge-dot" />
            {t.badge}
          </div>

          <div className="hero-section__name-block">
            {/* El rol vive dentro del h1: es la senal on-page de mas peso y
                antes solo llevaba el nombre. */}
            <h1 className="hero-section__name">
              Linda Dayanna
              <br />
              <span className="hero-section__name-accent">Loaiza.</span>
              <span className="hero-section__role">
                Software Engineer &amp; Full Stack Developer
              </span>
            </h1>
          </div>

          <div className="hero-section__tagline">
            <span className="hero-section__tagline-top">{t.taglineTop}</span>
            <span className="hero-section__tagline-bottom">
              {t.taglineBottom.map((segment, i) =>
                segment.highlight ? (
                  <span key={i} className="hero-section__tagline-highlight">
                    {segment.text}
                  </span>
                ) : (
                  segment.text
                ),
              )}
            </span>
          </div>

          <TerminalBlock lines={terminalLines} />

          <div className="hero-section__cta">
            <Button href="#projects">{t.viewProjects}</Button>
            <Button variant="ghost" href={cv.href} hrefLang={cv.hrefLang} download>
              {cv.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
