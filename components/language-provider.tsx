"use client"

import { createContext, useContext, useMemo, type ReactNode } from "react"
import { languages, localePath, type SiteLanguage } from "@/lib/site"

export { languages, type SiteLanguage }

interface LanguageContextValue {
  language: SiteLanguage
  // Turns a language-neutral path such as "/projects/stark" into the URL for
  // the current language.
  href: (path: string) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

// The language comes from the URL, so it is the same on the server and in the
// browser and each language has its own indexable address.
export function LanguageProvider({
  language = "en",
  children,
}: {
  language?: SiteLanguage
  children: ReactNode
}) {
  const value = useMemo(
    () => ({ language, href: (path: string) => localePath(language, path) }),
    [language]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }

  return context
}
