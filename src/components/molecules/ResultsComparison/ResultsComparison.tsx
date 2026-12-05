import type { CSSProperties } from "react";
import type { ProjectComparison } from "@/types/project";
import "./ResultsComparison.css";

interface ResultsComparisonProps {
  comparison: ProjectComparison;
}

/**
 * Barras antes/despues. Decorativa (`aria-hidden`): las mismas cifras estan
 * escritas en la lista de resultados.
 */
export function ResultsComparison({ comparison }: ResultsComparisonProps) {
  const { label, unit, before, after } = comparison;
  const ratio = Math.min(after / before, 1) * 100;

  return (
    <figure className="results-comparison" aria-hidden="true">
      <div className="results-comparison__cap">{label}</div>
      <div className="results-comparison__row">
        <span className="results-comparison__value">
          {before} {unit}
        </span>
        <span className="results-comparison__track">
          <span className="results-comparison__bar results-comparison__bar--before" />
        </span>
      </div>
      <div className="results-comparison__row">
        <span className="results-comparison__value results-comparison__value--after">
          {after} {unit}
        </span>
        <span className="results-comparison__track">
          <span
            className="results-comparison__bar results-comparison__bar--after"
            style={{ width: `${ratio.toFixed(2)}%` } as CSSProperties}
          />
        </span>
      </div>
    </figure>
  );
}
