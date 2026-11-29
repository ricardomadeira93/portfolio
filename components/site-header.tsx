"use client"

import Link from "next/link"
import { useLanguage } from "./language-provider"
import { LanguageSwitcher } from "./language-switcher"
import { ThemeToggle } from "./theme-toggle"

const links = {
  projects: { en: "Projects", "pt-PT": "Projetos", es: "Proyectos" },
  caseStudy: { en: "Case study", "pt-PT": "Caso de estudo", es: "Caso de estudio" },
  contact: { en: "Contact", "pt-PT": "Contacto", es: "Contacto" },
}

const navLink = "text-muted-foreground transition-colors duration-300 hover:text-foreground"

// Stays at the top while scrolling. A solid background and one hairline, nothing
// translucent, so text never shows through it. The links point at the home page
// so they also work from the case study pages.
export function SiteHeader() {
  const { language, href } = useLanguage()

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="flex h-14 items-center justify-between gap-4 px-4 sm:px-6 md:px-12 lg:px-24">
        <Link
          href={href("/")}
          className="truncate text-sm font-medium tracking-tight text-foreground transition-colors duration-300 hover:text-accent"
        >
          Ricardo Madeira
        </Link>
        <div className="flex items-center gap-4 sm:gap-6">
          <nav className="hidden items-center gap-6 text-sm md:flex" aria-label="Main">
            <Link href={href("/#projects")} className={navLink}>
              {links.projects[language]}
            </Link>
            <Link href={href("/case-studies/payment-retries")} className={navLink}>
              {links.caseStudy[language]}
            </Link>
            <Link href={href("/#contact")} className={navLink}>
              {links.contact[language]}
            </Link>
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  )
}
