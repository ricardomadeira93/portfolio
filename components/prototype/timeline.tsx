"use client"

import type { CSSProperties } from "react"
import { experience } from "./content"
import { SectionHeading } from "./section-heading"
import { useReveal } from "./use-reveal"

const months = experience.axisYears * 12
const pct = (m: number) => `${(m / months) * 100}%`

// Employers on a shared time axis. Only the dates already on the site are
// used. Where a month is not given (Betacode's start), that stretch is
// hatched instead of drawn solid, and the dates are always written out next
// to the bar, so the picture never says more than the text.
export function Timeline() {
  const ref = useReveal<HTMLDivElement>()
  const years = Array.from({ length: experience.axisYears }, (_, i) => experience.axisStart + i)

  return (
    <section
      id="experience"
      className="scroll-mt-14 border-t border-border px-4 py-20 sm:px-6 md:px-12 md:py-28 lg:px-24"
    >
      <SectionHeading index="02" label={experience.label} title={experience.title} />

      <div ref={ref} className="proto-timeline">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="hidden lg:col-span-4 lg:block" />
          <div className="proto-meta relative grid grid-cols-4 border-b border-border pb-2 text-muted-foreground lg:col-span-8" aria-hidden="true">
            {years.map((year) => (
              <span key={year} className="border-l border-border pl-2">
                {year}
              </span>
            ))}
          </div>
        </div>

        <ol>
          {experience.items.map((item, i) => (
            <li key={item.name} className="border-b border-border py-5 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8">
              <div className="lg:col-span-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 lg:block">
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{item.name}</h3>
                  <p className="proto-meta text-muted-foreground lg:mt-1.5">{item.dates}</p>
                </div>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">{item.note}</p>
              </div>
              <div className="proto-timeline__lane relative mt-4 h-7 lg:col-span-8 lg:mt-0" aria-hidden="true">
                {item.approxStart !== undefined && (
                  <span
                    className="proto-timeline__bar proto-timeline__bar--approx"
                    style={{ left: pct(item.approxStart), width: pct(item.start - item.approxStart), "--d": `${i * 120}ms` } as CSSProperties}
                  />
                )}
                <span
                  className="proto-timeline__bar"
                  data-open={item.open ? "true" : undefined}
                  style={{ left: pct(item.start), width: pct(item.end - item.start), "--d": `${i * 120 + 80}ms` } as CSSProperties}
                />
              </div>
            </li>
          ))}
        </ol>
        <p className="proto-meta mt-4 flex items-center gap-2 text-muted-foreground">
          <span className="proto-timeline__bar--approx inline-block h-3 w-6" aria-hidden="true" />
          {experience.approxNote}
        </p>
      </div>
    </section>
  )
}
