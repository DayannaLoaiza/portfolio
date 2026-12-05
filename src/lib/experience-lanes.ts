import type { Experience, SectorKey } from "@/types/experience";

/*
 * Geometria del grafico de experiencia por carriles (diseño L, opcion D):
 * un carril vertical por empleo, en el orden de los datos, y las filas de la
 * mas reciente a la mas antigua. Cada empleo "fluye" desde el carril de la
 * fila anterior; un empleo que transcurre dentro de otro vigente se dibuja
 * como rama de ese carril (sale de el y vuelve a el).
 * Funcion pura: no depende de React ni del DOM.
 */

/** Primer carril y separacion entre carriles, en px. */
export const LANE_START = 20;
export const LANE_GAP = 28;
/** Alto de las curvas de union y posicion del nodo de cada fila, en px. */
export const CURVE_HEIGHT = 34;
export const BRANCH_HEIGHT = 26;

export interface Lane {
  x: number;
  sectorKey: SectorKey;
  sector: string;
}

export type LaneSegment =
  /** Tramo vertical del carril. `bottom` u `height` (con desvanecido al final). */
  | { kind: "line"; lane: number; top: number; bottom?: number; height?: number; fade?: boolean }
  /** Curva de un carril a otro, arriba (desde la fila anterior) o abajo (vuelta de una rama). */
  | { kind: "curve"; from: number; to: number; edge: "top" | "bottom" }
  /** Punto "ahora" del empleo vigente. */
  | { kind: "now"; lane: number };

export interface LaneRow {
  experience: Experience;
  lane: number;
  segments: LaneSegment[];
}

export interface ExperienceLanes {
  lanes: Lane[];
  rows: LaneRow[];
  /** Ancho de la columna del grafico. */
  width: number;
}

const endOf = (e: Experience) => (e.current ? "9999-12" : (e.endDate ?? e.startDate));

/** Empleo vigente o mas largo dentro del cual transcurre `e` (rama), si existe. */
function findParent(e: Experience, all: Experience[]): Experience | undefined {
  return all.find(
    (o) => o !== e && o.startDate < e.startDate && endOf(o) >= endOf(e) && (o.current ?? false),
  );
}

export function buildExperienceLanes(experiences: Experience[]): ExperienceLanes {
  const lanes: Lane[] = experiences.map((e, i) => ({
    x: LANE_START + i * LANE_GAP,
    sectorKey: e.sectorKey,
    sector: e.sector,
  }));
  const laneOf = (e: Experience) => experiences.indexOf(e);
  const order = [...experiences].sort((a, b) => b.startDate.localeCompare(a.startDate));

  const rows: LaneRow[] = order.map((e, k) => {
    const lane = laneOf(e);
    const parent = findParent(e, experiences);
    const last = k === order.length - 1;
    const segments: LaneSegment[] = [];

    if (parent) {
      // Rama: el carril padre baja desde "ahora" y la rama vuelve a el abajo.
      const p = laneOf(parent);
      segments.push({ kind: "now", lane: p });
      segments.push({ kind: "line", lane: p, top: 8, bottom: 0 });
      segments.push({ kind: "line", lane, top: 42, bottom: BRANCH_HEIGHT });
      segments.push({ kind: "curve", from: lane, to: p, edge: "bottom" });
    } else {
      const prev = order[k - 1];
      const prevIsMyBranch = prev && findParent(prev, experiences) === e;
      if (!prev || prevIsMyBranch) {
        // Primera fila o fila padre de una rama: el carril ya viene dibujado.
        if (!prev && e.current) segments.push({ kind: "now", lane });
        segments.push({ kind: "line", lane, top: prev ? 0 : 8, bottom: 0 });
      } else {
        segments.push({ kind: "curve", from: laneOf(prev), to: lane, edge: "top" });
        segments.push(
          last
            ? { kind: "line", lane, top: CURVE_HEIGHT, height: 40, fade: true }
            : { kind: "line", lane, top: CURVE_HEIGHT, bottom: 0 },
        );
      }
    }

    return { experience: e, lane, segments };
  });

  const width = LANE_START + (experiences.length - 1) * LANE_GAP + LANE_START - 2;
  return { lanes, rows, width: Math.max(width, 150) };
}
