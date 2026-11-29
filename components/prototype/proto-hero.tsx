"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import { cn } from "@/lib/utils"
import { hero } from "./content"
import { ButtonLink } from "./controls"
import { useReveal } from "./use-reveal"

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties
const pad = (n: number) => String(n).padStart(2, "0")
const CELL = 24
const PATCH = 432

type LayerKind = (typeof hero.domains)[number]["layer"]

// Flat drawings that sit on each plane of the stack. Abstract on purpose:
// a retrieval pipeline, a parcel map, an order with payment attempts.
function LayerArt({ kind, index }: { kind: LayerKind; index: number }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="hs-art font-mono">
      <text x="6" y="12" className="hs-art__tag">
        {pad(index + 1)}
      </text>
      {kind === "pipeline" && (
        <>
          <path d="M50 24 V32 H26 V40 M50 32 H74 V40 M26 54 V62 H50 V68 M74 54 V62 H50 M50 80 V86" />
          <rect x="38" y="12" width="24" height="12" />
          <rect x="10" y="40" width="32" height="14" />
          <rect x="58" y="40" width="32" height="14" />
          <rect x="28" y="68" width="44" height="12" className="hs-art__key" />
          <rect x="34" y="86" width="32" height="8" />
        </>
      )}
      {kind === "map" && (
        <>
          <path d="M0 25 H100 M0 50 H100 M0 75 H100 M25 0 V100 M50 0 V100 M75 0 V100" opacity="0.45" />
          <polygon points="14,22 44,18 48,46 20,52" className="hs-art__key" />
          <polygon points="58,56 86,50 90,82 62,88" className="hs-art__key" />
          <path d="M6 70 C 30 60, 40 86, 58 72 S 84 30, 96 34" />
        </>
      )}
      {kind === "flow" && (
        <>
          <path d="M12 34 H88" />
          <path d="M36 70 V34" strokeDasharray="3 4" />
          <path d="M62 70 V34 M62 34 H88" className="hs-art__key-line" />
          <rect x="8" y="30" width="8" height="8" />
          <rect x="29" y="66" width="14" height="14" />
          <rect x="55" y="66" width="14" height="14" className="hs-art__key" />
          <rect x="58" y="30" width="8" height="8" className="hs-art__key" />
          <rect x="84" y="30" width="8" height="8" className="hs-art__key" />
        </>
      )}
    </svg>
  )
}

// Dot grid behind the hero with a patch of accent dots that follows the
// pointer in whole grid steps (transform only).
function GridBackdrop({ hostRef }: { hostRef: React.RefObject<HTMLElement | null> }) {
  const hot = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    const el = hot.current
    if (!host || !el) return

    const place = (x: number, y: number) => {
      el.style.setProperty("--gx", `${Math.round((x - PATCH / 2) / CELL) * CELL}px`)
      el.style.setProperty("--gy", `${Math.round((y - PATCH / 2) / CELL) * CELL}px`)
    }
    const rect = host.getBoundingClientRect()
    const wide = rect.width >= 1024
    place(rect.width * (wide ? 0.78 : 0.85), wide ? rect.height * 0.3 : 90)

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return

    let frame = 0
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = host.getBoundingClientRect()
        place(event.clientX - r.left, event.clientY - r.top)
      })
    }
    host.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      host.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(frame)
    }
  }, [hostRef])

  return (
    <div className="proto-grid" aria-hidden="true">
      <div className="proto-grid__dots" />
      <div ref={hot} className="proto-grid__hot" />
    </div>
  )
}

