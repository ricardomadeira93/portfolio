"use client"

import { useRef, type PointerEvent } from "react"
import { cn } from "@/lib/utils"
import { projectsSection, type ProtoProject } from "./content"
import { ButtonLink, Tag } from "./controls"
import { NumberTicker } from "./number-ticker"
import { Reveal } from "./reveal"
import { ProjectVisual } from "./visuals"

// Project card: a diagram panel beside the text, a border and a soft wash
// that follow the pointer, and the site's offset border behind it.
//
// The pointer spotlight follows Magic UI's MagicCard and Motion Primitives'
// Spotlight (both MIT). Here it is two CSS radial gradients driven by custom
// properties written straight to the element, with no React state and no
// animation library. Everything the card says is visible without hovering.
export function ProjectCard({
  project,
  index,
  flip = false,
}: {
  project: ProtoProject
  index: number
  flip?: boolean
}) {
  const card = useRef<HTMLElement>(null)

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return
    const el = card.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`)
    el.style.setProperty("--my", `${event.clientY - rect.top}px`)
  }

  return (
    <Reveal>
      <div className="proto-card-wrap" id={`project-${project.id}`} style={{ scrollMarginTop: "5rem" }}>
        <div className="proto-card-offset" aria-hidden="true" />
        <article
          ref={card}
          onPointerMove={onPointerMove}
          className="proto-card border border-border bg-surface"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div
              className={cn(
                "proto-visual flex items-center border-b border-border px-2 py-6 sm:p-8 lg:col-span-5 lg:border-b-0",
                flip ? "lg:order-2 lg:border-l" : "lg:border-r"
              )}
            >
              <ProjectVisual kind={project.visual} label={project.visualLabel} />
            </div>

            <div className="lg:col-span-7">
              <header className="border-b border-border p-5 sm:p-6 lg:p-8">
                <div className="mb-4 flex items-baseline justify-between gap-4 font-mono text-xs text-muted-foreground">
                  <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
                  {project.meta && <span className="text-right">{project.meta}</span>}
                </div>
                <h3 className="text-2xl font-medium tracking-tight md:text-3xl">{project.title}</h3>
                <p className="mt-1 text-base text-muted-foreground">{project.subtitle}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </ul>
              </header>

              <div className="p-5 sm:p-6 lg:p-8">
                <ul className="mb-5 space-y-2">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-3 text-base font-medium leading-snug text-foreground">
                      <span aria-hidden="true" className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-base leading-relaxed text-muted-foreground">{project.description}</p>

                {project.stats && (
                  <dl className="mt-6 grid grid-cols-3 border border-border">
                    {project.stats.map((stat, i) => (
                      <div
                        key={stat.label}
                        className={cn("flex flex-col-reverse px-3 py-3 sm:px-4", i > 0 && "border-l border-border")}
                      >
                        <dt className="mt-1 font-mono text-[11px] leading-tight text-muted-foreground">
                          {stat.label}
                        </dt>
                        <dd className="font-mono text-2xl font-medium text-foreground sm:text-3xl">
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
                      <span className="ml-2 font-mono text-xs text-muted-foreground">
                        {String(project.details.length).padStart(2, "0")}
                      </span>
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
                      <ButtonLink href={project.caseHref}>{projectsSection.caseStudy}</ButtonLink>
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
        </article>
      </div>
    </Reveal>
  )
}
