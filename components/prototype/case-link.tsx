"use client"

import { useRouter } from "next/navigation"
import { useEffect, type MouseEvent, type ReactNode } from "react"
import { ButtonLink } from "./controls"

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void | Promise<void>) => { finished: Promise<void> }
}

const NAME = "proto-case-title"

// Polls on a timer, not requestAnimationFrame: rendering is paused while a
// view transition waits for its update callback, so rAF would never fire.
function waitFor(test: () => boolean, timeout: number) {
  return new Promise<void>((resolve) => {
    const started = performance.now()
    const check = () => {
      if (test() || performance.now() - started > timeout) resolve()
      else window.setTimeout(check, 16)
    }
    check()
  })
}

// Link to the case study with a shared-element transition: the element
// matched by `from` (the card title) morphs into the case study's h1.
//
// It is done from this side only. The case study page is not edited, so its
// h1 is given the same view-transition-name here, once the route has
// rendered and before the browser takes the "new" snapshot; the name is
// removed again when the transition ends. Without the View Transitions API,
// with reduced motion, or on a modified click, it is an ordinary link.
export function CaseLink({ href, from, children }: { href: string; from: string; children: ReactNode }) {
  const router = useRouter()

  // The browser gives the update callback about four seconds, so the route
  // is fetched ahead of the click.
  useEffect(() => {
    router.prefetch(href)
  }, [router, href])

  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    const doc = document as ViewTransitionDocument
    if (!doc.startViewTransition) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const source = document.querySelector<HTMLElement>(from)
    if (!source) return
    event.preventDefault()
    source.style.viewTransitionName = NAME

    let target: HTMLElement | null = null
    const transition = doc.startViewTransition(async () => {
      router.push(href)
      await waitFor(() => {
        if (window.location.pathname !== href) return false
        target = document.querySelector<HTMLElement>("main h1")
        return target !== null && !target.closest(".proto")
      }, 2500)
      source.style.viewTransitionName = ""
      if (target) target.style.viewTransitionName = NAME
    })
    void transition.finished.finally(() => {
      source.style.viewTransitionName = ""
      if (target) target.style.viewTransitionName = ""
    })
  }

  return (
    <ButtonLink href={href} onClick={onClick}>
      {children}
    </ButtonLink>
  )
}
