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
      <div className="proto-heading__meta flex items-baseline justify-between gap-4 font-mono text-xs tracking-widest text-muted-foreground">
        <span>
          <span className="text-accent">{index}</span>
          <span className="mx-2 text-border-strong">/</span>
          <span className="uppercase">{label}</span>
        </span>
        {meta && <span>{meta}</span>}
      </div>
      <div className="mt-3 overflow-hidden">
        <div className="proto-rule">
          <div className="proto-rule__accent" />
        </div>
      </div>
      <h2 className="mt-8 text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl">
        <span className="proto-line">
          <span>{title}</span>
        </span>
      </h2>
    </header>
  )
}
