import "./SectionTitle.css";

interface SectionTitleProps {
  id?: string;
  title: string;
  /** `sm`: secciones del caso de estudio. */
  size?: "md" | "sm";
}

export function SectionTitle({ id, title, size = "md" }: SectionTitleProps) {
  return (
    <div className={`section-label${size === "sm" ? " section-label--sm" : ""}`}>
      <h2 className="section-label__title" id={id}>
        {title}
        <span className="section-label__dot">.</span>
      </h2>
      <div className="section-label__render" aria-hidden="true">
        return()
      </div>
      <div className="section-label__line" aria-hidden="true" />
    </div>
  );
}
