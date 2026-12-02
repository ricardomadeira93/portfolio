"use client"

import type { CSSProperties, ReactNode } from "react"
import type { DiagramKind } from "@/lib/projects"
import type { SiteLanguage } from "@/lib/site"
import { cn } from "@/lib/utils"

// Step-driven diagrams for the project rows on the home page. Each one is
// drawn only from what the project copy states; none of them is a screenshot
// or shows data. `step` is the state the reader has tapped or clicked.
// `all` is the resting state used on phones, with reduced motion and without
// JavaScript: everything visible, nothing dimmed.
//
// Ported from components/prototype/diagrams.tsx, with every label translated.
// The SVG is 340 units wide and labels are set at 12.5 units on narrow screens
// (Geist Mono, 0.6em per character), so a label of n characters takes 7.5n
// units. The geometry below leaves room for the longest of the three
// languages; check that sum when changing a label.

interface DiagramProps {
  step: number
  all: boolean
}

type Labels = (typeof labels)["en"]

const labels = {
  en: {
    layer: (n: number) => `WMS layer ${n}`,
    layerGroup: "GeoServer layer group",
    viewer: "viewer",
    before: "Before",
    after: "After",
    order: "Order",
    attempts: "Attempts",
    attempt: (n: number) => `attempt ${n}`,
    declined: "declined",
    approved: "approved",
    cancelled: "cancelled",
    staysOpen: "stays open",
    fulfilment: "fulfilment",
    refuses: "refuses",
    paid: "paid",
    delivered: "delivered",
    query: "query",
    semantic: "semantic search",
    reranker: "cross-encoder reranker",
    inference: "Ollama, local inference",
    questionnaire: "questionnaire",
    knowledgeBase: "knowledge base",
    answers: "answer generation",
    production: "production",
    local: "local",
    components: "components",
    tests: "Jest: unit, end-to-end",
  },
  "pt-PT": {
    layer: (n: number) => `camada WMS ${n}`,
    layerGroup: "grupo de camadas do GeoServer",
    viewer: "visualizador",
    before: "Antes",
    after: "Depois",
    order: "Encomenda",
    attempts: "Tentativas",
    attempt: (n: number) => `tentativa ${n}`,
    declined: "recusada",
    approved: "aprovada",
    cancelled: "cancelada",
    staysOpen: "continua aberta",
    fulfilment: "cumprimento",
    refuses: "recusa",
    paid: "paga",
    delivered: "entregue",
    query: "consulta",
    semantic: "pesquisa semântica",
    reranker: "reranking com cross-encoder",
    inference: "Ollama, inferência local",
    questionnaire: "questionário",
    knowledgeBase: "base de conhecimento",
    answers: "geração de respostas",
    production: "produção",
    local: "local",
    components: "componentes",
    tests: "Jest: unitários, end-to-end",
  },
  es: {
    layer: (n: number) => `capa WMS ${n}`,
    layerGroup: "grupo de capas de GeoServer",
    viewer: "visor",
    before: "Antes",
    after: "Después",
    order: "Pedido",
    attempts: "Intentos",
    attempt: (n: number) => `intento ${n}`,
    declined: "rechazado",
    approved: "aprobado",
    cancelled: "cancelado",
    staysOpen: "sigue abierto",
    fulfilment: "cumplimiento",
    refuses: "se niega",
    paid: "pagado",
    delivered: "entregado",
    query: "consulta",
    semantic: "búsqueda semántica",
    reranker: "reranking con cross-encoder",
    inference: "Ollama, inferencia local",
    questionnaire: "cuestionario",
    knowledgeBase: "base de conocimiento",
    // "generación de respuestas" is wider than its box.
    answers: "genera respuestas",
    production: "producción",
    local: "local",
    components: "componentes",
    tests: "Jest: unitarias, end-to-end",
  },
} satisfies Record<SiteLanguage, unknown>

