import type { RichSegment } from "@/types/i18n";
import "./RichText.css";

interface RichTextProps {
  segments: RichSegment[];
  /** Clase del resaltado; por defecto el acento. */
  highlightClassName?: string;
}

/** Texto del diccionario con partes resaltadas (sin HTML en los datos). */
export function RichText({ segments, highlightClassName = "rich-text__hl" }: RichTextProps) {
  return (
    <>
      {segments.map((segment, i) =>
        segment.highlight ? (
          <span key={i} className={highlightClassName}>
            {segment.text}
          </span>
        ) : (
          segment.text
        ),
      )}
    </>
  );
}
