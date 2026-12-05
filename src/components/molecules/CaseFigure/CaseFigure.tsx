import type { CSSProperties, ReactElement } from "react";
import type { SectorKey } from "@/types/experience";
import type { ProjectFigure } from "@/types/project";
import "./CaseFigure.css";

/*
 * Figura del hero del caso de estudio (decorativa, `aria-hidden`: el
 * contenido esta en el texto de la pagina).
 * - Un proyecto puede traer su figura propia con rotulos (`caseStudy.figure`),
 *   escritos con las mismas palabras de su texto.
 * - Si no la trae, se usa la figura generica de su sector, sin textos, para no
 *   describir mal a otro proyecto del mismo sector.
 */

type BimLabelsData = Extract<ProjectFigure, { variant: "bim-layers" }>["labels"];
type BudgetLabelsData = Extract<ProjectFigure, { variant: "budget-flow" }>["labels"];
type RouteLabelsData = Extract<ProjectFigure, { variant: "route-perspective" }>["labels"];

/** Altura (y) del borde derecho de cada capa, de arriba abajo. */
const BIM_LAYER_EDGES = [100, 230, 360];

/** Rotulo con linea guia, a la derecha de la figura. */
function Callout({ y, x1, label, note }: { y: number; x1: number; label: string; note?: string }) {
  return (
    <g>
      <path d={`M${x1} ${y} L${x1 + 36} ${y}`} className="case-figure__leader" />
      <text x={x1 + 44} y={note ? y - 2 : y + 5}>
        {label}
      </text>
      {note && (
        <text x={x1 + 44} y={y + 17} className="case-figure__note">
          {note}
        </text>
      )}
    </g>
  );
}

function BimLabels({ labels }: { labels: BimLabelsData }) {
  const last = BIM_LAYER_EDGES.length - 1;
  return (
    <g className="case-figure__labels">
      {labels.layers.slice(0, BIM_LAYER_EDGES.length).map((label, i) => (
        <Callout
          key={label}
          x1={380}
          y={BIM_LAYER_EDGES[i]}
          label={label}
          note={i === last ? labels.layerNote : undefined}
        />
      ))}
      {labels.markers && (
        <g>
          <circle cx="430" cy="440" r="5" className="case-figure__pin-head" />
          <text x="442" y="445" className="case-figure__marker-label">
            {labels.markers}
          </text>
        </g>
      )}
    </g>
  );
}

function BimLayers({ labels }: { labels?: BimLabelsData }) {
  // Modelo explotado: tres capas (modelos, planos, documentos) e incidencias.
  const layer = (y: number, fill: number) => (
    <g className="case-figure__layer" style={{ fillOpacity: fill }}>
      <polygon points={`230,${y} 380,${y + 86} 230,${y + 172} 80,${y + 86}`} />
      <polygon points={`80,${y + 86} 230,${y + 172} 230,${y + 186} 80,${y + 100}`} className="case-figure__side" />
      <polygon points={`230,${y + 172} 380,${y + 86} 380,${y + 100} 230,${y + 186}`} className="case-figure__side case-figure__side--dark" />
    </g>
  );
  const pin = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <circle className="case-figure__pin" cx={x} cy={y} r="9" />
      <path d={`M${x} ${y} L${x} ${y - 20}`} className="case-figure__pin-stem" />
      <circle cx={x} cy={y - 22} r="5" className="case-figure__pin-head" />
    </g>
  );
  return (
    // Con rotulos la figura se ensancha hacia la derecha para darles espacio.
    <svg viewBox={labels ? "60 0 560 480" : "60 0 360 480"} className="case-figure__svg">
      {layer(274, 0.06)}
      <polygon points="230,322 314,360 230,404 146,360" className="case-figure__guide" />
      <path d="M80 244 L80 360 M380 244 L380 360 M230 330 L230 446" className="case-figure__drop" />
      {layer(144, 0.08)}
      <g className="case-figure__guide">
        <polygon points="230,178 320,230 230,282 140,230" />
        <path d="M185 204 L275 256" />
      </g>
      <path d="M80 114 L80 230 M380 114 L380 230 M230 200 L230 316" className="case-figure__drop" />
      {layer(14, 0.1)}
      <g className="case-figure__cube">
        <polygon points="230,49 260,66 230,83 200,66" />
        <path d="M200 66 L200 100 L230 117 L260 100 L260 66 M230 83 L230 117" />
      </g>
      {[pin(292, 112), pin(196, 250), pin(272, 378)]}
      {labels && <BimLabels labels={labels} />}
    </svg>
  );
}