const W = 340
const H = 300

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid meet"
      className="dg font-mono"
    >
      {children}
    </svg>
  )
}

// Visibility and emphasis helpers. `on` fades an element in or out; `tone`
// picks dim (not reached yet), normal (passed) or hot (current step).
const on = (visible: boolean) => cn("dg-el", !visible && "dg-off")
const tone = (state: "dim" | "normal" | "hot") => cn("dg-el", state === "dim" && "dg-dim")
const box = (hot: boolean) => (hot ? "dg-box-accent" : "dg-box")
const line = (hot: boolean) => (hot ? "dg-line-accent" : "dg-line")
const txt = (hot: boolean) => (hot ? "dg-accent-text" : "dg-strong")

function Packet({ path, delay = 0, dur = 2.4 }: { path: string; delay?: number; dur?: number }) {
  return (
    <circle
      r="3"
      className="dg-packet"
      style={{ offsetPath: `path("${path}")`, "--d": `${delay}ms`, "--dur": `${dur}s` } as CSSProperties}
    />
  )
}

function Node({
  x,
  y,
  w,
  h,
  lines,
  hot,
}: {
  x: number
  y: number
  w: number
  h: number
  lines: string[]
  hot: boolean
}) {
  const cx = x + w / 2
  const first = y + h / 2 + 4.5 - (lines.length - 1) * 8.5
  return (
    <>
      <rect x={x} y={y} width={w} height={h} className={box(hot)} />
      {lines.map((text, i) => (
        <text key={text} x={cx} y={first + i * 17} textAnchor="middle" className={i === 0 ? txt(hot) : undefined}>
          {text}
        </text>
      ))}
    </>
  )
}

type Props = DiagramProps & { label: string; t: Labels }

/* ---------- GIS: map layers, order, filter, legend, print ---------- */

const HW = 96
const HH = 42
const CX = 118

const diamond = (cy: number) => `${CX - HW},${cy} ${CX},${cy - HH} ${CX + HW},${cy} ${CX},${cy + HH}`

// A point on the plane: s runs along the left-to-top edge, t along left-to-bottom.
function at(cy: number, s: number, t: number): [number, number] {
  return [CX - HW + (s + t) * HW, cy + (t - s) * HH]
}

function seg(cy: number, a: [number, number], b: [number, number]) {
  const [x1, y1] = at(cy, a[0], a[1])
  const [x2, y2] = at(cy, b[0], b[1])
  return `M${x1} ${y1} L${x2} ${y2}`
}

function quad(cy: number, s0: number, t0: number, s1: number, t1: number) {
  return [at(cy, s0, t0), at(cy, s1, t0), at(cy, s1, t1), at(cy, s0, t1)].map((p) => p.join(",")).join(" ")
}

