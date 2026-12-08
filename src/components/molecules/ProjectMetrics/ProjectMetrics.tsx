import type { CSSProperties } from "react";
import { toThemeColor } from "@/lib/theme-colors";
import type { ProjectMetric } from "@/types/project";
import "./ProjectMetrics.css";

interface ProjectMetricsProps {
  metrics: ProjectMetric[];
  /**
   * `rail`: columna del detalle de proyecto (home).
   * `display`: cifras tipograficas del caso de estudio, con conteo ascendente.
   */
  variant: "rail" | "display";
}

/** "60+" → 60 y "+"; los valores no numericos ("3D", "~40%") no se animan. */
const COUNTABLE = /^(\d+)(\+?)$/;

function Value({ value, animate }: { value: string; animate: boolean }) {
  const match = animate ? COUNTABLE.exec(value) : null;
  if (!match) return <>{value}</>;

  // El valor real queda como texto (HTML pre-renderizado, lectores, sin JS);
  // el conteo es solo CSS (`@property` + `counter()`), sin JS al cliente.
  return (
    <>
      <span className="u-sr-only">{value}</span>
      <span aria-hidden="true">
        <span className="project-metrics__count" style={{ "--to": match[1] } as CSSProperties} />
        {match[2] && <span className="project-metrics__suffix">{match[2]}</span>}
      </span>
    </>
  );
}

/** Lista de descripcion: cada cifra queda asociada a su etiqueta. */
export function ProjectMetrics({ metrics, variant }: ProjectMetricsProps) {
  return (
    <dl className={`project-metrics project-metrics--${variant}`}>
      {metrics.map((m) => (
        <div
          key={m.label}
          className="project-metrics__item"
          style={{ "--mc": toThemeColor(m.color) } as CSSProperties}
        >
          {/* `dt` va primero por el modelo de contenido de <dl>; el CSS
              invierte el orden visual para mostrar la cifra arriba. */}
          <dt className="project-metrics__label">{m.label}</dt>
          <dd className="project-metrics__value">
            <Value value={m.value} animate={variant === "display"} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
