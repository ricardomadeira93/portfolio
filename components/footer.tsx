"use client"

import { EnvelopeSimple, GithubLogo, LinkedinLogo, type Icon } from "@phosphor-icons/react"
import { contactLinks as links } from "@/lib/contact"
import { useLanguage } from "./language-provider"

const translations = {
  // Read out only: the section has no visible heading, just the contact rows.
  title: {
    en: "Contact",
    "pt-PT": "Contacto",
    es: "Contacto",
  },
  rights: {
    en: "© 2026 Ricardo Madeira",
    "pt-PT": "© 2026 Ricardo Madeira",
    es: "© 2026 Ricardo Madeira",
  },
}

// Neutral icons: colour on this site is reserved for the stack logos.
const contactIcon: Record<string, Icon> = { GitHub: GithubLogo, LinkedIn: LinkedinLogo, Email: EnvelopeSimple }

// Static on purpose: it used to fade in on scroll, which left it invisible
// without scripts. The email row shows the address so it can be copied.
export function Footer() {
  const { language } = useLanguage()
  const t = translations

  return (
    <footer
      id="contact"
      className="scroll-mt-14 border-t border-border px-4 py-20 sm:px-6 md:px-12 md:py-24 lg:px-24"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="sr-only">{t.title[language]}</h2>
        <div className="max-w-2xl">
          <nav className="flex flex-col" aria-label={t.title[language]}>
            {links.map((link) => {
              const external = link.href.startsWith("http")
              const mail = link.href.startsWith("mailto:")
              const ContactIcon = contactIcon[link.label]
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  className="group flex items-center justify-between gap-4 border-b border-border py-4 text-xl transition-colors duration-300 hover:border-accent hover:text-accent"
                >
                  <span className="flex items-start gap-3">
                    {ContactIcon && (
                      <ContactIcon
                        size={24}
                        weight="duotone"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-muted-foreground group-hover:text-accent"
                      />
                    )}
                    <span>
                      {link.label}
                      {mail && (
                        <span className="mt-1 block break-all text-base text-muted-foreground group-hover:text-accent">
                          {link.href.replace("mailto:", "")}
                        </span>
                      )}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  >
                    {mail ? "→" : "↗"}
                  </span>
                </a>
              )
            })}
          </nav>
        </div>

        <p className="mt-24 border-t border-border pt-8 text-sm text-muted-foreground">{t.rights[language]}</p>
      </div>
    </footer>
  )
}