/** Elemento del modelo en isometrico con sus cotas (volumen, area, longitud). */
function MeasuredBox() {
  return (
    <>
      <g className="case-figure__box">
        <polygon points="-70,40 0,80 0,140 -70,100" className="case-figure__side" />
        <polygon points="0,80 70,40 70,100 0,140" className="case-figure__side case-figure__side--dark" />
        <polygon points="0,0 70,40 0,80 -70,40" />
      </g>
      <path d="M-70 70 L0 110 L70 70" className="case-figure__drop" />
      <g className="case-figure__dim">
        <path d="M-80 108 L-10 148 M-80 102 V114 M-10 142 V154" />
        <path d="M10 148 L80 108 M10 142 V154 M80 102 V114" />
        <path d="M-84 40 V100 M-90 40 H-78 M-90 100 H-78" />
      </g>
    </>
  );
}

/** Filas de la tabla de presupuesto: ancho de la barra de actividad. */
const BUDGET_ROWS = [52, 40, 46, 34, 50, 42];
const ROW_TOP = 118;
const ROW_H = 30;
/** Fila que se destaca como APU. */
const APU_ROW = 2;
/** Precios en el panel de Oracle: ancho de la barra de articulo. */
const PRICE_ROWS = [34, 26, 30];

function BudgetFlow({ labels }: { labels: BudgetLabelsData }) {
  // La vista de presupuesto de la aplicacion: paneles acoplables con el modelo
  // Revit, los precios de Oracle y la tabla del presupuesto. Los tres tipos de
  // presupuesto son pestanas que se turnan; una fila resaltada recorre la tabla.
  const apuY = ROW_TOP + APU_ROW * ROW_H;
  return (
    <svg viewBox="0 0 460 380" className="case-figure__svg">
      <rect x=".5" y=".5" width="459" height="379" rx="14" className="case-figure__window" />

      {/* Paneles: modelo, precios y presupuesto */}
      <rect x="10" y="10" width="164" height="232" rx="8" className="case-figure__panel" />
      <path d="M10 36 H174" className="case-figure__rule" />
      <rect x="10" y="252" width="164" height="118" rx="8" className="case-figure__panel" />
      <path d="M10 278 H174" className="case-figure__rule" />
      <rect x="184" y="10" width="266" height="360" rx="8" className="case-figure__panel case-figure__panel--active" />
      <path d="M184 36 H450" className="case-figure__rule" />

      {/* Divisores acoplables */}
      <g className="case-figure__grip">
        <circle cx="179" cy="186" r="1.6" />
        <circle cx="179" cy="192" r="1.6" />
        <circle cx="179" cy="198" r="1.6" />
        <circle cx="86" cy="247" r="1.6" />
        <circle cx="92" cy="247" r="1.6" />
        <circle cx="98" cy="247" r="1.6" />
      </g>

      <g transform="translate(92 50) scale(.7)">
        <MeasuredBox />
      </g>

      <g className="case-figure__db">
        <path d="M24 300 V338 A24 12 0 0 0 72 338 V300" />
        <ellipse cx="48" cy="300" rx="24" ry="12" />
        <path d="M24 320 A24 12 0 0 0 72 320 M24 340 A24 12 0 0 0 72 340" />
      </g>
      {PRICE_ROWS.map((w, j) => (
        <g key={j}>
          <rect x="88" y={306 + j * 16} width={w} height="6" rx="3" className="case-figure__bar" />
          <rect x="128" y={304 + j * 16} width="34" height="10" rx="2" className="case-figure__price" />
        </g>
      ))}

      {/* Tres tipos de presupuesto como pestanas */}
      {[196, 266, 336].map((x, t) => (
        <rect key={x} x={x} y="48" width="64" height="20" rx="5" className={`case-figure__tab case-figure__tab--${t + 1}`} />
      ))}
      <path d="M196 102 H440" className="case-figure__rule" />
      <rect x="206" y="84" width="40" height="6" rx="3" className="case-figure__bar" />
      <rect x="308" y="84" width="36" height="6" rx="3" className="case-figure__bar" />
      <rect x="372" y="84" width="46" height="6" rx="3" className="case-figure__bar" />

      <rect x="188" y={ROW_TOP - 5} width="258" height="22" rx="4" className="case-figure__scan" />
      <rect x="196" y={apuY - 3} width="244" height="24" rx="5" className="case-figure__apu" />
      {BUDGET_ROWS.map((w, i) => {
        if (i === APU_ROW) return null;
        const y = ROW_TOP + i * ROW_H;
        return (
          <g key={i}>
            <rect x="206" y={y + 5} width={w + 30} height="6" rx="3" className="case-figure__bar" />
            <rect x="308" y={y + 1} width="52" height="14" rx="3" className="case-figure__qty" />
            <rect x="372" y={y + 1} width="58" height="14" rx="3" className="case-figure__price" />
          </g>
        );
      })}

      <path d="M196 312 H440" className="case-figure__rule" />
      <text x="206" y="340" className="case-figure__sum">
        Σ
      </text>
      <rect x="308" y="328" width="126" height="12" rx="3" className="case-figure__total" />

      {/* Rotulos */}
      <g className="case-figure__labels case-figure__labels--panels">
        <text x="22" y="28">{labels.model}</text>
        <text x="92" y="228" textAnchor="middle" className="case-figure__note case-figure__note--sm">
          {labels.measures}
        </text>
        <text x="22" y="270">{labels.prices}</text>
        <text x="196" y="28">{labels.budget}</text>
        <text x="208" y={apuY + 13} className="case-figure__apu-label">
          {labels.apu}
        </text>
      </g>
    </svg>
  );
}

