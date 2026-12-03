"use client"

import { EnvelopeSimple, GithubLogo, LinkedinLogo, type Icon } from "@phosphor-icons/react"
import { contactLinks as links } from "@/lib/contact"
import { useLanguage } from "./language-provider"

const translations = {
  title: {
    en: "Open to new projects.",
    "pt-PT": "Disponível para novos projetos.",
    es: "Disponible para nuevos proyectos.",
  },
  body: {
    en: "Email is the quickest way to reach me. I answer in English, Portuguese or Spanish.",
    "pt-PT":
      "O e-mail é a forma mais rápida de me contactar. Respondo em português, inglês ou espanhol.",
    es: "El correo es la forma más rápida de contactarme. Respondo en español, portugués o inglés.",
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
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <h2 className="text-3xl font-medium leading-tight tracking-tight sm:text-4xl md:text-5xl">
              {t.title[language]}
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">{t.body[language]}</p>
          </div>

          <nav className="flex flex-col justify-end" aria-label="Contact">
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
