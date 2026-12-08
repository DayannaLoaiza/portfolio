"use client";

import { useState, useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { TerminalLine } from "@/types/common";

interface UseTypewriterOptions {
  lines: TerminalLine[];
  typingSpeed?: number;
  lineDelay?: number;
  startDelay?: number;
}

interface TypewriterState {
  visibleLines: {
    text: string;
    type: "cmd" | "out";
    highlight?: string;
    complete: boolean;
  }[];
  isComplete: boolean;
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeReducedMotion(callback: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

export function useTypewriter({
  lines,
  typingSpeed = 130,
  lineDelay = 550,
  startDelay = 900,
}: UseTypewriterOptions): TypewriterState {
  /*
   * Durante la hidratacion vale `false` (snapshot del servidor) y despues el
   * valor real del navegador. Por eso las lineas completas se derivan en cada
   * render en vez de fijarse en el estado inicial: si se inicializara el
   * estado con este valor, quedaria vacio para siempre con movimiento reducido.
   */
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false
  );

  const allLines = useMemo<TypewriterState["visibleLines"]>(
    () =>
      lines.map((line) => ({
        text: line.text,
        type: line.type,
        highlight: line.highlight,
        complete: true,
      })),
    [lines]
  );

  const [visibleLines, setVisibleLines] = useState<
    TypewriterState["visibleLines"]
  >([]);
  const [isComplete, setIsComplete] = useState(false);
  const abortRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    abortRef.current = false;

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = setTimeout(resolve, ms);
        if (abortRef.current) clearTimeout(id);
      });

    const linesBuffer: TypewriterState["visibleLines"] = [];
    let rafId = 0;

    const flushToState = () => {
      rafId = requestAnimationFrame(() => {
        setVisibleLines([...linesBuffer]);
      });
    };

    (async () => {
      await sleep(startDelay);
      if (abortRef.current) return;

      for (let i = 0; i < lines.length; i++) {
        if (abortRef.current) return;
        const line = lines[i];

        if (line.type === "cmd") {
          linesBuffer.push({ text: "", type: "cmd", complete: false });
          flushToState();

          for (let c = 0; c < line.text.length; c++) {
            if (abortRef.current) return;
            linesBuffer[linesBuffer.length - 1] = {
              ...linesBuffer[linesBuffer.length - 1],
              text: line.text.slice(0, c + 1),
            };
            flushToState();
            await sleep(typingSpeed + Math.random() * 30);
          }

          linesBuffer[linesBuffer.length - 1] = {
            ...linesBuffer[linesBuffer.length - 1],
            complete: true,
          };
          flushToState();
          await sleep(lineDelay);
        } else {
          linesBuffer.push({
            text: line.text,
            type: "out",
            highlight: line.highlight,
            complete: true,
          });
          flushToState();
          await sleep(120);
        }

        await sleep(i % 2 === 0 ? 100 : 60);
      }

      if (!abortRef.current) setIsComplete(true);
    })();

    return () => {
      abortRef.current = true;
      cancelAnimationFrame(rafId);
    };
  }, [lines, typingSpeed, lineDelay, startDelay, prefersReducedMotion]);

  // Movimiento reducido: todas las lineas de una vez, sin animacion.
  if (prefersReducedMotion) {
    return { visibleLines: allLines, isComplete: true };
  }

  return { visibleLines, isComplete };
}
