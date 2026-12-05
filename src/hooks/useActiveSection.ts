"use client";

import { useEffect, useState } from "react";

/**
 * Indice de la seccion visible en la franja central del viewport. Lo usan la
 * barra lateral y el indice del caso de estudio.
 */
export function useActiveSection(ids: readonly string[]): number {
  const [activeIndex, setActiveIndex] = useState(0);
  // Clave estable: el efecto solo se rehace si cambian los ids.
  const key = ids.join("|");

  useEffect(() => {
    const list = key.split("|");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = list.indexOf(entry.target.id);
            if (index !== -1) setActiveIndex(index);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 },
    );

    list.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [key]);

  return activeIndex;
}
