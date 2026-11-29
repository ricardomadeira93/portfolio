"use client"

import { useEffect, useRef, type CSSProperties } from "react"
import { hero } from "./content"
import { ButtonLink } from "./controls"
import { Glyph } from "./visuals"

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties
const CELL = 24
const PATCH = 432

// Dot grid behind the hero. A patch of accent dots follows the pointer in
// whole grid steps, so only a transform changes and the dots never drift off
// the grid. On touch and with reduced motion the patch stays where it starts.
// Idea from the cursor-reactive grid backgrounds in Magic UI and React Bits,
// reduced to two CSS backgrounds instead of a canvas.
function GridBackdrop({ hostRef }: { hostRef: React.RefObject<HTMLElement | null> }) {
  const hot = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    const el = hot.current
    if (!host || !el) return

    const place = (x: number, y: number) => {
      const gx = Math.round((x - PATCH / 2) / CELL) * CELL
      const gy = Math.round((y - PATCH / 2) / CELL) * CELL
      el.style.setProperty("--gx", `${gx}px`)
      el.style.setProperty("--gy", `${gy}px`)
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

export function ProtoHero() {
  const ref = useRef<HTMLElement>(null)

  return (
    <section
      ref={ref}
      className="relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-center overflow-hidden px-4 py-16 sm:px-6 md:px-12 lg:px-24"
    >
      <GridBackdrop hostRef={ref} />

      <div className="relative grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <h1 className="text-[clamp(3rem,8.5vw,6.5rem)] font-semibold leading-[0.95] tracking-tight">
            {hero.name.map((line, i) => (
              <span key={line} className="proto-line">
                <span style={d(i * 90)}>{line}</span>
              </span>
            ))}
          </h1>

          <div className="proto-enter relative mt-6 inline-block max-w-full" style={d(220)}>
            <div className="absolute inset-0 translate-x-1 translate-y-1 border border-accent/30" />
            <div className="relative border border-border bg-surface px-4 py-3 sm:px-6">
              <span className="block text-lg font-light tracking-wide sm:text-xl md:text-2xl">
                {hero.role}
              </span>
            </div>
          </div>
          <p className="proto-enter mt-4 text-base text-muted-foreground" style={d(260)}>
            {hero.location}
          </p>

          <p
            className="proto-enter mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={d(320)}
          >
            {hero.description}
          </p>

          <div className="proto-enter mt-8 flex flex-wrap gap-3" style={d(380)}>
            <ButtonLink href="#projects">{hero.seeWork}</ButtonLink>
            <ButtonLink href="#contact" variant="ghost" arrow={false}>
              {hero.contact}
            </ButtonLink>
          </div>

          <div className="proto-enter mt-10 flex flex-wrap items-baseline gap-x-6 gap-y-2" style={d(440)}>
            <span className="font-mono text-[10px] tracking-widest text-accent">
              {hero.experienceLabel}
            </span>
            <ul className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs text-muted-foreground">
              {hero.employers.map((employer) => (
                <li key={employer}>{employer}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="proto-enter lg:col-span-5" style={d(300)}>
          <div className="relative">
            <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 border border-accent/25" />
            <div className="relative border border-border bg-surface">
              <div className="flex items-baseline justify-between border-b border-border px-4 py-3 font-mono text-[10px] tracking-widest sm:px-5">
                <span className="text-accent">{hero.domainsLabel}</span>
                <span className="text-muted-foreground">
                  {String(hero.domains.length).padStart(2, "0")}
                </span>
              </div>
              <ul>
                {hero.domains.map((domain) => (
                  <li key={domain.href} className="border-b border-border">
                    <a
                      href={domain.href}
                      className="proto-row flex items-center gap-4 px-4 py-4 sm:px-5"
                    >
                      <Glyph kind={domain.glyph} />
                      <span className="min-w-0 flex-1">
                        <span className="block text-base font-medium leading-snug text-foreground">
                          {domain.label}
                        </span>
                        <span className="mt-0.5 block font-mono text-xs text-muted-foreground">
                          {domain.project}
                        </span>
                      </span>
                      <span aria-hidden="true" className="proto-row__arrow">
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="px-4 py-4 sm:px-5">
                <div className="mb-3 font-mono text-[10px] tracking-widest text-accent">
                  {hero.stackLabel}
                </div>
                <dl className="space-y-2">
                  {hero.stack.map((row) => (
                    <div key={row.layer} className="grid grid-cols-[5.5rem_1fr] gap-3 font-mono text-xs">
                      <dt className="text-muted-foreground">{row.layer}</dt>
                      <dd className="text-foreground">{row.items}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