// The signature piece: three planes in isometric view, one per domain. The
// stack tilts with the pointer, drifts slowly when there is none, and the
// domain list underneath is its legend. Pointing at or focusing a domain (or
// a plane) lifts and lights that plane; until someone does, the highlight
// steps through the planes on its own so the mapping is visible on touch.
// With reduced motion the stack is still and nothing cycles.
function LayerStack({ hostRef }: { hostRef: React.RefObject<HTMLElement | null> }) {
  const stack = useReveal<HTMLDivElement>({ live: true })
  const tilt = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<number | null>(null)
  const [touched, setTouched] = useState(false)
  const count = hero.domains.length

  // Pointer tilt, written straight to custom properties.
  useEffect(() => {
    const host = hostRef.current
    const el = tilt.current
    if (!host || !el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return

    let frame = 0
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = host.getBoundingClientRect()
        const x = (event.clientX - r.left) / r.width - 0.5
        const y = (event.clientY - r.top) / r.height - 0.5
        el.style.setProperty("--tx", `${(x * 16).toFixed(2)}deg`)
        el.style.setProperty("--ty", `${(-y * 12).toFixed(2)}deg`)
      })
    }
    const onLeave = () => {
      el.style.setProperty("--tx", "0deg")
      el.style.setProperty("--ty", "0deg")
    }
    host.addEventListener("pointermove", onMove, { passive: true })
    host.addEventListener("pointerleave", onLeave)
    return () => {
      host.removeEventListener("pointermove", onMove)
      host.removeEventListener("pointerleave", onLeave)
      cancelAnimationFrame(frame)
    }
  }, [hostRef])

  // Idle cycle until the first interaction.
  useEffect(() => {
    if (touched) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => {
      if (stack.current?.getAttribute("data-live") !== "true") return
      setActive((current) => (current === null ? 0 : (current + 1) % count))
    }, 2600)
    return () => window.clearInterval(timer)
  }, [touched, count, stack])

  const pick = (index: number | null) => {
    setTouched(true)
    setActive(index)
  }

  return (
    <div>
      <div
        ref={stack}
        className="hs"
        data-active={active === null ? undefined : "true"}
        onPointerLeave={(event) => event.pointerType === "mouse" && pick(null)}
      >
        <div className="hs-drift">
          <div ref={tilt} className="hs-tilt">
            {hero.domains.map((domain, index) => (
              <div
                key={domain.href}
                className="hs-layer"
                data-on={active === index ? "true" : undefined}
                style={{ "--i": 1 - index } as CSSProperties}
                onPointerEnter={(event) => event.pointerType === "mouse" && pick(index)}
                onClick={() => pick(index)}
              >
                <LayerArt kind={domain.layer} index={index} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="proto-meta mb-2 flex items-baseline justify-between text-muted-foreground">
        <span className="text-accent">{hero.domainsLabel}</span>
        <span>{pad(count)}</span>
      </div>
      <ul className="border-t border-border bg-background">
        {hero.domains.map((domain, index) => (
          <li key={domain.href} className="border-b border-border">
            <a
              href={domain.href}
              className="proto-row flex min-h-12 items-center gap-3 px-3 py-2.5"
              data-on={active === index ? "true" : undefined}
              onPointerEnter={(event) => event.pointerType === "mouse" && pick(index)}
              onPointerLeave={(event) => event.pointerType === "mouse" && pick(null)}
              onFocus={() => pick(index)}
              onBlur={() => pick(null)}
            >
              <span className="proto-row__n font-mono text-xs">{pad(index + 1)}</span>
              <span className="min-w-0 flex-1 text-base font-medium leading-snug text-foreground">
                {domain.label}
              </span>
              <span className="font-mono text-xs text-muted-foreground">{domain.project}</span>
              <span aria-hidden="true" className="proto-row__arrow">
                →
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ProtoHero() {
  const ref = useRef<HTMLElement>(null)

  return (
    <section
      ref={ref}
      className="relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-center overflow-hidden px-4 py-10 sm:px-6 md:px-12 lg:px-24"
    >
      <GridBackdrop hostRef={ref} />

      <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <h1 className="proto-display">
            {hero.name.map((line, i) => (
              <span key={line} className="proto-line">
                <span style={d(i * 90)}>{line}</span>
              </span>
            ))}
          </h1>

          <div className="proto-enter mt-6 flex flex-wrap items-center gap-x-5 gap-y-3" style={d(220)}>
            <div className="relative inline-block">
              <div className="absolute inset-0 translate-x-1 translate-y-1 border border-accent/30" />
              <div className="relative border border-border bg-surface px-4 py-2.5 sm:px-5">
                <span className="block text-lg tracking-wide sm:text-xl">{hero.role}</span>
              </div>
            </div>
            <span className="proto-meta text-muted-foreground">{hero.location}</span>
          </div>

          <p
            className="proto-enter mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={d(320)}
          >
            {hero.description}
          </p>

          <div className="proto-enter mt-7 flex flex-wrap gap-3" style={d(380)}>
            <ButtonLink href="#projects">{hero.seeWork}</ButtonLink>
            <ButtonLink href="#contact" variant="ghost" arrow={false}>
              {hero.contact}
            </ButtonLink>
          </div>
        </div>

        <div className="proto-enter lg:col-span-5" style={d(300)}>
          <LayerStack hostRef={ref} />
        </div>
      </div>

      <dl
        className="proto-enter relative mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-5 lg:grid-cols-4"
        style={d(440)}
      >
        <div>
          <dt className="proto-meta mb-1.5 text-accent">{hero.experienceLabel}</dt>
          <dd className="font-mono text-xs leading-relaxed text-foreground">{hero.employers.join(", ")}</dd>
        </div>
        {hero.stack.map((row) => (
          <div key={row.layer}>
            <dt className="proto-meta mb-1.5 text-accent">{row.layer}</dt>
            <dd className="font-mono text-xs leading-relaxed text-foreground">{row.items}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
