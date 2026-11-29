"use client"

import { useReveal } from "./use-reveal"

// Section opener: mono index and label, a hairline that draws across, and the
// title rising out of a clipped line. Where the browser has scroll-driven
// animations, the accent segment on the hairline travels as the heading
// crosses the viewport.
export function SectionHeading({
  index,
  label,
  title,
  meta,
}: {
  index: string
  label: string
  title: string
  meta?: string
}) {
  const ref = useReveal<HTMLElement>()

  return (
    <header ref={ref} className="proto-heading mb-12 md:mb-16">
      <div className="proto-heading__meta proto-meta flex items-baseline justify-between gap-4 text-muted-foreground">
        <span>
          <span className="text-accent">{index}</span>
          <span className="mx-2 text-border-strong">/</span>
          <span>{label}</span>
        </span>
        {meta && <span>{meta}</span>}
      </div>
      <div className="mt-3 overflow-hidden">
        <div className="proto-rule">
          <div className="proto-rule__accent" />
        </div>
      </div>
      <h2 className="proto-title mt-8">
        <span className="proto-line">
          <span>{title}</span>
        </span>
      </h2>
    </header>
  )
}
