"use client";

import { useTypewriter } from "@/hooks/useTypewriter";
import type { TerminalLine } from "@/types/common";
import "./TerminalBlock.css";

function Output({ highlight, text }: Pick<TerminalLine, "highlight" | "text">) {
  return (
    <span className="terminal__output">
      {highlight && <span className="terminal__highlight">{highlight}</span>} {text}
    </span>
  );
}

interface TerminalBlockProps {
  lines: TerminalLine[];
}

/** Resumen en texto plano: va en el HTML pre-renderizado, sin esperar al JS. */
function getSummary(lines: TerminalLine[]): string {
  return lines
    .filter((line) => line.type === "out")
    .map((line) => [line.highlight, line.text].filter(Boolean).join(" "))
    .join(" · ");
}

export function TerminalBlock({ lines }: TerminalBlockProps) {
  const summary = getSummary(lines);
  const { visibleLines, isComplete } = useTypewriter({
    lines,
    typingSpeed: 58,
    lineDelay: 200,
    startDelay: 800,
  });

  return (
    <div className="terminal">
      {/* Los lectores de pantalla y los buscadores reciben el dato completo;
          la animacion de tipeo es solo visual. */}
      <p className="u-sr-only">{summary}</p>
      <div aria-hidden="true">
        <div className="terminal__bar">
          <span className="terminal__dot terminal__dot--red" />
          <span className="terminal__dot terminal__dot--yellow" />
          <span className="terminal__dot terminal__dot--green" />
          <span className="terminal__title">linda@portfolio</span>
        </div>
        <div className="terminal__body">
          <noscript>
            {lines.map((line, i) => (
              <div key={i} className="terminal__line terminal__line--visible">
                {line.type === "cmd" ? (
                  <>
                    <span className="terminal__prompt">{line.prompt} </span>
                    <span className="terminal__cmd">{line.text}</span>
                  </>
                ) : (
                  <Output highlight={line.highlight} text={line.text} />
                )}
              </div>
            ))}
          </noscript>

          {visibleLines.map((line, i) => {
            const isLast = i === visibleLines.length - 1;
            return (
              <div key={i} className="terminal__line terminal__line--visible">
                {line.type === "cmd" ? (
                  <>
                    <span className="terminal__prompt">▸ </span>
                    <span className="terminal__cmd">{line.text}</span>
                  </>
                ) : (
                  <Output highlight={line.highlight} text={line.text} />
                )}
                {isComplete && isLast && <span className="terminal__cursor" />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
