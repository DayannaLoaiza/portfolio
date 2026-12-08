import type { CSSProperties } from "react";
import {
  BRANCH_HEIGHT,
  CURVE_HEIGHT,
  type Lane,
  type LaneSegment,
} from "@/lib/experience-lanes";
import "./ExperienceLaneGraph.css";

interface ExperienceLaneGraphProps {
  lanes: Lane[];
  /** Carril propio de la fila (lleva el nodo). */
  lane: number;
  segments: LaneSegment[];
  width: number;
  /** Prefijo unico para los ids de los degradados SVG. */
  idPrefix: string;
}

const sectorColor = (lane: Lane) => `rgb(var(--sector-${lane.sectorKey}))`;
const sectorRgb = (lane: Lane) => `var(--sector-${lane.sectorKey})`;

/** Tramo del grafico de una fila de experiencia. Decorativo: `aria-hidden`. */
export function ExperienceLaneGraph({ lanes, lane, segments, width, idPrefix }: ExperienceLaneGraphProps) {
  return (
    <div className="lane-graph" aria-hidden="true">
      {segments.map((s, i) => {
        const key = `${s.kind}-${i}`;
        if (s.kind === "now") {
          return (
            <span
              key={key}
              className="lane-graph__now"
              style={{ left: lanes[s.lane].x, "--mc": sectorRgb(lanes[s.lane]) } as CSSProperties}
            />
          );
        }
        if (s.kind === "line") {
          return (
            <span
              key={key}
              className={`lane-graph__line${s.fade ? " lane-graph__line--fade" : ""}`}
              style={{
                left: lanes[s.lane].x,
                top: s.top,
                bottom: s.bottom,
                height: s.height,
                "--lc": sectorRgb(lanes[s.lane]),
              } as CSSProperties}
            />
          );
        }
        const from = lanes[s.from];
        const to = lanes[s.to];
        if (s.edge === "bottom") {
          return (
            <svg key={key} className="lane-graph__curve" style={{ bottom: 0 }} width={width} height={BRANCH_HEIGHT}>
              <path
                d={`M${from.x} 0 C${from.x} 14 ${to.x} 12 ${to.x} ${BRANCH_HEIGHT}`}
                style={{ stroke: sectorColor(from) }}
              />
            </svg>
          );
        }
        const gradientId = `${idPrefix}-${i}`;
        return (
          <svg key={key} className="lane-graph__curve" style={{ top: 0 }} width={width} height={CURVE_HEIGHT}>
            <defs>
              <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={CURVE_HEIGHT}>
                <stop offset="0" style={{ stopColor: sectorColor(from) }} />
                <stop offset="1" style={{ stopColor: sectorColor(to) }} />
              </linearGradient>
            </defs>
            <path
              d={`M${from.x} 0 C${from.x} 20 ${to.x} 14 ${to.x} ${CURVE_HEIGHT}`}
              style={{ stroke: `url(#${gradientId})` }}
            />
          </svg>
        );
      })}
      <span className="lane-graph__node" style={{ left: lanes[lane].x }} />
    </div>
  );
}