function LayersDiagram({ step, all, label, t }: Props) {
  const layers = [
    { cy: 176, name: t.layer(3) },
    { cy: 118, name: t.layer(2) },
    { cy: 60, name: t.layer(1) },
  ]
  const grid = [0.2, 0.4, 0.6, 0.8]
  const order = !all && step === 0
  const filter = !all && step === 1
  const legend = all || step >= 2
  const legendHot = !all && step === 2
  const print = all || step >= 3
  const printHot = !all && step === 3

  return (
    <Frame label={label}>
      {/* Print frame with crop marks */}
      <g className={on(print)}>
        <rect x="6" y="8" width="328" height="222" className={line(printHot)} strokeDasharray="4 4" />
        {[
          "M0 8 H6 M6 2 V8",
          "M340 8 H334 M334 2 V8",
          "M0 230 H6 M6 236 V230",
          "M340 230 H334 M334 236 V230",
        ].map((d) => (
          <path key={d} d={d} className={line(printHot)} />
        ))}
      </g>

      {layers.map((layer, index) => {
        const filtered = filter && index === 1
        return (
          <g key={layer.cy} className={tone(filtered ? "dim" : "normal")}>
            <polygon points={diamond(layer.cy)} className={box(order)} />
            {index === 0 &&
              grid.map((g) => (
                <g key={g} opacity="0.6">
                  <path d={seg(layer.cy, [g, 0], [g, 1])} className="dg-line" />
                  <path d={seg(layer.cy, [0, g], [1, g])} className="dg-line" />
                </g>
              ))}
            {index === 1 && (
              <>
                <path d={seg(layer.cy, [0.1, 0.3], [0.9, 0.45])} className="dg-line" />
                <path d={seg(layer.cy, [0.25, 0.9], [0.6, 0.1])} className="dg-line" />
                <path d={seg(layer.cy, [0.55, 0.95], [0.95, 0.7])} className="dg-line" />
              </>
            )}
            {index === 2 && (
              <>
                <polygon points={quad(layer.cy, 0.15, 0.2, 0.5, 0.55)} className="dg-fill-accent-soft" />
                <polygon points={quad(layer.cy, 0.6, 0.5, 0.88, 0.85)} className="dg-fill-accent-soft" />
                <polygon points={quad(layer.cy, 0.15, 0.2, 0.5, 0.55)} className="dg-line" />
                <polygon points={quad(layer.cy, 0.6, 0.5, 0.88, 0.85)} className="dg-line" />
              </>
            )}
            <path d={`M${CX + HW} ${layer.cy} H${CX + HW + 8}`} className="dg-line" />
            {/* Legend swatch */}
            <g className={on(legend)}>
              <rect x="226" y={layer.cy - 6} width="12" height="12" className={box(legendHot)} />
              {index === 0 && <path d={`M226 ${layer.cy} H238 M232 ${layer.cy - 6} V${layer.cy + 6}`} className="dg-line" />}
              {index === 1 && <path d={`M227 ${layer.cy + 4} L237 ${layer.cy - 4}`} className="dg-line" />}
              {index === 2 && <rect x="229" y={layer.cy - 3} width="6" height="6" className="dg-fill-accent-soft" />}
            </g>
            <text x="246" y={layer.cy + 4.5} className={order ? "dg-accent-text" : undefined}>
              {layer.name}
            </text>
          </g>
        )
      })}

      <text x="16" y="262" className={txt(order)}>
        {t.layerGroup}
      </text>
      <text x="16" y="282">
        <tspan className="dg-accent-text">→ </tspan>
        GetCapabilities
        <tspan className="dg-accent-text"> → </tspan>
        {t.viewer}
      </text>
    </Frame>
  )
}

/* ---------- Aorus Tale: one order, two payment attempts, before and after ---------- */

