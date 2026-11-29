"use client"

import { useEffect, useRef } from "react"

// Counts up to `value` once, when scrolled into view. The final value is in
// the server HTML, so it is correct without JavaScript and with reduced
// motion. Width is reserved in `ch` with tabular figures, so nothing shifts.
//
// Pattern: Magic UI NumberTicker (MIT). Rewritten with requestAnimationFrame
// and a fixed ease-out instead of a motion spring.
export function NumberTicker({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (el.getBoundingClientRect().top < window.innerHeight) return

    let frame = 0
    el.textContent = "0"
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const duration = 900
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - t, 4)
          el.textContent = String(Math.round(value * eased))
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.6 }
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      el.textContent = String(value)
    }
  }, [value])

  return (
    <span
      ref={ref}
      className={className}
      style={{
        display: "inline-block",
        minWidth: `${String(value).length}ch`,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {value}
    </span>
  )
}
