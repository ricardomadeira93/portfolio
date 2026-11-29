"use client"

import { useEffect, useRef, type CSSProperties } from "react"
import { hero } from "./content"
import { ButtonLink } from "./controls"

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties
const pad = (n: number) => String(n).padStart(2, "0")
const CELL = 24
const PATCH = 432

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

function DomainRows() {
  return (
    <ul className="grid grid-cols-1 lg:grid-cols-3">
      {hero.domains.map((domain, index) => (
        <li key={domain.href} className="border-b border-border lg:border-r lg:last:border-r-0">
          <a href={domain.href} className="proto-row flex min-h-12 items-center gap-3 px-4 py-3">
            <span className="proto-row__n font-mono text-xs">{pad(index + 1)}</span>
            <span className="min-w-0 flex-1 text-base font-medium leading-snug text-foreground">{domain.label}</span>
            <span className="font-mono text-xs text-muted-foreground">{domain.project}</span>
            <span aria-hidden="true" className="proto-row__arrow">
              →
            </span>
          </a>
        </li>
      ))}
    </ul>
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

      <div className="relative">
        <h1 className="proto-display">
          {hero.name.map((line, i) => (
            <span key={line} className="proto-line lg:mr-[0.25em] lg:!inline-block">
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
          className="proto-enter mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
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

      <div className="proto-enter relative mt-10 border-t border-border bg-background" style={d(420)}>
        <DomainRows />
      </div>

      <dl
        className="proto-enter relative mt-8 grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-4"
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
