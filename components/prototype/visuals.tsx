"use client"

import type { CSSProperties } from "react"
import type { VisualKind } from "./content"
import { useReveal } from "./use-reveal"

// Abstract diagrams drawn from what the project copy states. They are not
// screenshots and show no data. Each one draws in when scrolled into view and
// runs one slow loop while on screen; with reduced motion they are static.
//
// The travelling dot follows the idea of Magic UI's AnimatedBeam (MIT), done
// with CSS offset-path on fixed SVG paths instead of measured DOM nodes.

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  const ref = useReveal<SVGSVGElement>({ live: true })
  return (
    <svg
      ref={ref}
      viewBox="0 0 360 260"
      role="img"
      aria-label={label}
      className="pv mx-auto max-w-[460px] font-mono"
    >
      {children}
    </svg>
  )
}

/* ---------- GIS: stacked map layers, order set by the server ---------- */

const HW = 100
const HH = 44
const CX = 138

function diamond(cy: number) {
  return `${CX - HW},${cy} ${CX},${cy - HH} ${CX + HW},${cy} ${CX},${cy + HH}`
}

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
  return [at(cy, s0, t0), at(cy, s1, t0), at(cy, s1, t1), at(cy, s0, t1)]
    .map((p) => p.join(","))
    .join(" ")
}

