"use client"

import Link from "next/link"
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react"
import { cn } from "@/lib/utils"

const isExternal = (href: string) => href.startsWith("http")

function Arrow({ external }: { external: boolean }) {
  return (
    <span aria-hidden="true" className={cn("proto-btn__arrow", external && "proto-btn__arrow--out")}>
      {external ? "↗" : "→"}
    </span>
  )
}

// Button-styled link. Hover: a fill wipes in from the left and the arrow
// nudges. Press: scales to 0.97 (Rauno Freiberg's Web Interface Guidelines:
// scale on press proportional to the trigger, interactions under 200ms).
export function ButtonLink({
  href,
  variant = "primary",
  children,
  arrow = true,
  onClick,
}: {
  href: string
  variant?: "primary" | "ghost"
  children: ReactNode
  arrow?: boolean
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void
}) {
  const external = isExternal(href)
  const className = cn("proto-btn", variant === "primary" ? "proto-btn--primary" : "proto-btn--ghost")
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <Arrow external={external} />}
    </>
  )

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {inner}
      </a>
    )
  }
  if (href.startsWith("#")) {
    return (
      <a href={href} className={className}>
        {inner}
      </a>
    )
  }
  return (
    <Link href={href} className={className} onClick={onClick}>
      {inner}
    </Link>
  )
}

// Inline link. A hairline is always there, so it reads as a link on touch;
// the accent underline draws over it on hover.
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const external = isExternal(href)
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="proto-link text-base"
    >
      <span>{children}</span>
      <Arrow external={external} />
    </a>
  )
}

export function Tag({ children }: { children: ReactNode }) {
  return <li className="proto-tag font-mono">{children}</li>
}

// Copies `value` and confirms in place: the icon turns into a drawn check and
// the label changes for 1.6s. Feedback sits on its trigger, not in a toast.
export function CopyButton({
  value,
  label,
  copiedLabel,
}: {
  value: string
  label: string
  copiedLabel: string
}) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
  }, [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      return
    }
    setCopied(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1600)
  }

  return (
    <button
      type="button"
      onClick={copy}
      data-copied={copied}
      className="proto-btn proto-btn--ghost proto-copy"
    >
      <span className="proto-copy__icon" aria-hidden="true">
        <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.25" className="proto-copy__idle">
          <rect x="4.5" y="4.5" width="8" height="8" />
          <path d="M9.5 4.5 V1.5 H1.5 V9.5 H4.5" />
        </svg>
        <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" className="proto-copy__done">
          <path d="M2 7.5 L5.5 11 L12 3.5" pathLength={1} />
        </svg>
      </span>
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </button>
  )
}
