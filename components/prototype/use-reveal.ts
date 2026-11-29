"use client"

import { useLayoutEffect, useRef } from "react"

// Scroll reveal without React state. The element is fully visible in the
// server HTML. After hydration, and only when motion is allowed, an element
// that is still below the fold is put in a "pre" state, then switched to "in"
// by an IntersectionObserver. Elements already on screen are left alone, so
// nothing visible ever blinks out. With `live`, data-live tracks whether the
// element is on screen so looping animations can pause off screen.
//
// Pattern: Motion Primitives InView / Magic UI BlurFade (both MIT), rewritten
// on IntersectionObserver and CSS so it needs no animation library.
export function useReveal<T extends Element>(options: { live?: boolean } = {}) {
  const ref = useRef<T>(null)
  const live = options.live ?? false

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    if (el.getBoundingClientRect().top > window.innerHeight * 0.95) {
      el.setAttribute("data-state", "pre")
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (el.getAttribute("data-state") === "pre") el.setAttribute("data-state", "in")
          if (live) el.setAttribute("data-live", "true")
          else observer.disconnect()
        } else if (live) {
          el.removeAttribute("data-live")
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [live])

  return ref
}