type IdentityLabelsData = Extract<ProjectFigure, { variant: "identity-roles" }>["labels"];

/** Ventana de aplicacion generica (barra con tres puntos). */
function AppWindow({ x, y, w = 140, h = 78 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="7" className="case-figure__app" />
      <path d={`M${x} ${y + 14} H${x + w}`} className="case-figure__app-bar" />
      <circle cx={x + 8} cy={y + 7} r="1.8" className="case-figure__app-dot" />
      <circle cx={x + 14} cy={y + 7} r="1.8" className="case-figure__app-dot" />
      <circle cx={x + 20} cy={y + 7} r="1.8" className="case-figure__app-dot" />
    </g>
  );
}

function Cylinder({ cx, cy, rx, h, className }: { cx: number; cy: number; rx: number; h: number; className: string }) {
  return (
    <g className={className}>
      <path d={`M${cx - rx} ${cy} V${cy + h} A${rx} 10 0 0 0 ${cx + rx} ${cy + h} V${cy}`} />
      <ellipse cx={cx} cy={cy} rx={rx} ry="10" />
      <path d={`M${cx - rx} ${cy + h / 2} A${rx} 10 0 0 0 ${cx + rx} ${cy + h / 2}`} className="case-figure__band" />
    </g>
  );
}

/** Roles de la primera app (cinco) y grupo administrador de la segunda (uno). */
const ROLE_XS = [66, 86, 106, 126, 146];

function IdentityRoles({ labels }: { labels: IdentityLabelsData }) {
  // Entra ID (escudo) reparte roles por grupo a las dos apps; Microsoft Graph
  // lee los miembros; ambas apps usan Azure PostgreSQL y Supabase queda fuera.
  return (
    <svg viewBox="0 16 460 372" className="case-figure__svg">
      <circle cx="230" cy="92" r="70" className="case-figure__halo" />
      <path
        d="M230 54.5 L262.5 67 V94.5 C262.5 117 245 129.5 230 137 C215 129.5 197.5 117 197.5 94.5 V67 Z"
        className="case-figure__shield"
      />
      <path d="M217.5 94.5 L227.5 104.5 L245 84.5" className="case-figure__check" />

      {ROLE_XS.map((x, i) => (
        <path
          key={x}
          d={`M230 130 C 230 176, ${x} 180, ${x} 222`}
          className="case-figure__group"
          style={{ animationDelay: `${-i * 0.2}s` }}
        />
      ))}
      <path d="M230 130 C 230 176, 330 180, 330 222" className="case-figure__group case-figure__group--admin" />

      <AppWindow x={36} y={214} />
      {ROLE_XS.map((x) => (
        <circle key={x} cx={x} cy="248" r="5.5" className="case-figure__role" />
      ))}
      <AppWindow x={284} y={214} />
      <circle cx="330" cy="248" r="5.5" className="case-figure__role case-figure__role--admin" />

      <circle cx="350" cy="70" r="16" className="case-figure__graph" />
      <path d="M314 80 L334 74" className="case-figure__group case-figure__group--graph" />

      <path
        d="M106 292 C 106 312, 150 314, 170 314 M354 292 C 354 312, 310 314, 290 314"
        className="case-figure__to-db"
      />
      <Cylinder cx={230} cy={314} rx={64} h={24} className="case-figure__azure" />
      <g className="case-figure__retired">
        <Cylinder cx={66} cy={340} rx={26} h={14} className="case-figure__old-db" />
        <path d="M38 364 L94 330" className="case-figure__strike" />
      </g>

      <g className="case-figure__labels case-figure__labels--panels">
        <text x="106" y="278" textAnchor="middle" className="case-figure__note">
          {labels.roles}
        </text>
        <text x="354" y="278" textAnchor="middle" className="case-figure__note">
          {labels.roles}
        </text>
        <text x="350" y="104" textAnchor="middle" className="case-figure__note">
          {labels.graph}
        </text>
        <text x="230" y="372" textAnchor="middle">
          {labels.database}
        </text>
        <text x="66" y="384" textAnchor="middle" className="case-figure__note case-figure__note--muted">
          {labels.retired}
        </text>
      </g>
    </svg>
  );
}

