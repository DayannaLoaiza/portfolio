import { SectionTitle } from "@/components/atoms/SectionTitle/SectionTitle";
import { ConstellationStrip } from "@/components/molecules/ConstellationStrip/ConstellationStrip";
import { LogoChip } from "@/components/molecules/LogoChip/LogoChip";
import { TechMarquee } from "@/components/molecules/TechMarquee/TechMarquee";
import { skillCategories } from "@/data/skills";
import { formatMessage } from "@/i18n/localize";
import { getTechIcon } from "@/lib/tech-icons";
import type { Dictionary } from "@/types/i18n";
import "./SkillsSection.css";

interface SkillsSectionProps {
  t: Dictionary["skills"];
}

export function SkillsSection({ t }: SkillsSectionProps) {
  return (
    <section id="skills" className="skills-section" aria-labelledby="skills-title">
      <SectionTitle id="skills-title" title={t.title} />

      <ConstellationStrip>
        {skillCategories.map((category) => (
          <div
            key={category.name}
            className="constellation-zone"
            style={{ "--zc": category.color } as React.CSSProperties}
          >
            <div className="constellation-zone__glow" />

            {category.skills.map((skill, i) => {
              const icon = getTechIcon(skill.name, "skills");
              if (!icon) return null;
              return (
                <LogoChip
                  key={skill.name}
                  name={skill.name}
                  icon={icon}
                  x={skill.x}
                  y={skill.y}
                  index={i}
                  zoneColor={category.color}
                  iconColor={skill.iconColor}
                />
              );
            })}

            <div className="constellation-zone__label">
              <div className="constellation-zone__divider" />
              <span className="constellation-zone__cat">{category.name}</span>
              <span className="constellation-zone__count">
                {formatMessage(t.technologiesCount, { count: category.skills.length })}
              </span>
            </div>
          </div>
        ))}
      </ConstellationStrip>

      <TechMarquee />
    </section>
  );
}
