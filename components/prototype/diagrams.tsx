"use client"

import type { CSSProperties, ReactNode } from "react"
import { cn } from "@/lib/utils"
import type { VisualKind } from "./content"
import { useReveal } from "./use-reveal"

// Step-driven diagrams. Each one is drawn only from what the project copy
// states; none of them is a screenshot or shows data. `step` is the state the
// reader has scrolled (or tapped) to. `all` is the resting state used on
// phones, with reduced motion and without JavaScript: everything visible,
// nothing dimmed.
//
// The travelling dot follows the idea of Magic UI's AnimatedBeam (MIT), done
// with CSS offset-path on fixed SVG paths.

export interface DiagramProps {
  step: number
  all: boolean
}

const W = 340
const H = 300

function Frame({ label, children }: { label: string; children: ReactNode }) {
  const ref = useReveal<SVGSVGElement>({ live: true })
  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid meet"
      className="pv font-mono"
    >
      {children}
    </svg>
  )
}

// Visibility and emphasis helpers. `on` fades an element in or out; `tone`
// picks dim (not reached yet), normal (passed) or hot (current step).
const on = (visible: boolean) => cn("pv-el", !visible && "pv-off")
const tone = (state: "dim" | "normal" | "hot") => cn("pv-el", state === "dim" && "pv-dim")
const box = (hot: boolean) => (hot ? "pv-box-accent" : "pv-box")
const line = (hot: boolean) => (hot ? "pv-line-accent" : "pv-line")
const txt = (hot: boolean) => (hot ? "pv-accent-text" : "pv-strong")

function Packet({ path, delay = 0, dur = 2.4 }: { path: string; delay?: number; dur?: number }) {
  return (
    <circle
      r="3"
      className="pv-packet"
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

function LayersDiagram({ step, all, label }: DiagramProps & { label: string }) {
  const layers = [
    { cy: 176, name: "WMS layer 3" },
    { cy: 118, name: "WMS layer 2" },
    { cy: 60, name: "WMS layer 1" },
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
          <g key={layer.name} className={tone(filtered ? "dim" : "normal")}>
            <polygon points={diamond(layer.cy)} className={box(order)} />
            {index === 0 &&
              grid.map((g) => (
                <g key={g} opacity="0.6">
                  <path d={seg(layer.cy, [g, 0], [g, 1])} className="pv-line" />
                  <path d={seg(layer.cy, [0, g], [1, g])} className="pv-line" />
                </g>
              ))}
            {index === 1 && (
              <>
                <path d={seg(layer.cy, [0.1, 0.3], [0.9, 0.45])} className="pv-line" />
                <path d={seg(layer.cy, [0.25, 0.9], [0.6, 0.1])} className="pv-line" />
                <path d={seg(layer.cy, [0.55, 0.95], [0.95, 0.7])} className="pv-line" />
              </>
            )}
            {index === 2 && (
              <>
                <polygon points={quad(layer.cy, 0.15, 0.2, 0.5, 0.55)} className="pv-fill-accent-soft" />
                <polygon points={quad(layer.cy, 0.6, 0.5, 0.88, 0.85)} className="pv-fill-accent-soft" />
                <polygon points={quad(layer.cy, 0.15, 0.2, 0.5, 0.55)} className="pv-line" />
                <polygon points={quad(layer.cy, 0.6, 0.5, 0.88, 0.85)} className="pv-line" />
              </>
            )}
            <path d={`M${CX + HW} ${layer.cy} H${CX + HW + 8}`} className="pv-line" />
            {/* Legend swatch */}
            <g className={on(legend)}>
              <rect x="226" y={layer.cy - 6} width="12" height="12" className={box(legendHot)} />
              {index === 0 && <path d={`M226 ${layer.cy} H238 M232 ${layer.cy - 6} V${layer.cy + 6}`} className="pv-line" />}
              {index === 1 && <path d={`M227 ${layer.cy + 4} L237 ${layer.cy - 4}`} className="pv-line" />}
              {index === 2 && <rect x="229" y={layer.cy - 3} width="6" height="6" className="pv-fill-accent-soft" />}
            </g>
            <text x="246" y={layer.cy + 4.5} className={order ? "pv-accent-text" : undefined}>
              {layer.name}
            </text>
          </g>
        )
      })}

      <text x="16" y="262" className={txt(order)}>
        GeoServer layer group
      </text>
      <text x="16" y="282">
        <tspan className="pv-accent-text">→ </tspan>
        GetCapabilities
        <tspan className="pv-accent-text"> → </tspan>
        viewer
      </text>
    </Frame>
  )
}

