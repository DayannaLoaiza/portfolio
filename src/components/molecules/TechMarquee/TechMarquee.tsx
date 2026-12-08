import type { CSSProperties } from "react";
import "./TechMarquee.css";

export interface MarqueeItem {
  name: string;
  /** `r,g,b` de la zona de skills; sin zona usa el acento. */
  zoneColor?: string;
}

interface TechMarqueeProps {
  items: MarqueeItem[];
}

/** Cinta decorativa (aria-hidden): las tecnologias ya estan en la constelacion. */
export function TechMarquee({ items }: TechMarqueeProps) {
  const doubled = [...items, ...items];

  return (
    <div className="tech-marquee" aria-hidden="true">
      <ul className="tech-marquee__track">
        {doubled.map((item, i) => (
          <li
            key={`${item.name}-${i}`}
            className={`tech-marquee__item${i >= items.length ? " tech-marquee__item--dup" : ""}`}
            style={item.zoneColor ? ({ "--zc": item.zoneColor } as CSSProperties) : undefined}
          >
            <span className="tech-marquee__dot" />
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