type AtomicLabelsData = Extract<ProjectFigure, { variant: "atomic-layers" }>["labels"];

/** Lado del plano de cada capa antes de proyectarlo en isometrico. */
const LAYER_SIDE = 170;
const LAYER_DEPTH = 12;
const ISO_X = 230;
const isoMatrix = (f: number) => `matrix(0.866 0.5 -0.866 0.5 ${ISO_X} ${f})`;

/** Piezas de cada nivel, dibujadas en plano (0..170) y proyectadas con la capa. */
function FlatAtoms() {
  return (
    <>
      <rect x="18" y="22" width="56" height="18" rx="9" className="case-figure__ui-btn" />
      <rect x="86" y="22" width="56" height="18" rx="9" className="case-figure__ui-btn-ghost" />
      <circle cx="34" cy="78" r="12" className="case-figure__ui-avatar" />
      <rect x="62" y="68" width="20" height="20" rx="4" className="case-figure__ui-input" />
      <rect x="96" y="70" width="40" height="18" rx="9" className="case-figure__ui-toggle" />
      <circle cx="126" cy="79" r="6" className="case-figure__ui-knob" />
      <rect x="18" y="116" width="118" height="20" rx="5" className="case-figure__ui-input" />
      <rect x="18" y="148" width="40" height="12" rx="6" className="case-figure__ui-avatar" />
    </>
  );
}

function FlatMolecules() {
  return (
    <>
      <rect x="16" y="22" width="104" height="24" rx="6" className="case-figure__ui-input" />
      <rect x="124" y="22" width="32" height="24" rx="6" className="case-figure__ui-btn" />
      <rect x="16" y="66" width="46" height="7" rx="3.5" className="case-figure__ui-line" />
      <rect x="16" y="78" width="140" height="22" rx="6" className="case-figure__ui-input" />
      <circle cx="30" cy="132" r="12" className="case-figure__ui-avatar" />
      <rect x="50" y="122" width="70" height="7" rx="3.5" className="case-figure__ui-line" />
      <rect x="50" y="136" width="46" height="7" rx="3.5" className="case-figure__ui-line" />
    </>
  );
}

function FlatOrganism() {
  return (
    <>
      <rect x="14" y="14" width="142" height="142" rx="10" className="case-figure__ui-card" />
      <rect x="14" y="14" width="142" height="26" rx="10" className="case-figure__ui-head" />
      <rect x="26" y="54" width="90" height="7" rx="3.5" className="case-figure__ui-line" />
      <rect x="26" y="72" width="70" height="7" rx="3.5" className="case-figure__ui-line" />
      <rect x="26" y="90" width="80" height="7" rx="3.5" className="case-figure__ui-line" />
      <rect x="110" y="50" width="34" height="16" rx="8" className="case-figure__ui-toggle" />
      <circle cx="136" cy="58" r="5" className="case-figure__ui-knob" />
      <rect x="92" y="124" width="52" height="20" rx="10" className="case-figure__ui-btn" />
    </>
  );
}

/** Capa isometrica (plano + canto) con su contenido proyectado. */
function AtomicLayer({ f, level, children }: { f: number; level: number; children: ReactElement }) {
  const w = 0.866 * LAYER_SIDE;
  const h = 0.5 * LAYER_SIDE;
  const top = `${ISO_X},${f}`;
  const right = `${ISO_X + w},${f + h}`;
  const bottom = `${ISO_X},${f + 2 * h}`;
  const left = `${ISO_X - w},${f + h}`;
  const d = LAYER_DEPTH;
  return (
    <g className={`case-figure__atomic case-figure__atomic--${level}`}>
      <polygon points={`${left} ${bottom} ${ISO_X},${f + 2 * h + d} ${ISO_X - w},${f + h + d}`} className="case-figure__side" />
      <polygon points={`${bottom} ${right} ${ISO_X + w},${f + h + d} ${ISO_X},${f + 2 * h + d}`} className="case-figure__side case-figure__side--dark" />
      <polygon points={`${top} ${right} ${bottom} ${left}`} className="case-figure__plane" />
      <g transform={isoMatrix(f)}>{children}</g>
    </g>
  );
}