/* ---------- Aorus Tale: one order, two payment attempts, before and after ---------- */

function FlowDiagram({ step, all, label }: DiagramProps & { label: string }) {
  const after = all || step >= 4
  const k = all ? 3 : step % 4
  const before = !after
  const A1 = 160
  const A2 = 236
  const Y = 78

  return (
    <Frame label={label}>
      <text x="16" y="26" className={before ? "pv-accent-text" : undefined}>
        BEFORE
      </text>
      <text x="76" y="26" className={after ? "pv-accent-text" : undefined}>
        AFTER
      </text>
      <text x="16" y={Y + 4.5} className="pv-strong">
        ORDER
      </text>
      <text x="16" y="210.5" className="pv-strong">
        ATTEMPTS
      </text>

      {/* The order exists from the start. */}
      <path d={`M100 ${Y} H${A1}`} className="pv-line" />
      <rect x="96" y={Y - 4} width="8" height="8" className="pv-box" />

      {/* Attempt 1: declined in both versions. */}
      <rect x={A1 - 11} y="195" width="22" height="22" className={box(false)} />
      <path d={`M${A1 - 4} 202 l8 8 M${A1 + 4} 202 l-8 8`} className="pv-line" />
      <text x={A1} y="238" textAnchor="middle" className={k === 0 && !all ? "pv-accent-text" : undefined}>
        attempt 1
      </text>
      <text x={A1} y="255" textAnchor="middle">
        declined
      </text>

      {/* Its effect on the order. */}
      <g className={on(k >= 1)}>
        <path d={`M${A1} 195 V${Y + 6}`} className="pv-line" strokeDasharray="3 4" />
      </g>
      <g className={on(before && k >= 1)}>
        <rect x={A1 - 5} y={Y - 5} width="10" height="10" className={box(k === 1)} />
        <path d={`M${A1 - 3} ${Y - 3} l6 6 M${A1 + 3} ${Y - 3} l-6 6`} className={line(k === 1)} />
        <text x={A1} y="58" textAnchor="middle" className={txt(k === 1)}>
          cancelled
        </text>
      </g>
      <g className={on(after && k >= 1)}>
        <path d={`M${A1} ${Y} H${A2}`} className="pv-line" />
        <circle cx={A1} cy={Y} r="4.5" className={box(!all && k === 1)} />
        <text x={A1} y="58" textAnchor="middle" className={txt(!all && k === 1)}>
          stays open
        </text>
      </g>

      {/* Attempt 2: approved. */}
      <g className={on(k >= 2)}>
        <rect x={A2 - 11} y="195" width="22" height="22" className="pv-box-accent" />
        <path d={`M${A2 - 5} 206 l4 4 l7 -8`} className="pv-line-accent" />
        <text x={A2} y="238" textAnchor="middle" className="pv-strong">
          attempt 2
        </text>
        <text x={A2} y="255" textAnchor="middle" className="pv-strong">
          approved
        </text>
      </g>

      {/* Before: fulfilment refuses a cancelled order. */}
      <g className={on(before && k >= 3)}>
        <path d={`M${A2} 195 V116`} className="pv-line-accent" />
        <path d={`M${A2 - 9} 116 H${A2 + 9}`} className="pv-line-accent" strokeWidth="2.5" />
        <text x={A2 + 14} y="136" className="pv-accent-text">
          fulfilment
        </text>
        <text x={A2 + 14} y="153" className="pv-accent-text">
          refuses
        </text>
        <path d={`M${A1 + 8} ${Y} H312`} className="pv-line" strokeDasharray="2 5" />
        <rect x="312" y={Y - 4} width="8" height="8" className="pv-line" strokeDasharray="2 2" />
      </g>

      {/* After: the approved payment settles the order. */}
      <g className={on(after && k >= 3)}>
        <path d={`M${A2} 195 V${Y + 4}`} className="pv-line-accent" />
        <path d={`M${A2} ${Y} H316`} className="pv-line-accent" />
        <rect x={A2 - 4} y={Y - 4} width="8" height="8" className="pv-fill-accent" />
        <rect x="312" y={Y - 4} width="8" height="8" className="pv-fill-accent" />
        <text x={A2} y="58" textAnchor="middle" className="pv-strong">
          paid
        </text>
        <text x="324" y="58" textAnchor="end" className="pv-strong">
          delivered
        </text>
        <Packet path={`M${A2} 195 V${Y} H316`} dur={3} />
      </g>
    </Frame>
  )
}