function FlowDiagram({ step, all, label, t }: Props) {
  const after = all || step >= 4
  const k = all ? 3 : step % 4
  const before = !after
  // Wide enough apart that the Portuguese "tentativa 1" and "tentativa 2"
  // labels do not touch.
  const A1 = 150
  const A2 = 240
  const Y = 78

  return (
    <Frame label={label}>
      <text x="16" y="26" className={before ? "dg-accent-text" : undefined}>
        {t.before}
      </text>
      <text x="76" y="26" className={after ? "dg-accent-text" : undefined}>
        {t.after}
      </text>
      <text x="16" y={Y + 4.5} className="dg-strong">
        {t.order}
      </text>
      <text x="16" y="210.5" className="dg-strong">
        {t.attempts}
      </text>

      {/* The order exists from the start. */}
      <path d={`M100 ${Y} H${A1}`} className="dg-line" />
      <rect x="96" y={Y - 4} width="8" height="8" className="dg-box" />

      {/* Attempt 1: declined in both versions. */}
      <rect x={A1 - 11} y="195" width="22" height="22" className={box(false)} />
      <path d={`M${A1 - 4} 202 l8 8 M${A1 + 4} 202 l-8 8`} className="dg-line" />
      <text x={A1} y="238" textAnchor="middle" className={k === 0 && !all ? "dg-accent-text" : undefined}>
        {t.attempt(1)}
      </text>
      <text x={A1} y="255" textAnchor="middle">
        {t.declined}
      </text>

      {/* Its effect on the order. */}
      <g className={on(k >= 1)}>
        <path d={`M${A1} 195 V${Y + 6}`} className="dg-line" strokeDasharray="3 4" />
      </g>
      <g className={on(before && k >= 1)}>
        <rect x={A1 - 5} y={Y - 5} width="10" height="10" className={box(k === 1)} />
        <path d={`M${A1 - 3} ${Y - 3} l6 6 M${A1 + 3} ${Y - 3} l-6 6`} className={line(k === 1)} />
        <text x={A1} y="58" textAnchor="middle" className={txt(k === 1)}>
          {t.cancelled}
        </text>
      </g>
      <g className={on(after && k >= 1)}>
        <path d={`M${A1} ${Y} H${A2}`} className="dg-line" />
        <circle cx={A1} cy={Y} r="4.5" className={box(!all && k === 1)} />
        <text x={A1} y="58" textAnchor="middle" className={txt(!all && k === 1)}>
          {t.staysOpen}
        </text>
      </g>

      {/* Attempt 2: approved. */}
      <g className={on(k >= 2)}>
        <rect x={A2 - 11} y="195" width="22" height="22" className="dg-box-accent" />
        <path d={`M${A2 - 5} 206 l4 4 l7 -8`} className="dg-line-accent" />
        <text x={A2} y="238" textAnchor="middle" className="dg-strong">
          {t.attempt(2)}
        </text>
        <text x={A2} y="255" textAnchor="middle" className="dg-strong">
          {t.approved}
        </text>
      </g>

      {/* Before: fulfilment refuses a cancelled order. Set against the right
          edge so the Spanish "cumplimiento" fits. */}
      <g className={on(before && k >= 3)}>
        <path d={`M${A2} 195 V116`} className="dg-line-accent" />
        <path d={`M${A2 - 9} 116 H${A2 + 9}`} className="dg-line-accent" strokeWidth="2.5" />
        <text x="336" y="136" textAnchor="end" className="dg-accent-text">
          {t.fulfilment}
        </text>
        <text x="336" y="153" textAnchor="end" className="dg-accent-text">
          {t.refuses}
        </text>
        <path d={`M${A1 + 8} ${Y} H312`} className="dg-line" strokeDasharray="2 5" />
        <rect x="312" y={Y - 4} width="8" height="8" className="dg-line" strokeDasharray="2 2" />
      </g>

      {/* After: the approved payment settles the order. */}
      <g className={on(after && k >= 3)}>
        <path d={`M${A2} 195 V${Y + 4}`} className="dg-line-accent" />
        <path d={`M${A2} ${Y} H316`} className="dg-line-accent" />
        <rect x={A2 - 4} y={Y - 4} width="8" height="8" className="dg-fill-accent" />
        <rect x="312" y={Y - 4} width="8" height="8" className="dg-fill-accent" />
        <text x={A2} y="58" textAnchor="middle" className="dg-strong">
          {t.paid}
        </text>
        <text x="336" y="58" textAnchor="end" className="dg-strong">
          {t.delivered}
        </text>
        <Packet path={`M${A2} 195 V${Y} H316`} dur={3} />
      </g>
    </Frame>
  )
}

/* ---------- STARK: hybrid retrieval pipeline ---------- */

