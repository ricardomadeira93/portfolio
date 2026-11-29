"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import { cn } from "@/lib/utils"
import { hero, projects } from "./content"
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

type Variant = "work" | "panel" | "type"

const variants: { id: Variant; label: string }[] = [
  { id: "work", label: "A · Work" },
  { id: "panel", label: "B · Panel" },
  { id: "type", label: "C · Type" },
]

const shotProjects = projects.filter((project) => project.shots && project.shots.length > 0)
const hostOf = (url?: string) => (url ? new URL(url).host : "")

// Option A: the real sites, fanned out in browser frames. The front one is
// the selected project; the tabs underneath (or a click on a frame behind)
// bring another forward. Each tab links on to that project's section.
function WorkStack() {
  const [front, setFront] = useState(0)
  const count = shotProjects.length

  return (
    <div>
      <div className="hero-fan">
        {shotProjects.map((project, index) => {
          const rank = (index - front + count) % count
          const shot = project.shots![0]
          return (
            <figure
              key={project.id}
              className="proto-shot hero-fan__card"
              data-rank={rank}
              onClick={() => rank !== 0 && setFront(index)}
            >
              <div className="proto-shot__bar font-mono">
                <span className="proto-shot__dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="truncate">{hostOf(project.url)}</span>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shot.src} alt={shot.alt} width={1600} height={1000} className="block h-auto w-full" />
            </figure>
          )
        })}
      </div>

      <ul className="mt-5 grid grid-cols-3 border-t border-border">
        {shotProjects.map((project, index) => (
          <li key={project.id} className="border-b border-border">
            <a
              href={`#project-${project.id}`}
              className="proto-row flex min-h-12 flex-col justify-center gap-0.5 px-3 py-2.5"
              data-on={front === index ? "true" : undefined}
              onPointerEnter={(event) => event.pointerType === "mouse" && setFront(index)}
              onFocus={() => setFront(index)}
            >
              <span className="text-sm font-medium leading-snug text-foreground">{project.title}</span>
              <span className="font-mono text-[11px] leading-snug text-muted-foreground">{project.subtitle}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

function DomainRows() {
  return (
    <ul>
      {hero.domains.map((domain, index) => (
        <li key={domain.href} className="border-b border-border last:border-b-0">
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

// Option B: the plain panel from the first prototype. Domains link to their
// project, stack underneath.
function FactsPanel() {
  return (
    <div className="relative">
      <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 border border-accent/30" aria-hidden="true" />
      <div className="relative border border-border bg-surface">
        <div className="proto-meta flex items-baseline justify-between border-b border-border px-4 py-3 text-muted-foreground">
          <span className="text-accent">{hero.domainsLabel}</span>
          <span>{pad(hero.domains.length)}</span>
        </div>
        <DomainRows />
        <div className="border-t border-border px-4 py-4">
          <div className="proto-meta mb-3 text-accent">{hero.stackLabel}</div>
          <dl className="space-y-2">
            {hero.stack.map((row) => (
              <div key={row.layer} className="grid grid-cols-[6rem_1fr] gap-3 font-mono text-xs">
                <dt className="text-muted-foreground">{row.layer}</dt>
                <dd className="text-foreground">{row.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}

export function ProtoHero() {
  const ref = useRef<HTMLElement>(null)
  const [variant, setVariant] = useState<Variant>("work")
  const typeOnly = variant === "type"

  return (
    <section
      ref={ref}
      className="relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-center overflow-hidden px-4 py-10 sm:px-6 md:px-12 lg:px-24"
    >
      <GridBackdrop hostRef={ref} />

      {/* Prototype-only control for comparing the three hero options. */}
      <div className="relative mb-8 flex flex-wrap items-center gap-3">
        <span className="proto-meta text-muted-foreground">Hero option</span>
        <div className="flex border border-border bg-background" role="group" aria-label="Hero option">
          {variants.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={variant === option.id}
              onClick={() => setVariant(option.id)}
              className={cn(
                "proto-meta min-h-9 border-r border-border px-3 last:border-r-0",
                variant === option.id ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className={typeOnly ? "lg:col-span-12" : variant === "work" ? "lg:col-span-6" : "lg:col-span-7"}>
          <h1 className={cn("proto-display", variant === "work" && "proto-display--tight")}>
            {hero.name.map((line, i) => (
              <span key={line} className={cn("proto-line", typeOnly && "lg:!inline-block lg:mr-[0.25em]")}>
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
            className={cn(
              "proto-enter mt-7 text-base leading-relaxed text-muted-foreground sm:text-lg",
              typeOnly ? "max-w-2xl" : "max-w-xl"
            )}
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

        {variant === "work" && (
          <div className="lg:col-span-6">
            <WorkStack />
          </div>
        )}
        {variant === "panel" && (
          <div className="lg:col-span-5">
            <FactsPanel />
          </div>
        )}
      </div>

      {typeOnly && (
        <div className="relative mt-10 border-t border-border bg-background">
          <div className="grid grid-cols-1 lg:grid-cols-3 lg:[&>ul]:contents">
            <DomainRows />
          </div>
        </div>
      )}

      <dl className="proto-enter relative mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-5 lg:grid-cols-4" style={d(440)}>
        <div>
          <dt className="proto-meta mb-1.5 text-accent">{hero.experienceLabel}</dt>
          <dd className="font-mono text-xs leading-relaxed text-foreground">{hero.employers.join(", ")}</dd>
        </div>
        {variant !== "panel" &&
          hero.stack.map((row) => (
            <div key={row.layer}>
              <dt className="proto-meta mb-1.5 text-accent">{row.layer}</dt>
              <dd className="font-mono text-xs leading-relaxed text-foreground">{row.items}</dd>
            </div>
          ))}
      </dl>
    </section>
  )
}
