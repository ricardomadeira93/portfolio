import type { SiteLanguage } from "@/lib/site"

// The Software / Creative switch in both headers. Kept apart from lib/creative.ts
// so the software pages don't ship the creative page's copy.
export const creativePath = "/creative"

export const switchLabels = {
  software: { en: "Software", "pt-PT": "Software", es: "Software" },
  creative: { en: "Creative", "pt-PT": "Criativo", es: "Creativo" },
  nav: { en: "Portfolio", "pt-PT": "Portefólio", es: "Portafolio" },
} satisfies Record<string, Record<SiteLanguage, string>>