function LayersVisual({ label }: { label: string }) {
  const layers = [
    { cy: 166, collapse: -56, delay: 0, name: "WMS layer 3" },
    { cy: 110, collapse: 0, delay: 80, name: "WMS layer 2" },
    { cy: 54, collapse: 56, delay: 160, name: "WMS layer 1" },
  ]
  const grid = [0.2, 0.4, 0.6, 0.8]

  return (
    <Frame label={label}>
      {layers.map((layer, index) => (
        <g
          key={layer.name}
          className="pv-layer"
          style={{ "--collapse": `${layer.collapse}px`, ...d(layer.delay) } as CSSProperties}
        >
          <polygon points={diamond(layer.cy)} className="pv-box" />
          {index === 0 &&
            grid.map((g) => (
              <g key={g}>
                <path d={seg(layer.cy, [g, 0], [g, 1])} className="pv-line" opacity="0.6" />
                <path d={seg(layer.cy, [0, g], [1, g])} className="pv-line" opacity="0.6" />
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
          {/* Accent outline that steps through the layers in server order. */}
          <polygon
            points={diamond(layer.cy)}
            className="pv-line-accent pv-pulse"
            style={d((2 - index) * 2000)}
          />
          <path d={`M${CX + HW} ${layer.cy} H${CX + HW + 20}`} className="pv-line" />
          <text x={CX + HW + 26} y={layer.cy + 3.5}>
            {layer.name}
          </text>
        </g>
      ))}

      <g className="pv-pop" style={d(500)}>
        <path d="M24 226 H336" className="pv-line" />
        <text x="24" y="246">
          GeoServer layer group
        </text>
        <text x="168" y="246" className="pv-accent-text">
          →
        </text>
        <text x="181" y="246">
          GetCapabilities
        </text>
        <text x="284" y="246" className="pv-accent-text">
          →
        </text>
        <text x="336" y="246" textAnchor="end">
          viewer
        </text>
      </g>
    </Frame>
  )
}

/* ---------- Aorus Tale: one order, two payment attempts ---------- */

function FlowVisual({ label }: { label: string }) {
  return (
    <Frame label={label}>
      <text x="24" y="72" className="pv-strong">
        ORDER
      </text>
      <text x="24" y="200" className="pv-strong">
        ATTEMPTS
      </text>

      {/* Order lane */}
      <path d="M92 68 H236" pathLength={1} className="pv-line pv-draw" style={d(0)} />
      <path d="M236 68 H326" pathLength={1} className="pv-line-accent pv-draw" style={d(700)} />

      <g className="pv-pop" style={d(0)}>
        <rect x="88" y="64" width="8" height="8" className="pv-box" />
        <text x="86" y="50">
          pending
        </text>
      </g>

      {/* Attempt 1: declined, order stays open */}
      <g className="pv-pop" style={d(150)}>
        <path d="M150 185 V72" className="pv-line" strokeDasharray="3 4" />
        <circle cx="150" cy="68" r="4" className="pv-box" />
        <rect x="139" y="185" width="22" height="22" className="pv-box" />
        <path d="M146 192 l8 8 M154 192 l-8 8" className="pv-line" />
        <text x="150" y="226" textAnchor="middle">
          attempt 1
        </text>
        <text x="150" y="240" textAnchor="middle">
          declined
        </text>
        <text x="142" y="130" textAnchor="end">
          order stays open
        </text>
      </g>

      {/* Attempt 2: approved, order paid and delivered */}
      <g className="pv-pop" style={d(400)}>
        <rect x="225" y="185" width="22" height="22" className="pv-box-accent" />
        <path d="M231 196 l4 4 l7 -8" className="pv-line-accent" />
        <text x="236" y="226" textAnchor="middle" className="pv-strong">
          attempt 2
        </text>
        <text x="236" y="240" textAnchor="middle" className="pv-strong">
          approved
        </text>
      </g>
      <path d="M236 185 V72" pathLength={1} className="pv-line-accent pv-draw" style={d(450)} />
      <circle
        r="2.5"
        className="pv-packet"
        style={{ offsetPath: 'path("M236 185 V68 H326")', "--dur": "3.6s", ...d(1800) } as CSSProperties}
      />

      <g className="pv-pop" style={d(800)}>
        <rect x="232" y="64" width="8" height="8" className="pv-fill-accent" />
        <text x="236" y="50" textAnchor="middle" className="pv-strong">
          paid
        </text>
      </g>
      <g className="pv-pop" style={d(650)}>
        <rect x="322" y="64" width="8" height="8" className="pv-fill-accent" />
        <text x="332" y="50" textAnchor="end" className="pv-strong">
          delivered
        </text>
      </g>
    </Frame>
  )
}

/* ---------- STARK: hybrid retrieval pipeline ---------- */

function PipelineVisual({ label }: { label: string }) {
  const left = "M180 42 V62 H98 V142 H180 V230"
  const right = "M180 42 V62 H262 V142 H180 V230"

  return (
    <Frame label={label}>
      <path d="M180 42 V62 H98 V84" pathLength={1} className="pv-line pv-draw" style={d(100)} />
      <path d="M180 42 V62 H262 V84" pathLength={1} className="pv-line pv-draw" style={d(100)} />
      <path d="M98 124 V142 H180 V160" pathLength={1} className="pv-line pv-draw" style={d(350)} />
      <path d="M262 124 V142 H180 V160" pathLength={1} className="pv-line pv-draw" style={d(350)} />
      <path d="M180 188 V216" pathLength={1} className="pv-line pv-draw" style={d(600)} />

      <circle r="2.5" className="pv-packet" style={{ offsetPath: `path("${left}")`, ...d(1400) } as CSSProperties} />
      <circle r="2.5" className="pv-packet" style={{ offsetPath: `path("${right}")`, ...d(1400) } as CSSProperties} />

      <g className="pv-pop" style={d(0)}>
        <rect x="140" y="16" width="80" height="26" className="pv-box" />
        <text x="180" y="33" textAnchor="middle" className="pv-strong">
          query
        </text>
      </g>

      <g className="pv-pop" style={d(200)}>
        <rect x="24" y="84" width="148" height="40" className="pv-box" />
        <text x="98" y="101" textAnchor="middle" className="pv-strong">
          semantic search
        </text>
        <text x="98" y="115" textAnchor="middle">
          ChromaDB embeddings
        </text>
      </g>
      <g className="pv-pop" style={d(260)}>
        <rect x="188" y="84" width="148" height="40" className="pv-box" />
        <text x="262" y="108" textAnchor="middle" className="pv-strong">
          BM25
        </text>
      </g>

      <g className="pv-pop" style={d(450)}>
        <rect x="90" y="160" width="180" height="28" className="pv-box-accent" />
        <text x="180" y="178" textAnchor="middle" className="pv-strong">
          cross-encoder reranker
        </text>
      </g>

      <g className="pv-pop" style={d(650)}>
        <rect x="90" y="216" width="180" height="28" className="pv-box" />
        <text x="180" y="234" textAnchor="middle" className="pv-strong">
          Ollama, local inference
        </text>
      </g>
    </Frame>
  )
}

export function ProjectVisual({ kind, label }: { kind: VisualKind; label: string }) {
  if (kind === "layers") return <LayersVisual label={label} />
  if (kind === "flow") return <FlowVisual label={label} />
  return <PipelineVisual label={label} />
}

/* ---------- Small glyphs for the hero index ---------- */

export function Glyph({ kind }: { kind: VisualKind }) {
  const common = {
    width: 36,
    height: 36,
    viewBox: "0 0 36 36",
    "aria-hidden": true,
    className: "shrink-0",
  } as const

  if (kind === "layers") {
    return (
      <svg {...common}>
        <polygon points="4,24 18,18 32,24 18,30" className="pv-box pv-glyph-shift-down" />
        <polygon points="4,18 18,12 32,18 18,24" className="pv-box" />
        <polygon points="4,12 18,6 32,12 18,18" className="pv-box pv-glyph-shift pv-glyph-accent" />
      </svg>
    )
  }
  if (kind === "flow") {
    return (
      <svg {...common}>
        <path d="M4 11 H32" className="pv-line pv-glyph-accent" />
        <rect x="26" y="8" width="6" height="6" className="pv-fill-accent" />
        <path d="M12 25 V11" className="pv-line" strokeDasharray="2 3" />
        <path d="M24 25 V11" className="pv-line pv-glyph-accent" />
        <rect x="8" y="22" width="8" height="8" className="pv-box" />
        <rect x="20" y="22" width="8" height="8" className="pv-box pv-glyph-accent" />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <path d="M18 8 V13 H9 V16 M18 13 H27 V16 M9 22 V25 H18 V27 M27 22 V25 H18" className="pv-line pv-glyph-accent" />
      <rect x="14" y="3" width="8" height="5" className="pv-box" />
      <rect x="4" y="16" width="10" height="6" className="pv-box" />
      <rect x="22" y="16" width="10" height="6" className="pv-box" />
      <rect x="12" y="27" width="12" height="6" className="pv-box pv-glyph-accent" />
    </svg>
  )
}
