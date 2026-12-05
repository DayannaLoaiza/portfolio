import { SectionTitle } from "@/components/atoms/SectionTitle/SectionTitle";
import { FeaturedCertCard } from "@/components/molecules/FeaturedCertCard/FeaturedCertCard";
import { CertCard } from "@/components/molecules/CertCard/CertCard";
import type { Certification, FeaturedCertification } from "@/types/common";
import type { Dictionary } from "@/types/i18n";
import "./CertsSection.css";

interface CertsSectionProps {
  t: Dictionary["certs"];
  featured: FeaturedCertification;
  certs: Certification[];
}

export function CertsSection({ t, featured, certs }: CertsSectionProps) {
  return (
    <section id="certs" className="certs-section u-container" aria-labelledby="certs-title">
      <SectionTitle id="certs-title" title={t.title} />

      <div className="certs-section__layout">
        <div className="certs-section__featured">
          <FeaturedCertCard cert={featured} diplomaTag={t.diplomaTag} />
        </div>

        <div className="certs-section__list">
          {certs.map((cert) => (
            <CertCard key={cert.name} cert={cert} />
          ))}
        </div>
      </div>

      <div className="certs-section__hint">
        <div className="certs-section__hint-line" aria-hidden="true" />
        <span className="certs-section__hint-text">{t.availableOnRequest}</span>
        <div className="certs-section__hint-line" aria-hidden="true" />
      </div>
    </section>
  );
}
