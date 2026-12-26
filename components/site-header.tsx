"use client"

import Link from "next/link"
import { creativePath, switchLabels } from "@/lib/portfolio-switch"
import { useLanguage } from "./language-provider"
import { LanguageSwitcher } from "./language-switcher"
import { ThemeToggle } from "./theme-toggle"

const links = {
  projects: { en: "Projects", "pt-PT": "Projetos", es: "Proyectos" },
  caseStudies: { en: "Case studies", "pt-PT": "Casos de estudo", es: "Casos de estudio" },
  contact: { en: "Contact", "pt-PT": "Contacto", es: "Contacto" },
  skip: { en: "Skip to content", "pt-PT": "Saltar para o conteúdo", es: "Saltar al contenido" },
}

const navLink =
  "min-h-11 items-center text-muted-foreground transition-colors duration-300 hover:text-foreground"

// Software or creative: the two halves of the portfolio. Plain links, because
// the creative page has its own root layout and always loads in full.
function PortfolioSwitch({ className }: { className: string }) {
  const { language, href } = useLanguage()
  return (
    <nav className={className} aria-label={switchLabels.nav[language]}>
      <Link href={href("/")} aria-current="true" className="flex min-h-11 items-center text-foreground">
        {switchLabels.software[language]}
      </Link>
      <a href={href(creativePath)} className={navLink + " flex"}>
        {switchLabels.creative[language]}
      </a>
    </nav>
  )
}

// Stays at the top while scrolling. A solid background and one hairline, nothing
// translucent, so text never shows through it. The links point at the home page
// so they also work from the case study pages.
export function SiteHeader() {
  const { language, href } = useLanguage()

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:bg-background focus:px-3 focus:py-2"
      >
        {links.skip[language]}
      </a>
      <div className="flex h-14 items-center justify-between gap-3 px-4 sm:px-6 md:px-12 lg:px-24">
        <div className="flex min-w-0 items-center gap-6">
          <Link
            href={href("/")}
            className="truncate text-sm font-medium tracking-tight text-foreground transition-colors duration-300 hover:text-accent"
          >
            Ricardo Madeira
          </Link>
          <PortfolioSwitch className="hidden items-center gap-6 border-l border-border pl-6 text-sm lg:flex" />
        </div>
        <div className="flex items-center gap-3 sm:gap-6">
          {/* On phones only Contact stays; the projects are the page itself. */}
          <nav className="flex items-center gap-6 text-sm" aria-label="Main">
            <Link href={href("/#projects")} className={navLink + " hidden md:flex"}>
              {links.projects[language]}
            </Link>
            <Link href={href("/case-studies")} className={navLink + " hidden md:flex"}>
              {links.caseStudies[language]}
            </Link>
            <Link href={href("/#contact")} className={navLink + " flex"}>
              {links.contact[language]}
            </Link>
          </nav>
          <div className="flex items-center gap-1.5 sm:gap-3">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </div>
      {/* Below 1024px the first row is full, so the switch gets a row of its own. */}
      <PortfolioSwitch className="flex items-center gap-6 border-t border-border px-4 text-sm sm:px-6 md:px-12 lg:hidden" />
    </header>
  )
}
