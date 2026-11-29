"use client"

import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { useEffect, useId, useMemo, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { contactLinks } from "@/lib/contact"
import { withThemeTransition } from "@/lib/theme-transition"
import { contact, experience, palette, projects, projectsSection } from "./content"

interface Command {
  id: string
  group: string
  label: string
  hint?: string
  run: () => void | "keep"
}

const email = contactLinks.find((link) => link.href.startsWith("mailto:"))?.href.replace("mailto:", "") ?? ""

function jump(id: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
  history.replaceState(null, "", `#${id}`)
}

// Command palette on a native <dialog>: showModal() gives the focus trap, the
// Escape key, the backdrop and focus return for free. Opens with Cmd/Ctrl+K
// or the visible button, so it is reachable on touch. Arrow keys move, Enter
// runs, typing filters.
export function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()
  const [query, setQuery] = useState("")
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)
  const [mac, setMac] = useState(false)
  const listId = useId()

  const commands = useMemo<Command[]>(
    () => [
      { id: "s-projects", group: palette.sections, label: projectsSection.label, run: () => jump("projects") },
      { id: "s-experience", group: palette.sections, label: experience.label, run: () => jump("experience") },
      { id: "s-contact", group: palette.sections, label: contact.label, run: () => jump("contact") },
      ...projects.map((project) => ({
        id: `p-${project.id}`,
        group: palette.projects,
        label: project.title,
        hint: project.subtitle,
        run: () => jump(`project-${project.id}`),
      })),
      {
        id: "a-case",
        group: palette.actions,
        label: projectsSection.caseStudy,
        run: () => router.push("/case-studies/payment-retries"),
      },
      {
        id: "a-copy",
        group: palette.actions,
        label: copied ? contact.copied : contact.copyEmail,
        hint: email,
        run: () => {
          // Confirm in place, then close. If the clipboard is not available
          // the palette just closes; the address is printed in the contact block.
          navigator.clipboard.writeText(email).then(
            () => {
              setCopied(true)
              window.setTimeout(() => {
                setCopied(false)
                dialog.current?.close()
              }, 700)
            },
            () => dialog.current?.close()
          )
          return "keep"
        },
      },
      {
        id: "a-theme",
        group: palette.actions,
        label: palette.theme,
        run: () => {
          const next = resolvedTheme === "dark" ? "light" : "dark"
          void withThemeTransition(() => {
            const root = document.documentElement
            root.classList.toggle("dark", next === "dark")
            root.style.colorScheme = next
            flushSync(() => setTheme(next))
          })
        },
      },
    ],
    [copied, resolvedTheme, router, setTheme]
  )

  const needle = query.trim().toLowerCase()
  const shown = needle
    ? commands.filter((c) => `${c.label} ${c.hint ?? ""} ${c.group}`.toLowerCase().includes(needle))
    : commands
  const current = Math.min(active, Math.max(0, shown.length - 1))

  function open() {
    const el = dialog.current
    if (!el || el.open) return
    setQuery("")
    setActive(0)
    el.showModal()
    input.current?.focus()
  }

  function run(command: Command | undefined) {
    if (!command) return
    if (command.run() !== "keep") dialog.current?.close()
  }

  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform))
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        if (dialog.current?.open) dialog.current.close()
        else open()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" })
  }, [current])

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setActive((current + 1) % Math.max(1, shown.length))
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      setActive((current - 1 + shown.length) % Math.max(1, shown.length))
    } else if (event.key === "Enter") {
      event.preventDefault()
      run(shown[current])
    }
  }

  let lastGroup = ""

  return (
    <>
      <button type="button" onClick={open} className="proto-palette-open font-mono" aria-haspopup="dialog">
        <span>{palette.open}</span>
        <kbd>{mac ? "⌘K" : "Ctrl K"}</kbd>
      </button>

      <dialog
        ref={dialog}
        className="proto-palette"
        aria-label={palette.title}
        onClick={(event) => event.target === dialog.current && dialog.current?.close()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4">
          <span aria-hidden="true" className="font-mono text-sm text-accent">
            &gt;
          </span>
          <input
            ref={input}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(0)
            }}
            onKeyDown={onKeyDown}
            placeholder={palette.placeholder}
            aria-label={palette.placeholder}
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={shown[current] ? `${listId}-${shown[current].id}` : undefined}
            autoComplete="off"
            spellCheck={false}
            className="h-14 min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
          />
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="proto-meta border border-border px-2 py-1 text-muted-foreground"
          >
            Esc
          </button>
        </div>

        <ul ref={list} id={listId} role="listbox" aria-label={palette.title} className="max-h-[min(60vh,26rem)] overflow-y-auto py-2">
          {shown.length === 0 && <li className="px-4 py-6 text-sm text-muted-foreground">{palette.empty}</li>}
          {shown.map((command, i) => {
            const heading = command.group !== lastGroup ? command.group : null
            lastGroup = command.group
            return (
              <li key={command.id} role="presentation">
                {heading && <div className="proto-meta px-4 pb-1 pt-3 text-muted-foreground">{heading}</div>}
                <div
                  id={`${listId}-${command.id}`}
                  role="option"
                  aria-selected={i === current}
                  onPointerMove={() => i !== current && setActive(i)}
                  onClick={() => run(command)}
                  className="proto-palette__item"
                >
                  <span className="min-w-0 truncate text-foreground">{command.label}</span>
                  {command.hint && (
                    <span className="hidden min-w-0 truncate font-mono text-xs text-muted-foreground sm:block">
                      {command.hint}
                    </span>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </dialog>
    </>
  )
}