/** Altura (y) de cada capa, de arriba abajo: organismos, moleculas, atomos. */
const ATOMIC_TOPS = [16, 136, 256];

function AtomicLayers({ labels }: { labels: AtomicLabelsData }) {
  // Atomic Design como el modelo explotado de Visor BIM: atomos abajo,
  // moleculas en medio y organismos arriba; se encienden de abajo arriba.
  const edgeX = ISO_X + 0.866 * LAYER_SIDE;
  const edgeY = (f: number) => f + 0.5 * LAYER_SIDE;
  const texts = [labels.organisms, labels.molecules, labels.atoms];
  return (
    <svg viewBox="60 0 500 450" className="case-figure__svg">
      <AtomicLayer f={ATOMIC_TOPS[2]} level={1}>
        <FlatAtoms />
      </AtomicLayer>
      <path d="M83 357 V256 M377 357 V256 M230 442 V340" className="case-figure__drop" />
      <AtomicLayer f={ATOMIC_TOPS[1]} level={2}>
        <FlatMolecules />
      </AtomicLayer>
      <path d="M83 237 V136 M377 237 V136 M230 322 V220" className="case-figure__drop" />
      <AtomicLayer f={ATOMIC_TOPS[0]} level={3}>
        <FlatOrganism />
      </AtomicLayer>
      <g className="case-figure__labels">
        {ATOMIC_TOPS.map((f, i) => (
          <Callout key={texts[i]} x1={edgeX} y={edgeY(f)} label={texts[i]} />
        ))}
      </g>
    </svg>
  );
}

type RunLabelsData = Extract<ProjectFigure, { variant: "run-trace" }>["labels"];

/** Posicion de las etapas sobre la linea origen → destino. */
const STAGE_XS = [140, 230, 320];
/** Ancho de la barra de valor de cada campo (sin cifras). */
const FIELD_BARS = [92, 116, 80, 136, 106];
const FIELD_TOP = 132;
const FIELD_H = 32;

function RunTrace({ labels }: { labels: RunLabelsData }) {
  // La corrida va de SQL Server a Azure SQL pasando por sus etapas; abajo,
  // lo que queda registrado de cada corrida, y los eventos van a Log Analytics.
  const rows = [
    ...labels.fields.map((label, i) => ({ label, bar: FIELD_BARS[i % FIELD_BARS.length], error: false })),
    { label: labels.errors, bar: 60, error: true },
  ];
  return (
    <svg viewBox="0 0 460 380" className="case-figure__svg">
      <path d="M86 46 H374" className="case-figure__run-track" />
      <path d="M86 46 H374" className="case-figure__run-flow" />
      <rect x="8" y="30" width="78" height="32" rx="16" className="case-figure__run-pill" />
      <rect x="374" y="30" width="78" height="32" rx="16" className="case-figure__run-pill case-figure__run-pill--target" />
      {STAGE_XS.map((x, i) => (
        <circle key={x} cx={x} cy="46" r="9" className={`case-figure__stage-dot case-figure__stage-dot--${i + 1}`} />
      ))}
      <circle r="5" className="case-figure__run-packet">
        <animateMotion dur="4.5s" repeatCount="indefinite" path="M86 46 H374" />
      </circle>

      <rect x="60" y="96" width="340" height="234" rx="12" className="case-figure__run-card" />
      <path d="M60 122 H400" className="case-figure__run-rule" />
      {rows.map((row, i) => {
        const y = FIELD_TOP + i * FIELD_H;
        return (
          <g key={row.label} className="case-figure__run-row" style={{ animationDelay: `${i * 0.35}s` }}>
            <path d={`M70 ${y + 14} H390`} className="case-figure__run-sep" />
            <text x="84" y={y + 4} className="case-figure__run-field">
              {row.label}
            </text>
            <rect
              x="210"
              y={y - 6}
              width={row.bar}
              height="8"
              rx="4"
              className={`case-figure__run-value${row.error ? " case-figure__run-value--error" : ""}`}
            />
            <circle
              cx="372"
              cy={y}
              r="6"
              className={`case-figure__run-status${row.error ? " case-figure__run-status--error" : ""}`}
            />
          </g>
        );
      })}

      <path d="M400 290 C 430 290, 436 330, 420 344" className="case-figure__run-events" />
      <rect x="318" y="344" width="122" height="26" rx="13" className="case-figure__run-sink" />

      <g className="case-figure__labels case-figure__labels--panels">
        <text x="47" y="51" textAnchor="middle" className="case-figure__note">
          {labels.source}
        </text>
        <text x="413" y="51" textAnchor="middle" className="case-figure__note">
          {labels.target}
        </text>
        {labels.stages.slice(0, STAGE_XS.length).map((stage, i) => (
          <text key={stage} x={STAGE_XS[i]} y="80" textAnchor="middle" className="case-figure__note">
            {stage}
          </text>
        ))}
        <text x="76" y="114">{labels.run}</text>
        <text x="379" y="361" textAnchor="middle" className="case-figure__note">
          {labels.events}
        </text>
      </g>
    </svg>
  );
}

