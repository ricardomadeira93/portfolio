"use client"

import { useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react"
import { cn } from "@/lib/utils"
import { CaseLink } from "./case-link"
import { projectsSection, type ProtoProject } from "./content"
import { ButtonLink, Tag } from "./controls"
import { ProjectDiagram } from "./diagrams"
import { NumberTicker } from "./number-ticker"

// Pinning is only used where it fits: a wide and tall enough viewport and no
// reduced-motion preference. Everywhere else the row is a plain card with the
// diagram in its resting state, and the steps can be tapped.
const PIN_QUERY =
  "(min-width: 1024px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)"

const pad = (n: number) => String(n).padStart(2, "0")

// One project. On desktop the top part (diagram, title, steps) is sticky
// while a taller track scrolls behind it; scroll position picks the diagram
// step. The rest of the copy follows underneath in normal flow, so nothing is
// hidden or height-limited.
//
// The pointer spotlight follows Magic UI's MagicCard and Motion Primitives'
// Spotlight, done as CSS gradients driven by custom properties.
export function ProjectRow({
  project,
  index,
  flip = false,
}: {
  project: ProtoProject
  index: number
  flip?: boolean
}) {
  const root = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLElement>(null)
  // A row is a sequence of frames: the screenshots first (where the project
  // has a public site), then the diagram steps.
  const shots = project.shots ?? []
  const shotCount = shots.length
  const count = shotCount + project.steps.length
  // null: not pinned. Otherwise the frame the scroll position is on.
  const [scrollStep, setScrollStep] = useState<number | null>(null)
  // A frame (or the diagram at rest) picked by tapping, when not pinned.
  const [picked, setPicked] = useState<number | "diagram" | null>(null)

  useLayoutEffect(() => {
    const rootEl = root.current
    const trackEl = track.current
    const stageEl = stage.current
    if (!rootEl || !trackEl || !stageEl) return

    const media = window.matchMedia(PIN_QUERY)
    let frame = 0
    let near = false

    const measure = () => {
      frame = 0
      const rect = trackEl.getBoundingClientRect()
      const top = parseFloat(getComputedStyle(stageEl).top) || 0
      const travel = rect.height - stageEl.offsetHeight
      const progress = travel > 0 ? Math.min(1, Math.max(0, (top - rect.top) / travel)) : 0
      trackEl.style.setProperty("--p", progress.toFixed(4))
      setScrollStep(Math.min(count - 1, Math.floor(progress * count)))
    }
    const onScroll = () => {
      if (near && !frame) frame = requestAnimationFrame(measure)
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting
        if (near) onScroll()
      },
      { rootMargin: "50% 0px 50% 0px" }
    )

    const apply = () => {
      if (media.matches) {
        rootEl.setAttribute("data-pinned", "true")
        setPicked(null)
        observer.observe(trackEl)
        window.addEventListener("scroll", onScroll, { passive: true })
        window.addEventListener("resize", onScroll)
        measure()
      } else {
        rootEl.removeAttribute("data-pinned")
        observer.disconnect()
        window.removeEventListener("scroll", onScroll)
        window.removeEventListener("resize", onScroll)
        setScrollStep(null)
      }
    }
    apply()
    media.addEventListener("change", apply)
    return () => {
      media.removeEventListener("change", apply)
      observer.disconnect()
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [count])

  const pinned = scrollStep !== null
  const frame = scrollStep ?? (typeof picked === "number" ? picked : null)
  const view: "shot" | "diagram" =
    frame !== null ? (frame < shotCount ? "shot" : "diagram") : picked === "diagram" || shotCount === 0 ? "diagram" : "shot"
  const shotIndex = frame !== null && frame < shotCount ? frame : 0
  // The diagram step, or null when the diagram is at rest (everything shown).
  const step = frame !== null && frame >= shotCount ? frame - shotCount : null
  const all = step === null
  const host = project.url ? new URL(project.url).host.replace(/^www\./, "") : ""

  function choose(i: number) {
    const trackEl = track.current
    const stageEl = stage.current
    if (pinned && trackEl && stageEl) {
      const top = parseFloat(getComputedStyle(stageEl).top) || 0
      const travel = trackEl.offsetHeight - stageEl.offsetHeight
      const start = trackEl.getBoundingClientRect().top + window.scrollY - top
      window.scrollTo({ top: start + ((i + 0.5) / count) * travel, behavior: "smooth" })
    } else {
      setPicked(picked === i ? null : i)
    }
  }

  function showView(next: "shot" | "diagram") {
    if (pinned) choose(next === "shot" ? 0 : shotCount)
    else setPicked(next === "shot" ? null : "diagram")
  }

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`)
  }

  let lastGroup: string | undefined

  return (
    <div ref={root} id={`project-${project.id}`} className="proto-prow">
      <div
        ref={track}
        className="proto-track"
        style={{ "--scroll": `${count * (count > 8 ? 20 : count > 4 ? 24 : 32)}vh` } as CSSProperties}
      >
        <article ref={stage} onPointerMove={onPointerMove} className="proto-stage proto-card border border-border bg-surface">
          <div className="grid h-full grid-cols-1 lg:grid-cols-12">
            <div
              className={cn(
                "proto-visual relative flex min-h-0 items-center justify-center border-b border-border p-2 sm:p-6 lg:col-span-7 lg:border-b-0 lg:p-8",
                shotCount > 0 && "pt-16 sm:pt-16 lg:pt-16",
                flip ? "lg:order-2 lg:border-l" : "lg:border-r"
              )}
            >
              {shotCount > 0 && (
                <div className="proto-tabs font-mono" role="group" aria-label={`${project.title}: ${projectsSection.site} / ${projectsSection.diagram}`}>
                  <button type="button" aria-pressed={view === "shot"} onClick={() => showView("shot")}>
                    {projectsSection.site}
                  </button>
                  <button type="button" aria-pressed={view === "diagram"} onClick={() => showView("diagram")}>
                    {projectsSection.diagram}
                  </button>
                </div>
              )}
              <div className="proto-layers">
                {shotCount > 0 && (
                  <figure className="proto-shot" data-show={view === "shot" ? "true" : undefined} aria-hidden={view !== "shot"}>
                    <div className="proto-shot__bar font-mono">
                      <span className="proto-shot__dots" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="truncate">{host}</span>
                    </div>
                    <div className="proto-shot__view">
                      {shots.map((shot, i) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          key={shot.src}
                          src={shot.src}
                          alt={shot.alt}
                          width={1600}
                          height={1000}
                          loading="lazy"
                          decoding="async"
                          data-on={i === shotIndex ? "true" : undefined}
                          aria-hidden={i !== shotIndex}
                        />
                      ))}
                    </div>
                  </figure>
                )}
                <div className="proto-diagram" data-show={view === "diagram" ? "true" : undefined} aria-hidden={view !== "diagram"}>
                  <ProjectDiagram kind={project.visual} label={project.visualLabel} step={step ?? 0} all={all} />
                </div>
              </div>
            </div>

            <div className="flex min-h-0 flex-col p-5 sm:p-6 lg:col-span-5 lg:p-8">
              <div className="proto-meta flex items-baseline justify-between gap-4 text-muted-foreground">
                <span className="text-accent">{pad(index + 1)}</span>
                {project.meta && <span className="text-right">{project.meta}</span>}
              </div>
              <h3 className="proto-h3 mt-4" data-vt-title>
                {project.title}
              </h3>
              <p className="mt-2 text-base text-muted-foreground lg:text-lg">{project.subtitle}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </ul>

              <ol className="proto-steps mt-6 lg:mt-auto lg:pt-6">
                {shotCount > 0 && (
                  <li>
                    <div className="proto-meta mb-1.5 text-muted-foreground">{projectsSection.site}</div>
                    <div className="mb-3 flex flex-wrap gap-2">
                      {shots.map((shot, i) => (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => choose(i)}
                          aria-pressed={view === "shot" && shotIndex === i}
                          className="proto-chip font-mono"
                        >
                          {shot.label}
                        </button>
                      ))}
                    </div>
                  </li>
                )}
                {project.steps.map((item, i) => {
                  const group = item.group ?? (shotCount > 0 ? projectsSection.diagram : undefined)
                  const heading = group !== lastGroup ? group : undefined
                  lastGroup = group
                  const state =
                    !pinned && frame === null
                      ? "rest"
                      : step === null
                        ? "next"
                        : i === step
                          ? "current"
                          : i < step
                            ? "done"
                            : "next"
                  return (
                    <li key={`${item.group ?? ""}${item.text}`}>
                      {heading && (
                        <div className={cn("proto-meta mb-1 text-muted-foreground", i > 0 && "mt-3")}>{heading}</div>
                      )}
                      <button
                        type="button"
                        onClick={() => choose(i + shotCount)}
                        data-state={state}
                        aria-current={state === "current" ? "step" : undefined}
                        className="proto-step"
                      >
                        <span className="proto-step__n font-mono">{pad(i + 1)}</span>
                        <span>{item.text}</span>
                      </button>
                    </li>
                  )
                })}
              </ol>
            </div>
          </div>
          <div className="proto-progress" aria-hidden="true" />
        </article>
      </div>

      <div className="proto-rest border border-t-0 border-border bg-surface">
        <div className="grid grid-cols-1 gap-8 p-5 sm:p-6 lg:grid-cols-12 lg:gap-12 lg:p-8">
          <ul className="space-y-3 lg:col-span-5">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-3 text-base font-medium leading-snug text-foreground">
                <span aria-hidden="true" className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="lg:col-span-7">
            <p className="text-base leading-relaxed text-muted-foreground">{project.description}</p>

            {project.stats && (
              <dl className="mt-6 grid grid-cols-3 border border-border">
                {project.stats.map((stat, i) => (
                  <div
                    key={stat.label}
                    className={cn("flex flex-col-reverse px-3 py-3 sm:px-4", i > 0 && "border-l border-border")}
                  >
                    <dt className="mt-1 font-mono text-xs leading-tight text-muted-foreground">{stat.label}</dt>
                    <dd className="font-mono text-2xl font-medium text-foreground sm:text-4xl">
                      <NumberTicker value={stat.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            <details className="proto-details mt-6 border-t border-border">
              <summary className="flex min-h-11 items-center justify-between gap-4 py-3 text-sm font-medium text-foreground">
                <span>
                  {projectsSection.details}
                  <span className="ml-2 font-mono text-xs text-muted-foreground">{pad(project.details.length)}</span>
                </span>
                <span aria-hidden="true" className="proto-details__mark font-mono text-lg leading-none text-accent">
                  +
                </span>
              </summary>
              <dl className="proto-details__body grid grid-cols-1 gap-x-6 gap-y-4 pb-2 pt-2 sm:grid-cols-2">
                {project.details.map((detail) => (
                  <div key={detail.label}>
                    <dt className="mb-1 text-sm font-medium text-foreground">{detail.label}</dt>
                    <dd className="text-sm leading-relaxed text-muted-foreground">{detail.value}</dd>
                  </div>
                ))}
              </dl>
            </details>

            {(project.caseHref || project.url) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.caseHref && (
                  <CaseLink href={project.caseHref} from={`#project-${project.id} [data-vt-title]`}>
                    {projectsSection.caseStudy}
                  </CaseLink>
                )}
                {project.url && (
                  <ButtonLink href={project.url} variant="ghost">
                    {projectsSection.viewProject}
                  </ButtonLink>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
