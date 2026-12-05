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
  /** Muestra junto a la etiqueta cuantas tecnologias hay. */
  showCount?: boolean;
  /**
   * `chips`: pildoras en linea. `grid`: lista en dos columnas (detalle de
   * proyecto). `tiles`: mosaicos con icono grande (caso de estudio).
   */
  variant?: "chips" | "grid" | "tiles";
}

export function TechStack({
  techKeys,
  scope,
  label = "Stack",
  showLabel = true,
  showCount = false,
  variant = "chips",
}: TechStackProps) {
  return (
    <div className={`tech-stack tech-stack--${variant}`}>
      {showLabel && (
        <span className="tech-stack__label">
          {label}
          {showCount && <span className="tech-stack__count">{techKeys.length}</span>}
        </span>
      )}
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
    </div>
  );
}
