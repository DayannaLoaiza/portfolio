import { techNames } from "@/lib/tech-names";
import "./ProjectRow.css";

interface ProjectRowProps {
  index: number;
  title: string;
  techKeys: string[];
  year: string;
  isActive: boolean;
  isOpen: boolean;
  /** Id del drawer que esta fila expande. */
  controlsId: string;
  /** Pista visible para abrir el detalle ("ver detalle ↗"). */
  hint: string;
  onClick: () => void;
}

export function ProjectRow({
  index,
  title,
  techKeys,
  year,
  isActive,
  isOpen,
  controlsId,
  hint,
  onClick,
}: ProjectRowProps) {
  const cls = [
    "project-row",
    "u-sweep-host",
    isActive ? "project-row--active" : "",
  ].filter(Boolean).join(" ");

  const techText = techKeys.map((k) => techNames[k] ?? k).join(" · ");
  const idx = `_0${index + 1}.`;

  return (
    // <button> y no <div onClick>: se activa con teclado (Enter/Espacio) y
    // anuncia su estado con `aria-expanded`. Por el modelo de contenido de
    // <button> todo el interior son <span>.
    // `order` solo surte efecto en movil, donde .projects-section__list es
    // `display: contents` y la fila pasa a ser hijo flex de __body (acordeon).
    <button
      type="button"
      className={cls}
      onClick={onClick}
      aria-expanded={isActive}
      aria-controls={controlsId}
      style={{ order: index * 2 }}
    >
      <span className={`project-row__inner${isOpen ? " project-row__inner--compact" : ""}`}>
        <span
          className={`project-row__idx ${isOpen ? "project-row__idx--compact" : ""}`}
          aria-hidden="true"
        >
          {idx}
        </span>
        <span className="project-row__body">
          <span className="project-row__title-wrap">
            <span className={`project-row__title u-sweep-text${isOpen ? " project-row__title--compact" : ""}`}>
              {title}
            </span>
          </span>
          <span className={`project-row__sub ${isOpen ? "project-row__sub--compact" : ""}`}>
            <span className="project-row__tech-text">{techText}</span>
            <span className="project-row__year">{year}</span>
            {!isOpen && (
              <span className="project-row__hint" aria-hidden="true">
                {hint}
              </span>
            )}
          </span>
        </span>
      </span>
    </button>
  );
}
