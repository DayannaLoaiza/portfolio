import type { ProjectMetric } from "@/types/project";
import "./ProjectMetrics.css";

interface ProjectMetricsProps {
  metrics: ProjectMetric[];
  size?: "default" | "large";
}

/** Lista de descripcion: cada cifra queda asociada a su etiqueta. */
export function ProjectMetrics({ metrics, size = "default" }: ProjectMetricsProps) {
  const className = `project-metrics${size === "large" ? " project-metrics--large" : ""}`;

  return (
    <dl className={className}>
      {metrics.map((m) => (
        <div key={m.label} className="project-metrics__item">
          {/* `dt` va primero por el modelo de contenido de <dl>; el CSS
              invierte el orden visual para mostrar la cifra arriba. */}
          <dt className="project-metrics__label">{m.label}</dt>
          <dd className="project-metrics__value" style={{ color: m.color }}>
            {m.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