/* ---------- STARK: hybrid retrieval pipeline ---------- */

function PipelineDiagram({ step, all, label }: DiagramProps & { label: string }) {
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
        <Node x={120} y={14} w={100} h={30} lines={["query"]} hot={hot(0)} />
      </g>
      <g className={tone(state(1))}>
        <Node x={12} y={84} w={152} h={48} lines={["semantic search", "ChromaDB"]} hot={hot(1)} />
        <Node x={176} y={84} w={152} h={48} lines={["BM25"]} hot={hot(1)} />
      </g>
      <g className={tone(state(2))}>
        <Node x={60} y={172} w={220} h={34} lines={["cross-encoder reranker"]} hot={all || hot(2)} />
      </g>
      <g className={tone(state(3))}>
        <Node x={60} y={246} w={220} h={34} lines={["Ollama, local inference"]} hot={hot(3)} />
      </g>
    </Frame>
  )
}

/* ---------- Draft: questionnaire answered from a knowledge base ---------- */

function DraftDiagram({ step, all, label }: DiagramProps & { label: string }) {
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
        questionnaire
      </text>
      <rect x="16" y="36" width="100" height="228" className={box(hot(0))} />
      {rows.map((row) => {
        const y = 62 + row * 42
        return (
          <g key={row}>
            <path d={`M26 ${y} H${[86, 74, 92, 68, 82][row]}`} className="pv-line" />
            <path
              d={`M26 ${y + 12} H106`}
              pathLength={1}
              className={cn("pv-line-accent pv-fill-line", !answered && "pv-undrawn")}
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
        <Node x={152} y={36} w={176} h={52} lines={["knowledge base", "Pinecone"]} hot={hot(1)} />
      </g>
      <g className={tone(state(2))}>
        <Node x={152} y={124} w={176} h={52} lines={["LangChain", "answer generation"]} hot={all || hot(2)} />
      </g>
      <g className={tone(state(3))}>
        <Node x={152} y={212} w={84} h={52} lines={["Groq", "production"]} hot={hot(3)} />
        <Node x={244} y={212} w={84} h={52} lines={["Ollama", "local"]} hot={hot(3)} />
      </g>
    </Frame>
  )
}

/* ---------- CoderStein Events: components, interfaces, tests ---------- */

function EventsDiagram({ step, all, label }: DiagramProps & { label: string }) {
  const hot = (index: number) => !all && step === index
  const tiles = [16, 124, 232]
  const frames = [16, 178]

  return (
    <Frame label={label}>
      <text x="16" y="24" className={txt(hot(0))}>
        components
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
          <rect x={x} y="116" width="146" height="112" className="pv-box" />
          <path d={`M${x} 132 H${x + 146}`} className="pv-line" />
          <rect x={x + 8} y="121" width="6" height="6" className="pv-line" />
          <rect x={x + 10} y="142" width="46" height="12" className="pv-line" />
          <path d={`M${x + 66} 144 H${x + 134} M${x + 66} 152 H${x + 118}`} className="pv-line" />
          <path d={`M${x + 10} 166 H${x + 134} M${x + 10} 174 H${x + 100}`} className="pv-line" />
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
        <Node x={16} y={246} w={308} h={34} lines={["Jest: unit, end-to-end"]} hot={hot(2)} />
      </g>
    </Frame>
  )
}

export function ProjectDiagram({ kind, label, step, all }: DiagramProps & { kind: VisualKind; label: string }) {
  const props = { step, all, label }
  if (kind === "layers") return <LayersDiagram {...props} />
  if (kind === "flow") return <FlowDiagram {...props} />
  if (kind === "pipeline") return <PipelineDiagram {...props} />
  if (kind === "draft") return <DraftDiagram {...props} />
  return <EventsDiagram {...props} />
}