function PipelineDiagram({ step, all, label, t }: Props) {
  const state = (index: number) => (all || step > index ? "normal" : step === index ? "hot" : "dim")
  const hot = (index: number) => !all && step === index
  const split = ["M170 44 V64 H88 V84", "M170 44 V64 H252 V84"]
  const merge = ["M88 132 V152 H170 V172", "M252 132 V152 H170 V172"]
  const out = "M170 206 V246"

  return (
    <Frame label={label}>
      <g className={tone(state(1))}>
        {split.map((d) => (
          <path key={d} d={d} className={line(hot(1))} />
        ))}
      </g>
      <g className={tone(state(2))}>
        {merge.map((d) => (
          <path key={d} d={d} className={line(hot(2))} />
        ))}
      </g>
      <g className={tone(state(3))}>
        <path d={out} className={line(hot(3))} />
      </g>

      {all && (
        <>
          <Packet path="M170 44 V64 H88 V152 H170 V262" dur={3.4} />
          <Packet path="M170 44 V64 H252 V152 H170 V262" dur={3.4} />
        </>
      )}
      {hot(1) && split.map((d) => <Packet key={d} path={d} dur={1.6} />)}
      {hot(2) && merge.map((d) => <Packet key={d} path={d} dur={1.6} />)}
      {hot(3) && <Packet path={out} dur={1.4} />}

      <g className={tone(state(0))}>
        <Node x={120} y={14} w={100} h={30} lines={[t.query]} hot={hot(0)} />
      </g>
      <g className={tone(state(1))}>
        <Node x={12} y={84} w={152} h={48} lines={[t.semantic, "ChromaDB"]} hot={hot(1)} />
        <Node x={176} y={84} w={152} h={48} lines={["BM25"]} hot={hot(1)} />
      </g>
      <g className={tone(state(2))}>
        <Node x={60} y={172} w={220} h={34} lines={[t.reranker]} hot={all || hot(2)} />
      </g>
      <g className={tone(state(3))}>
        <Node x={60} y={246} w={220} h={34} lines={[t.inference]} hot={hot(3)} />
      </g>
    </Frame>
  )
}

/* ---------- Draft: questionnaire answered from a knowledge base ---------- */

function DraftDiagram({ step, all, label, t }: Props) {
  const state = (index: number) => (all || step > index ? "normal" : step === index ? "hot" : "dim")
  const hot = (index: number) => !all && step === index
  const answered = all || step >= 2
  const rows = [0, 1, 2, 3, 4]
  const ask = "M116 62 H152"
  const down = "M240 88 V124"
  const back = "M152 150 H116"
  const models = ["M240 176 V194 H194 V212", "M240 176 V194 H286 V212"]

  return (
    <Frame label={label}>
      <text x="16" y="26" className={txt(hot(0))}>
        {t.questionnaire}
      </text>
      <rect x="16" y="36" width="100" height="228" className={box(hot(0))} />
      {rows.map((row) => {
        const y = 62 + row * 42
        return (
          <g key={row}>
            <path d={`M26 ${y} H${[86, 74, 92, 68, 82][row]}`} className="dg-line" />
            <path
              d={`M26 ${y + 12} H106`}
              pathLength={1}
              className={cn("dg-line-accent dg-fill-line", !answered && "dg-undrawn")}
              style={{ "--d": `${row * 90}ms` } as CSSProperties}
            />
          </g>
        )
      })}

      <g className={tone(state(1))}>
        <path d={ask} className={line(hot(1))} />
        <path d={down} className={line(hot(1))} />
      </g>
      <g className={tone(state(2))}>
        <path d={back} className={line(hot(2))} />
      </g>
      <g className={tone(state(3))}>
        {models.map((d) => (
          <path key={d} d={d} className={line(hot(3))} />
        ))}
      </g>

      {hot(1) && <Packet path="M116 62 H240 V124" dur={1.8} />}
      {hot(2) && <Packet path="M240 150 H116" dur={1.6} />}
      {hot(3) && models.map((d) => <Packet key={d} path={d} dur={1.6} />)}
      {all && <Packet path="M116 62 H240 V150 H116" dur={3.4} />}

      <g className={tone(state(1))}>
        <Node x={152} y={36} w={176} h={52} lines={[t.knowledgeBase, "Pinecone"]} hot={hot(1)} />
      </g>
      <g className={tone(state(2))}>
        <Node x={152} y={124} w={176} h={52} lines={["LangChain", t.answers]} hot={all || hot(2)} />
      </g>
      <g className={tone(state(3))}>
        <Node x={152} y={212} w={84} h={52} lines={["Groq", t.production]} hot={hot(3)} />
        <Node x={244} y={212} w={84} h={52} lines={["Ollama", t.local]} hot={hot(3)} />
      </g>
    </Frame>
  )
}

