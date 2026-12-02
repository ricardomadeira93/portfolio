"use client"

import Link from "next/link"
import { contactLinks } from "@/lib/contact"
import { aorusCasePath } from "@/lib/aorus-case"
import { useLanguage } from "./language-provider"

const translations = {
  role: {
    en: "Full stack developer in Portugal, working remotely.",
    "pt-PT": "Full stack developer em Portugal, a trabalhar remotamente.",
    es: "Full stack developer en Portugal, trabajando en remoto.",
  },
  claim: {
    en: "I build web apps and keep them running in production. Right now I am the only developer of Aorus Tale, a live game community site with payments, a player area and a staff back office.",
    "pt-PT":
      "Construo aplicações web e mantenho-as a funcionar em produção. Neste momento sou o único developer do Aorus Tale, um site de comunidade de um jogo, em produção, com pagamentos, área de jogador e backoffice para a equipa.",
    es: "Construyo aplicaciones web y las mantengo funcionando en producción. Ahora mismo soy el único desarrollador de Aorus Tale, un sitio de comunidad de un juego, en producción, con pagos, área de jugador y backoffice para el equipo.",
  },
  description: {
    en: "Four years of production work before it: a geospatial portal for the public administration, RAG and LLM features, and payment and back-office systems.",
    "pt-PT":
      "Antes disso, quatro anos de trabalho em produção: um portal geoespacial para a administração pública, funcionalidades RAG e LLM, e sistemas de pagamentos e backoffice.",
    es: "Antes, cuatro años de trabajo en producción: un portal geoespacial para la administración pública, funcionalidades RAG y LLM, y sistemas de pagos y backoffice.",
  },
  available: {
    en: "Open to new projects.",
    "pt-PT": "Disponível para novos projetos.",
    es: "Disponible para nuevos proyectos.",
  },
  email: {
    en: "Email me",
    "pt-PT": "Enviar e-mail",
    es: "Escribirme",
  },
  readCase: {
    en: "Read how Aorus Tale works",
    "pt-PT": "Ler como funciona o Aorus Tale",
    es: "Leer cómo funciona Aorus Tale",
  },
}

const employers = ["Winning", "Betacode", "CoderStein"]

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
    label: { en: "Worked at", "pt-PT": "Trabalhei em", es: "He trabajado en" },
    items: { en: employers, "pt-PT": employers, es: employers },
  },
  {
    label: { en: "Stack", "pt-PT": "Stack", es: "Stack" },
    items: {
      en: ["React, Next.js, TypeScript", "Python, FastAPI, .NET", "PostgreSQL, SQL Server"],
      "pt-PT": ["React, Next.js, TypeScript", "Python, FastAPI, .NET", "PostgreSQL, SQL Server"],
      es: ["React, Next.js, TypeScript", "Python, FastAPI, .NET", "PostgreSQL, SQL Server"],
    },
  },
] as const

// Visible without scripts. The fade-in lives in CSS (.enter in globals.css) and
// only runs when the system allows motion.
export function Hero() {
  const { language, href } = useLanguage()
  const t = translations
  const email = contactLinks.find((link) => link.href.startsWith("mailto:"))
  const profiles = contactLinks.filter((link) => !link.href.startsWith("mailto:"))

  return (
    <section className="relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-center overflow-x-clip px-4 py-16 sm:px-6 sm:py-20 md:px-12 lg:px-24">
      <div className="grid grid-cols-1 items-end gap-14 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-20 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="max-w-3xl">
          <h1 className="enter text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            Ricardo Madeira
          </h1>
          <p className="enter mt-3 text-base text-muted-foreground sm:text-lg" style={{ ["--d" as string]: "60ms" }}>
            {t.role[language]}
          </p>

          <p
            className="enter mt-8 max-w-2xl text-xl leading-snug text-foreground sm:text-2xl"
            style={{ ["--d" as string]: "120ms" }}
          >
            {t.claim[language]}
          </p>
          <p
            className="enter mt-5 max-w-xl text-base leading-relaxed text-muted-foreground"
            style={{ ["--d" as string]: "180ms" }}
          >
            {t.description[language]}
          </p>

          <div className="enter mt-8" style={{ ["--d" as string]: "240ms" }}>
            <p className="flex items-center gap-2 text-sm font-medium text-foreground">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[oklch(0.62_0.15_150)]" />
              {t.available[language]}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
              {email && (
                <a
                  href={email.href}
                  className="inline-flex min-h-11 items-center border border-foreground bg-foreground px-5 text-base text-background transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-accent-foreground"
                >
                  {t.email[language]}
                </a>
              )}
              <Link
                href={href(aorusCasePath)}
                className="inline-flex min-h-11 items-center border border-foreground px-5 text-base text-foreground transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                {t.readCase[language]}
              </Link>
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
                  {item}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