type OffsetLabelsData = Extract<ProjectFigure, { variant: "offset-cycle" }>["labels"];

/** Parte un rotulo en dos lineas por el espacio mas cercano al centro. */
function splitLabel(text: string): [string, string] {
  const mid = text.length / 2;
  let best = -1;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === " " && (best === -1 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
  }
  return best === -1 ? [text, ""] : [text.slice(0, best), text.slice(best + 1)];
}

function TwoLineLabel({ x, y, text, anchor }: { x: number; y: number; text: string; anchor: "start" | "end" }) {
  const [first, second] = splitLabel(text);
  return (
    <text x={x} y={y} textAnchor={anchor} className="case-figure__note">
      <tspan x={x}>{first}</tspan>
      {second && (
        <tspan x={x} dy="14">
          {second}
        </tspan>
      )}
    </text>
  );
}

/** Vehiculo de reparto de perfil; (x, y) es la esquina inferior izquierda. */
function DeliveryVan({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const k = (v: number) => v * s;
  return (
    <g>
      <path
        d={`M${x} ${y - k(4)} V${y - k(30)} H${x + k(34)} V${y - k(22)} H${x + k(46)} L${x + k(54)} ${y - k(12)} V${y - k(4)} Z`}
        className="case-figure__van"
      />
      <path
        d={`M${x + k(37)} ${y - k(20)} H${x + k(45)} L${x + k(50)} ${y - k(13)} H${x + k(37)} Z`}
        className="case-figure__van case-figure__van--glass"
      />
      <circle cx={x + k(12)} cy={y - k(3)} r={k(5)} className="case-figure__wheel" />
      <circle cx={x + k(42)} cy={y - k(3)} r={k(5)} className="case-figure__wheel" />
    </g>
  );
}

/** Centro y radio del ciclo; las cuatro estaciones van cada 90°. */
const CYCLE = { cx: 230, cy: 196, r: 128 };
const station = (deg: number) => {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: CYCLE.cx + CYCLE.r * Math.cos(rad), y: CYCLE.cy + CYCLE.r * Math.sin(rad) };
};

function OffsetCycle({ labels }: { labels: OffsetLabelsData }) {
  // Ruta de entrega (vehiculo) → CO₂ (formulas de sostenibilidad) → API de
  // ClimateTrade → siembra de arboles, y de vuelta: la compensacion como ciclo.
  const { cx, cy, r } = CYCLE;
  const ring = `M${cx} ${cy - r} A${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r}`;
  const route = station(0);
  const co2 = station(90);
  const api = station(180);
  const trees = station(270);
  return (
    <svg viewBox="0 0 460 380" className="case-figure__svg">
      <circle cx={cx} cy={cy} r={r} className="case-figure__cycle" />
      <path d={ring} className="case-figure__cycle-flow" />
      <circle r="6" className="case-figure__cycle-packet">
        <animateMotion dur="8s" repeatCount="indefinite" path={ring} />
      </circle>

      <circle cx={route.x} cy={route.y} r="30" className="case-figure__station" />
      <DeliveryVan x={route.x - 24} y={route.y + 12} s={0.9} />

      <circle cx={co2.x} cy={co2.y} r="30" className="case-figure__station" />
      <text x={co2.x} y={co2.y + 7} textAnchor="middle" className="case-figure__co2">
        CO₂
      </text>

      <circle cx={api.x} cy={api.y} r="30" className="case-figure__station case-figure__station--api" />
      <path d={`M${api.x - 12} ${api.y} h24 M${api.x} ${api.y - 12} v24`} className="case-figure__api-mark" />

      <circle cx={trees.x} cy={trees.y} r="30" className="case-figure__station case-figure__station--tree" />
      <g className="case-figure__tree">
        <path d={`M${trees.x} ${trees.y + 18} V${trees.y + 5}`} className="case-figure__tree-trunk" />
        <circle cx={trees.x} cy={trees.y - 3} r="10.5" className="case-figure__tree-crown" />
      </g>

      <path
        d={`M${cx - 34} ${cy + 10} C ${cx - 30} ${cy - 30}, ${cx + 30} ${cy - 30}, ${cx + 34} ${cy + 10} C ${cx + 20} ${cy + 30}, ${cx - 20} ${cy + 30}, ${cx - 34} ${cy + 10} Z`}
        className="case-figure__footprint"
      />

      <g className="case-figure__labels case-figure__labels--panels">
        <text x={route.x} y={route.y - 40} textAnchor="middle">
          {labels.route}
        </text>
        <TwoLineLabel x={co2.x + 40} y={co2.y + 5} text={labels.formulas} anchor="start" />
        <text x={api.x} y={api.y + 50} textAnchor="middle" className="case-figure__note case-figure__note--api">
          {labels.api}
        </text>
        <TwoLineLabel x={trees.x - 40} y={trees.y + 5} text={labels.trees} anchor="end" />
        <text x={cx} y={cy + 54} textAnchor="middle" className="case-figure__note">
          {labels.footprint}
        </text>
      </g>
    </svg>
  );
}

