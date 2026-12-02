import { techNames } from "@/lib/tech-names";
import { getTechIcon } from "@/lib/tech-icons";
import "./TechStack.css";

interface TechStackProps {
  techKeys: string[];
  /** Prefijo para los ids de gradientes SVG: evita colisiones entre instancias. */
  scope: string;
  label?: string;
  /** Si la seccion ya tiene un encabezado visible, se omite la etiqueta. */
  showLabel?: boolean;
}

export function TechStack({ techKeys, scope, label = "Stack", showLabel = true }: TechStackProps) {
  return (
    <>
      {showLabel && <span className="tech-stack__label">{label}</span>}
      <ul className="tech-stack__list" aria-label={showLabel ? undefined : label}>
        {techKeys.map((k) => {
          const name = techNames[k] ?? k;
          return (
            <li key={k} className="tech-stack__item">
              {getTechIcon(name, scope)}
              <span>{name}</span>
            </li>
          );
        })}
      </ul>
    </>
  );
}