/* ---------- CoderStein Events: components, interfaces, tests ---------- */

function EventsDiagram({ step, all, label, t }: Props) {
  const hot = (index: number) => !all && step === index
  const tiles = [16, 124, 232]
  const frames = [16, 178]

  return (
    <Frame label={label}>
      <text x="16" y="24" className={txt(hot(0))}>
        {t.components}
      </text>
      {tiles.map((x, index) => (
        <g key={x}>
          <rect x={x} y="34" width="92" height="44" className={box(hot(0))} />
          {index === 0 && <rect x={x + 16} y="49" width="60" height="14" className={line(hot(0))} />}
          {index === 1 && <path d={`M${x + 14} 48 H${x + 78} M${x + 14} 56 H${x + 64} M${x + 14} 64 H${x + 72}`} className={line(hot(0))} />}
          {index === 2 && (
            <>
              <rect x={x + 14} y="46" width="20" height="20" className={line(hot(0))} />
              <path d={`M${x + 42} 50 H${x + 78} M${x + 42} 62 H${x + 68}`} className={line(hot(0))} />
            </>
          )}
        </g>
      ))}
      <path d="M62 78 V98 M170 78 V98 M278 78 V98 M62 98 H278 M89 98 V116 M251 98 V116" className={line(hot(0))} />
      {hot(0) && (
        <>
          <Packet path="M170 78 V98 H89 V116" dur={1.8} />
          <Packet path="M170 78 V98 H251 V116" dur={1.8} />
        </>
      )}

      {frames.map((x) => (
        <g key={x}>
          <rect x={x} y="116" width="146" height="112" className="dg-box" />
          <path d={`M${x} 132 H${x + 146}`} className="dg-line" />
          <rect x={x + 8} y="121" width="6" height="6" className="dg-line" />
          <rect x={x + 10} y="142" width="46" height="12" className="dg-line" />
          <path d={`M${x + 66} 144 H${x + 134} M${x + 66} 152 H${x + 118}`} className="dg-line" />
          <path d={`M${x + 10} 166 H${x + 134} M${x + 10} 174 H${x + 100}`} className="dg-line" />
          <g className={tone(all || step >= 1 ? "normal" : "dim")}>
            <rect
              x={x + 10}
              y="186"
              width="126"
              height="30"
              className={box(all || hot(1))}
              strokeDasharray={all || step >= 1 ? undefined : "3 3"}
            />
            <text x={x + 73} y="205.5" textAnchor="middle" className={txt(hot(1))}>
              LangChain
            </text>
          </g>
        </g>
      ))}

      <g className={tone(all || step >= 2 ? "normal" : "dim")}>
        <path d="M89 228 V246 M251 228 V246" className={line(hot(2))} />
        <Node x={16} y={246} w={308} h={34} lines={[t.tests]} hot={hot(2)} />
      </g>
    </Frame>
  )
}

export function ProjectDiagram({
  kind,
  label,
  language,
  step,
  all,
}: DiagramProps & { kind: DiagramKind; label: string; language: SiteLanguage }) {
  const props = { step, all, label, t: labels[language] }
  if (kind === "layers") return <LayersDiagram {...props} />
  if (kind === "flow") return <FlowDiagram {...props} />
  if (kind === "pipeline") return <PipelineDiagram {...props} />
  if (kind === "draft") return <DraftDiagram {...props} />
  return <EventsDiagram {...props} />
}