/* ── Geo Normalizer: ruta en perspectiva ── */

/** Lado del plano del mapa en unidades del SVG (las posiciones se pasan a %). */
const MAP_SIDE = 560;
const TRIP_PATH = "M80 450 V330 H265 V210 H395 V90";
const TRIP_ORIGIN = { x: 80, y: 450 };
/** Paradas de la ruta; `delay` (s) coincide con el momento en que la linea llega. */
const TRIP_STOPS = [
  { x: 265, y: 330, delay: 1.9 },
  { x: 395, y: 210, delay: 3.4 },
];
const TRIP_END = { x: 395, y: 90, delay: 4.2 };
/** Otras direcciones del mapa, fuera de la ruta. */
const MAP_POINTS = [
  [140, 150],
  [460, 270],
  [200, 510],
  [460, 450],
];

function UprightPin({ x, y, delay, end = false }: { x: number; y: number; delay: number; end?: boolean }) {
  const position = {
    "--pin-x": `${(x / MAP_SIDE) * 100}%`,
    "--pin-y": `${(y / MAP_SIDE) * 100}%`,
    "--pin-delay": `${delay}s`,
  } as CSSProperties;
  return (
    <span className={`case-figure__upright${end ? " case-figure__upright--end" : ""}`} style={position}>
      <svg viewBox="0 0 24 34" className="case-figure__upright-svg">
        <path d="M12 33 C5 23 1 18 1 12 A11 11 0 0 1 23 12 C23 18 19 23 12 33 Z" className="case-figure__upright-body" />
        <circle cx="12" cy="12" r="4.2" className="case-figure__upright-head" />
      </svg>
    </span>
  );
}

function RoutePerspective({ labels }: { labels: RouteLabelsData }) {
  // Plano de calles inclinado en 3D: la ruta se dibuja y en cada parada se
  // levanta un pin; el punto de llegada lleva pulso.
  return (
    <>
      <div className="case-figure__map-stage">
        <div className="case-figure__map-plane">
          <svg viewBox={`0 0 ${MAP_SIDE} ${MAP_SIDE}`} className="case-figure__map">
            <path d="M0 90 H560 M0 210 H560 M0 330 H560 M0 450 H560 M80 0 V560 M200 0 V560 M330 0 V560 M460 0 V560" className="case-figure__map-street" />
            <path d="M0 150 H560 M0 270 H560 M0 390 H560 M140 0 V560 M265 0 V560 M395 0 V560 M0 540 L540 0" className="case-figure__map-street case-figure__map-street--minor" />
            {MAP_POINTS.map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="6" className="case-figure__map-point" />
            ))}
            <path d={TRIP_PATH} className="case-figure__trip-glow" />
            <path d={TRIP_PATH} className="case-figure__trip" />
            <rect x={TRIP_ORIGIN.x - 12} y={TRIP_ORIGIN.y - 12} width="24" height="24" rx="5" className="case-figure__trip-origin" />
            {TRIP_STOPS.map(({ x, y }) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="9" className="case-figure__pin-shadow" />
            ))}
            <circle cx={TRIP_END.x} cy={TRIP_END.y} r="18" className="case-figure__arrival" />
            <circle cx={TRIP_END.x} cy={TRIP_END.y} r="18" className="case-figure__arrival case-figure__arrival--late" />
            <circle cx={TRIP_END.x} cy={TRIP_END.y} r="12" className="case-figure__pin-shadow" />
          </svg>
          {TRIP_STOPS.map((stop) => (
            <UprightPin key={`${stop.x}-${stop.y}`} {...stop} />
          ))}
          <UprightPin {...TRIP_END} end />
        </div>
      </div>
      <span className="case-figure__caption case-figure__caption--coords">{labels.coordinates}</span>
      <span className="case-figure__caption case-figure__caption--routes">{labels.routes}</span>
    </>
  );
}

