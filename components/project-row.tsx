"use client"

import Link from "next/link"
import { useState } from "react"
import type { Project, ProjectShowcase } from "@/lib/projects"
import type { SiteLanguage } from "@/lib/site"
import { cn } from "@/lib/utils"
import { ProjectDiagram } from "./project-diagrams"
import { TechName } from "./tech-logo"

export interface ProjectRowLabels {
  site: string
  diagram: string
  details: string
  caseStudy: string
  viewProject: string
}

// One project on the home page, in normal flow: nothing pins and nothing is
// driven by scroll position. At rest the visual shows the first screenshot
// (or the whole diagram when there is none) and every step is listed. A tap
// or click on a screenshot chip, a tab or a step picks that frame; picking the
// current step again returns the diagram to rest. Without JavaScript the
// screenshots and the resting diagram are all shown (see project-rows.css).
//
// Ported from components/prototype/project-row.tsx, without its scroll
// pinning.
export function ProjectRow({
  slug,
  project,
  showcase,
  highlights,
  language,
  labels,
  pageHref,
  caseHref,
  flip = false,
}: {
  slug: string
  project: Project
  showcase: ProjectShowcase
  highlights: string[]
  language: SiteLanguage
  labels: ProjectRowLabels
  pageHref: string
  caseHref?: string
  flip?: boolean
}) {
  const shots = showcase.shots ?? []
  const shotCount = shots.length
  // A frame (or the diagram at rest) picked by tapping. null is the rest state.
  const [picked, setPicked] = useState<number | "diagram" | null>(null)

  const frame = typeof picked === "number" ? picked : null
  const view: "shot" | "diagram" =
    frame !== null
      ? frame < shotCount
        ? "shot"
        : "diagram"
      : picked === "diagram" || shotCount === 0
        ? "diagram"
        : "shot"
  const shotIndex = frame !== null && frame < shotCount ? frame : 0
  // The diagram step, or null when the diagram is at rest (everything shown).
  const step = frame !== null && frame >= shotCount ? frame - shotCount : null
  const all = step === null
  const host = project.url ? new URL(project.url).host.replace(/^www\./, "") : ""

  function choose(i: number) {
    setPicked(picked === i ? null : i)
  }

  function showView(next: "shot" | "diagram") {
    setPicked(next === "shot" ? null : "diagram")
  }

  let lastGroup: string | undefined

  return (
    <div id={`project-${slug}`} className="prow">
      <article className="border border-border bg-surface">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div
            className={cn(
              "prow-visual relative flex min-h-0 items-center justify-center border-b border-border bg-background p-2 sm:p-6 lg:col-span-7 lg:border-b-0 lg:p-8",
              shotCount > 0 && "prow-visual--tabs",
              flip ? "lg:order-2 lg:border-l" : "lg:border-r"
            )}
          >
            {shotCount > 0 && (
              <div className="prow-tabs" role="group" aria-label={`${project.title}: ${showcase.standIn?.label ?? labels.site}, ${labels.diagram}`}>
                <button type="button" aria-pressed={view === "shot"} onClick={() => showView("shot")}>
                  {showcase.standIn?.label ?? labels.site}
                </button>
                <button type="button" aria-pressed={view === "diagram"} onClick={() => showView("diagram")}>
                  {labels.diagram}
                </button>
              </div>
            )}
            <div className="prow-layers">
              {shotCount > 0 && (
                <figure
                  className={cn("prow-shot", showcase.standIn && "prow-shot--stand-in")}
                  data-show={view === "shot" ? "true" : undefined}
                >
                  {!showcase.standIn && (
                    <div className="prow-shot__bar font-mono" aria-hidden="true">
                      <span className="prow-shot__dots">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="truncate">{host}</span>
                    </div>
                  )}
                  <div className="prow-shot__view">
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
                      />
                    ))}
                  </div>
                  {showcase.standIn && (
                    <figcaption className="prow-shot__credit">{showcase.standIn.credit}</figcaption>
                  )}
                </figure>
              )}
              <div className="prow-diagram" data-show={view === "diagram" ? "true" : undefined}>
                <ProjectDiagram
                  kind={showcase.diagram}
                  label={showcase.diagramLabel}
                  language={language}
                  step={step ?? 0}
                  all={all}
                />
              </div>
            </div>
          </div>

          <div className="flex min-h-0 flex-col p-5 sm:p-6 lg:col-span-5 lg:p-8">
            {project.meta && <p className="text-sm text-muted-foreground">{project.meta}</p>}
            <h3 className={cn("prow-title", project.meta && "mt-3")}>
              <Link href={pageHref} className="transition-colors duration-300 hover:text-accent">
                {project.title}
              </Link>
            </h3>
            <p className="mt-2 text-base text-muted-foreground lg:text-lg">{project.subtitle}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="border border-border px-2 py-1 font-mono text-xs text-muted-foreground"
                >
                  <TechName name={tag} />
                </li>
              ))}
            </ul>

            <ol className="prow-steps mt-6">
              {shotCount > 0 && !showcase.standIn && (
                <li className="prow-shot-picker">
                  <div className="mb-1.5 text-sm font-medium text-muted-foreground">{labels.site}</div>
                  <div className="mb-3 flex flex-wrap gap-2">
                    {shots.map((shot, i) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => choose(i)}
                        aria-pressed={view === "shot" && shotIndex === i}
                        className="prow-chip"
                      >
                        {shot.label}
                      </button>
                    ))}
                  </div>
                </li>
              )}
              {showcase.steps.map((item, i) => {
                const group = item.group ?? (shotCount > 0 && !showcase.standIn ? labels.diagram : undefined)
                const heading = group !== lastGroup ? group : undefined
                lastGroup = group
                const state =
                  frame === null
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
                      <div className={cn("mb-1 text-sm font-medium text-muted-foreground", i > 0 && "mt-3")}>
                        {heading}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => choose(i + shotCount)}
                      data-state={state}
                      aria-current={state === "current" ? "step" : undefined}
                      className="prow-step"
                    >
                      {item.text}
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </article>

      <div className="border border-t-0 border-border bg-surface">
        <div className="grid grid-cols-1 gap-8 p-5 sm:p-6 lg:grid-cols-12 lg:gap-12 lg:p-8">
          <ul className="space-y-3 lg:col-span-5">
            {highlights.map((item) => (
              <li key={item} className="flex gap-3 text-base font-medium leading-snug text-foreground">
                <span aria-hidden="true" className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="lg:col-span-7">
            <p className="text-base leading-relaxed text-muted-foreground">{project.description}</p>

            {project.details.length > 0 && (
              <details className="prow-details mt-6 border-t border-border">
                <summary className="flex min-h-11 items-center justify-between gap-4 py-3 text-sm font-medium text-foreground transition-colors duration-300 hover:text-accent">
                  <span>{labels.details}</span>
                  <span aria-hidden="true" className="prow-details__mark font-mono text-lg leading-none text-accent">
                    +
                  </span>
                </summary>
                <dl className="prow-details__body grid grid-cols-1 gap-x-6 gap-y-4 pb-2 pt-2 sm:grid-cols-2">
                  {project.details.map((detail) => (
                    <div key={detail.label}>
                      <dt className="mb-1 text-sm font-medium text-foreground">{detail.label}</dt>
                      <dd className="text-sm leading-relaxed text-muted-foreground">{detail.value}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            )}

            {(caseHref || project.url) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {caseHref && (
                  <Link
                    href={caseHref}
                    className="inline-flex min-h-11 items-center gap-2 border border-foreground px-4 py-2 text-sm text-foreground transition-colors duration-300 hover:border-accent hover:text-accent"
                  >
                    <span>{labels.caseStudy}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                )}
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 border border-border px-4 py-2 text-sm text-foreground transition-colors duration-300 hover:border-accent hover:text-accent"
                  >
                    <span>{labels.viewProject}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
