"use client"

import { contactLinks } from "@/lib/contact"
import { useLanguage } from "./language-provider"
import { TechName } from "./tech-logo"

const translations = {
  role: {
    en: "Full Stack Developer",
    "pt-PT": "Full Stack Developer",
    es: "Full Stack Developer",
  },
  location: {
    en: "Portugal, remote",
    "pt-PT": "Portugal, remoto",
    es: "Portugal, remoto",
  },
  description: {
    en: "Full stack developer with four years building web applications that run in production. React, Next.js and TypeScript on the front end; Python, FastAPI and .NET on the back end. I have delivered RAG pipelines and LLM features, a geospatial portal for the public administration, and payment and back-office systems.",
    "pt-PT":
      "Full stack developer com quatro anos a construir aplicações web em produção. React, Next.js e TypeScript no frontend; Python, FastAPI e .NET no backend. Entreguei pipelines RAG e funcionalidades de LLM, um portal geoespacial para a administração pública e sistemas de pagamentos e backoffice.",
    es: "Full stack developer con cuatro años construyendo aplicaciones web en producción. React, Next.js y TypeScript en el frontend; Python, FastAPI y .NET en el backend. He entregado pipelines RAG y funcionalidades de LLM, un portal geoespacial para la administración pública y sistemas de pagos y backoffice.",
  },

  email: {
    en: "Email me",
    "pt-PT": "Enviar e-mail",
    es: "Escribirme",
  },
  seeWork: {
    en: "See the work",
    "pt-PT": "Ver os projetos",
    es: "Ver los proyectos",
  },
}

const employers = ["Winning", "Betacode", "CoderStein"]

// Only tools used in real work: the project entries in lib/projects.ts and the
// toolkit in the vault note Engineering/tech-stack.md.
const stack = [
  "React, Next.js, TypeScript",
  "Tailwind CSS, Vite, Astro",
  "Node.js, Python, FastAPI, .NET",
  "PostgreSQL, PostGIS, SQL Server, Supabase",
  "LangChain, Ollama, ChromaDB, Pinecone",
  "GeoServer, Docker, Vercel, Azure DevOps",
  "Vitest, Playwright, Jest, xUnit",
]

// Company pages on LinkedIn. CoderStein has no link on purpose.
const employerLinks: Record<string, string> = {
  Winning: "https://www.linkedin.com/company/winningconsulting",
  Betacode: "https://www.linkedin.com/company/betacodetech",
}

const columns = [
  {
    label: { en: "Domains", "pt-PT": "Áreas", es: "Áreas" },
    items: {
      en: ["RAG and LLM features", "Geospatial portals (GIS)", "Payments and back offices"],
      "pt-PT": ["RAG e funcionalidades de LLM", "Portais geoespaciais (GIS)", "Pagamentos e backoffices"],
      es: ["RAG y funcionalidades de LLM", "Portales geoespaciales (GIS)", "Pagos y backoffices"],
    },
  },
  {
    label: { en: "Experience", "pt-PT": "Experiência", es: "Experiencia" },
    items: { en: employers, "pt-PT": employers, es: employers },
  },
  {
    label: { en: "Stack", "pt-PT": "Stack", es: "Stack" },
    items: { en: stack, "pt-PT": stack, es: stack },
  },
] as const

// Visible without scripts. The fade-in lives in CSS (.enter in globals.css) and
// only runs when the system allows motion.
export function Hero() {
  const { language } = useLanguage()
  const t = translations
  const email = contactLinks.find((link) => link.href.startsWith("mailto:"))
  const profiles = contactLinks.filter((link) => !link.href.startsWith("mailto:"))

  return (
    <section className="relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-center overflow-x-clip px-4 py-16 sm:px-6 sm:py-20 md:px-12 lg:px-24">
      <div className="grid grid-cols-1 items-end gap-14 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-20 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="max-w-3xl">
          <h1 className="enter text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl xl:text-8xl">
            Ricardo Madeira
          </h1>
          <p className="enter mt-6 text-lg font-light tracking-wide sm:text-xl md:text-2xl" style={{ ["--d" as string]: "60ms" }}>
            {t.role[language]}
          </p>
          <p className="enter mt-1 text-base text-muted-foreground" style={{ ["--d" as string]: "90ms" }}>
            {t.location[language]}
          </p>

          <p
            className="enter mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ ["--d" as string]: "180ms" }}
          >
            {t.description[language]}
          </p>

          <div className="enter mt-8" style={{ ["--d" as string]: "240ms" }}>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="#projects"
                className="inline-flex min-h-11 items-center border border-foreground bg-foreground px-5 text-base text-background transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-accent-foreground"
              >
                {t.seeWork[language]}
              </a>
              {email && (
                <a
                  href={email.href}
                  className="inline-flex min-h-11 items-center border border-foreground px-5 text-base text-foreground transition-colors duration-300 hover:border-accent hover:text-accent"
                >
                  {t.email[language]}
                </a>
              )}
              {profiles.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center text-base text-muted-foreground underline decoration-border underline-offset-4 transition-colors duration-300 hover:text-accent hover:decoration-accent"
                >
                  {link.label} <span aria-hidden="true">&nbsp;↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <dl
          className="enter grid grid-cols-1 gap-8 border-t border-border pt-8 sm:grid-cols-3 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
          style={{ ["--d" as string]: "300ms" }}
        >
          {columns.map((column) => (
            <div key={column.label.en}>
              <dt className="mb-2 text-sm font-medium text-muted-foreground">{column.label[language]}</dt>
              {column.items[language].map((item) => (
                <dd key={item} className="text-base leading-relaxed text-foreground">
                  {column.label.en === "Stack" ? (
                    <span className="flex flex-wrap gap-x-3 gap-y-0.5">
                      {item.split(", ").map((tool) => (
                        <TechName key={tool} name={tool} size={15} />
                      ))}
                    </span>
                  ) : employerLinks[item] ? (
                    <a
                      href={employerLinks[item]}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-border underline-offset-4 transition-colors duration-300 hover:text-accent hover:decoration-accent"
                    >
                      {item} <span aria-hidden="true">↗</span>
                      <span className="sr-only"> (LinkedIn)</span>
                    </a>
                  ) : (
                    item
                  )}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