function Route() {
  // Plano de calles con una ruta de entrega que se dibuja.
  return (
    <svg viewBox="0 0 560 560" className="case-figure__svg">
      <path d="M0 90 H560 M0 210 H560 M0 330 H560 M0 450 H560 M80 0 V560 M200 0 V560 M330 0 V560 M460 0 V560" className="case-figure__street" />
      <path d="M0 150 H560 M0 270 H560 M0 390 H560 M140 0 V560 M265 0 V560 M395 0 V560 M0 520 L520 0" className="case-figure__street case-figure__street--minor" />
      <path d="M80 450 L80 330 L200 330 L200 210 L330 210 L330 90 L460 90" className="case-figure__route" />
      <circle className="case-figure__pin case-figure__pin--lg" cx="80" cy="450" r="14" />
      <circle cx="80" cy="450" r="9" className="case-figure__stop" />
      <circle cx="200" cy="330" r="9" className="case-figure__stop" />
      <circle className="case-figure__pin case-figure__pin--lg" cx="330" cy="210" r="14" />
      <circle cx="330" cy="210" r="9" className="case-figure__stop" />
      <circle cx="460" cy="90" r="11" className="case-figure__end" />
    </svg>
  );
}

function DataFlow() {
  // Flujo de datos de origen a destino con etapas intermedias.
  return (
    <svg viewBox="0 0 1000 160" className="case-figure__svg">
      <path d="M40 80 H960" className="case-figure__track" />
      <path d="M40 80 H960" className="case-figure__flow" />
      <rect x="0" y="62" width="80" height="36" rx="18" className="case-figure__source" />
      <rect x="912" y="62" width="88" height="36" rx="18" className="case-figure__target" />
      {[190, 330, 470, 610, 750, 870].map((x) => (
        <circle key={x} cx={x} cy="80" r="15" className="case-figure__stage" />
      ))}
    </svg>
  );
}

/** Figura generica de cada sector (sin textos). */
const SECTOR_FIGURES: Partial<Record<SectorKey, () => ReactElement>> = {
  construction: () => <BimLayers />,
  logistics: Route,
  consulting: DataFlow,
};

function ProjectFigureView({ figure }: { figure: ProjectFigure }) {
  switch (figure.variant) {
    case "bim-layers":
      return <BimLayers labels={figure.labels} />;
    case "budget-flow":
      return <BudgetFlow labels={figure.labels} />;
    case "identity-roles":
      return <IdentityRoles labels={figure.labels} />;
    case "atomic-layers":
      return <AtomicLayers labels={figure.labels} />;
    case "run-trace":
      return <RunTrace labels={figure.labels} />;
    case "offset-cycle":
      return <OffsetCycle labels={figure.labels} />;
    case "route-perspective":
      return <RoutePerspective labels={figure.labels} />;
  }
}

interface CaseFigureProps {
  sectorKey: SectorKey;
  /** Figura propia del proyecto; tiene prioridad sobre la del sector. */
  figure?: ProjectFigure;
}

/** Devuelve `null` si no hay figura: el hero ocupa todo el ancho. */
export function CaseFigure({ sectorKey, figure }: CaseFigureProps) {
  const SectorDefault = SECTOR_FIGURES[sectorKey];
  if (!figure && !SectorDefault) return null;
  return (
    <figure
      className={`case-figure case-figure--${sectorKey}${figure ? ` case-figure--${figure.variant}` : ""}`}
      aria-hidden="true"
    >
      {figure ? <ProjectFigureView figure={figure} /> : SectorDefault && <SectorDefault />}
    </figure>
  );
}

export function hasCaseFigure(sectorKey: SectorKey, figure?: ProjectFigure): boolean {
  return Boolean(figure) || sectorKey in SECTOR_FIGURES;
}
