import type { CSSProperties } from "react";
import { SectionTitle } from "@/components/atoms/SectionTitle/SectionTitle";
import { ConstellationStrip } from "@/components/molecules/ConstellationStrip/ConstellationStrip";
import { LogoChip } from "@/components/molecules/LogoChip/LogoChip";
import { TechMarquee, type MarqueeItem } from "@/components/molecules/TechMarquee/TechMarquee";
import { formatMessage } from "@/i18n/localize";
import { getTechIcon } from "@/lib/tech-icons";
import { toThemeRgb } from "@/lib/theme-colors";
import type { Dictionary } from "@/types/i18n";
import type { SkillCategory } from "@/types/skill";
import "./SkillsSection.css";

interface SkillsSectionProps {
  t: Dictionary["skills"];
  categories: SkillCategory[];
  marqueeItems: string[];
}

/** Desplazamiento vertical de los chips dentro de la zona y alto del icono. */
const CHIPS_TOP = 56;
const CHIP_SIZE = 46;

/** Lineas que unen los chips de una zona (constelacion), en % de ancho y px de alto. */
function ConstellationLines({ category }: { category: SkillCategory }) {
  const height = Math.max(...category.skills.map((s) => s.y)) + CHIP_SIZE;
  const points = category.skills.map((s) => `${s.x},${s.y + CHIP_SIZE / 2}`).join(" ");
  return (
    <svg
      className="constellation-zone__lines"
      style={{ top: CHIPS_TOP, height }}
      viewBox={`0 0 100 ${height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polyline points={points} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function SkillsSection({ t, categories, marqueeItems }: SkillsSectionProps) {
  // Color de zona de cada tecnologia para los puntos de la cinta.
  const zoneOf = new Map(
    categories.flatMap((c) => c.skills.map((s) => [s.name, toThemeRgb(c.color)] as const)),
  );
  const items: MarqueeItem[] = marqueeItems.map((name) => ({ name, zoneColor: zoneOf.get(name) }));

  return (
    <section id="skills" className="skills-section" aria-labelledby="skills-title">
      <div className="u-container">
        <SectionTitle id="skills-title" title={t.title} />

        <ConstellationStrip>
          {categories.map((category, zi) => {
            const zoneColor = toThemeRgb(category.color);
            const labelId = `skills-zone-${zi + 1}`;
            return (
              <div
                key={category.name}
                className="constellation-zone"
                role="group"
                aria-labelledby={labelId}
                style={{ "--zc": zoneColor } as CSSProperties}
              >
                <div className="constellation-zone__glow" aria-hidden="true" />
                <ConstellationLines category={category} />

                <ul className="constellation-zone__list">
                  {category.skills.map((skill, i) => {
                    const icon = getTechIcon(skill.name, "skills");
                    if (!icon) return null;
                    return (
                      <LogoChip
                        key={skill.name}
                        name={skill.name}
                        icon={icon}
                        x={skill.x}
                        y={skill.y + CHIPS_TOP}
                        index={i}
                        iconColor={skill.iconColor}
                      />
                    );
                  })}
                </ul>

                <div className="constellation-zone__label">
                  <div className="constellation-zone__divider" aria-hidden="true" />
                  <span id={labelId} className="constellation-zone__cat">
                    {category.name}
                  </span>
                  <span className="constellation-zone__count">
                    {formatMessage(t.technologiesCount, { count: category.skills.length })}
                  </span>
                </div>
              </div>
            );
          })}
        </ConstellationStrip>
      </div>

      <TechMarquee items={items} />
    </section>
  );
}
