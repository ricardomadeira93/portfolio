import type { Metadata } from "next"

export const siteUrl = "https://www.ricardomadeira.dev"
export const siteName = "Ricardo Madeira"

export const languages = ["en", "pt-PT", "es"] as const
export type SiteLanguage = (typeof languages)[number]

// English lives at the root; the other languages get a URL prefix.
const prefixes: Record<SiteLanguage, string> = { en: "", "pt-PT": "/pt", es: "/es" }
const ogLocales: Record<SiteLanguage, string> = { en: "en", "pt-PT": "pt_PT", es: "es_ES" }

export const prefixedLanguages = [
  { lang: "pt", language: "pt-PT" },
  { lang: "es", language: "es" },
] as const

export function languageFromParam(lang: string): SiteLanguage | null {
  return prefixedLanguages.find((item) => item.lang === lang)?.language ?? null
}

// "/projects/stark" -> "/pt/projects/stark"; "/" -> "/pt"; "/#contact" -> "/pt#contact".
export function localePath(language: SiteLanguage, path: string) {
  const prefix = prefixes[language]
  if (!prefix) return path
  if (path === "/") return prefix
  if (path.startsWith("/#")) return prefix + path.slice(1)
  return prefix + path
}

// Removes a language prefix from a pathname, giving the language-neutral path.
export function stripLocale(pathname: string) {
  for (const { lang } of prefixedLanguages) {
    if (pathname === `/${lang}`) return "/"
    if (pathname.startsWith(`/${lang}/`)) return pathname.slice(lang.length + 1)
  }
  return pathname
}

export const homeDescription: Record<SiteLanguage, string> = {
  en: "Full stack developer in Portugal, working remotely. Four years building web applications in production with React, Next.js, TypeScript, Python, FastAPI and .NET: RAG pipelines and LLM features, a geospatial portal for the public administration, payment and back-office systems.",
  "pt-PT":
    "Full stack developer com quatro anos a construir aplicações web em produção. React, Next.js e TypeScript no frontend; Python, FastAPI e .NET no backend. Entreguei pipelines RAG e funcionalidades de LLM, um portal geoespacial para a administração pública e sistemas de pagamentos e backoffice.",
  es: "Full stack developer con cuatro años construyendo aplicaciones web en producción. React, Next.js y TypeScript en el frontend; Python, FastAPI y .NET en el backend. He entregado pipelines RAG y funcionalidades de LLM, un portal geoespacial para la administración pública y sistemas de pagos y backoffice.",
}

export const caseStudy = {
  path: "/case-studies/payment-retries",
  title: {
    en: "A declined card retry cancelled an order that was paid for",
    "pt-PT": "Uma nova tentativa com um cartão recusado cancelou uma encomenda que estava paga",
    es: "Un reintento con una tarjeta rechazada canceló un pedido que estaba pagado",
  },
  description: {
    en: "A case study on payment retries: a webhook treated one declined attempt as the end of an order, so an approved retry paid for nothing. How the order and payment model was changed, and why the fix is safe to run twice.",
    "pt-PT":
      "Caso de estudo sobre novas tentativas de pagamento: um webhook tratava uma tentativa recusada como o fim da encomenda, e a tentativa aprovada seguinte pagava por nada. Como o modelo de encomenda e pagamento foi alterado e porque é seguro correr a correção duas vezes.",
    es: "Caso de estudio sobre reintentos de pago: un webhook trataba un intento rechazado como el final del pedido, y el reintento aprobado pagaba por nada. Cómo se cambió el modelo de pedido y pago y por qué es seguro ejecutar la corrección dos veces.",
  },
} satisfies { path: string; title: Record<SiteLanguage, string>; description: Record<SiteLanguage, string> }

export const person = {
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: siteName,
  url: siteUrl,
  jobTitle: "Full Stack Developer",
  knowsLanguage: ["pt", "en", "es"],
  worksFor: { "@type": "Organization", name: "Winning" },
  address: { "@type": "PostalAddress", addressCountry: "PT" },
  sameAs: [
    "https://github.com/ricardomadeira93",
    "https://www.linkedin.com/in/ricardo-madeira-8ab393280/",
  ],
} as const

// The generated share card (app/opengraph-image.tsx), set explicitly so every
// page in every language carries it.
const shareImage = { url: "/opengraph-image", width: 1200, height: 630, alt: "Ricardo Madeira, Full Stack Developer" }

// Canonical URL for this language plus hreflang links to the others.
export function alternatesFor(language: SiteLanguage, path: string): Metadata["alternates"] {
  return {
    canonical: localePath(language, path),
    languages: {
      ...Object.fromEntries(languages.map((item) => [item, localePath(item, path)])),
      "x-default": localePath("en", path),
    },
  }
}

export function pageMetadata({
  language,
  path,
  title,
  description,
  type = "website",
}: {
  language: SiteLanguage
  path: string
  title: string
  description: string
  type?: "website" | "article" | "profile"
}): Metadata {
  return {
    title,
    description,
    alternates: alternatesFor(language, path),
    openGraph: {
      type,
      url: localePath(language, path),
      title,
      description,
      siteName,
      locale: ogLocales[language],
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [shareImage.url] },
  }
}
