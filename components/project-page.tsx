"use client"

import Image from "next/image"
import Link from "next/link"
import { getProject, showcase, type ProjectSlug } from "@/lib/projects"
import { Footer } from "./footer"
import { useLanguage } from "./language-provider"
import { translations } from "./projects"
import { SiteHeader } from "./site-header"
import { TechName } from "./tech-logo"

const back = {
  en: "Back to the portfolio",
  "pt-PT": "Voltar ao portefólio",
  es: "Volver al portafolio",
}

// One project on its own page, with the full detail list open, so each
// project has an address that can be linked to and indexed.
export function ProjectPage({ slug }: { slug: string }) {
  const { language, href } = useLanguage()
  const project = getProject(language, slug)
  if (!project) return null
  const t = translations
  const sc = showcase[language][slug as ProjectSlug]
  const standIn = !project.image && sc?.standIn && sc.shots?.[0] ? { ...sc.shots[0], credit: sc.standIn.credit } : null

  return (
    <>
      <SiteHeader />
      <main id="main">
        <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 md:py-20">
          <Link
            href={href("/#projects")}
            className="text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"
          >
            ← {back[language]}
          </Link>

          <h1 className="mt-8 text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">{project.subtitle}</p>
          {project.meta && <p className="mt-3 font-mono text-xs text-muted-foreground">{project.meta}</p>}

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="border border-border px-2 py-1 font-mono text-xs text-muted-foreground">
                <TechName name={tag} />
              </li>
            ))}
          </ul>

          {project.image && (
            <div className="mt-8 overflow-hidden border border-border">
              <Image
                src={project.image}
                alt={`${project.title}: ${project.subtitle}`}
                width={1600}
                height={1000}
                sizes="(min-width: 768px) 768px, 100vw"
                className="h-auto w-full"
                priority
              />
            </div>
          )}

          {standIn && (
            <figure className="mt-8 border border-border">
              <Image
                src={standIn.src}
                alt={standIn.alt}
                width={1600}
                height={1000}
                sizes="(min-width: 768px) 768px, 100vw"
                className="h-auto w-full"
                priority
              />
              <figcaption className="border-t border-border px-3 py-2 text-xs text-muted-foreground">
                {standIn.credit}
              </figcaption>
            </figure>
          )}

          <ul className="mt-10 space-y-2">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-3 text-base font-medium leading-snug text-foreground">
                <span aria-hidden="true" className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-base leading-relaxed text-foreground">{project.description}</p>

          <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-border pt-8 sm:grid-cols-2">
            {project.details.map((detail) => (
              <div key={detail.label}>
                <dt className="mb-1 text-sm font-medium text-foreground">{detail.label}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{detail.value}</dd>
              </div>
            ))}
          </dl>

          {(project.url || project.caseHref) && (
            <div className="mt-10 flex flex-wrap gap-3">
              {project.caseHref && (
                <Link
                  href={href(project.caseHref)}
                  className="inline-flex items-center gap-2 border border-foreground px-4 py-2 text-sm text-foreground transition-colors duration-300 hover:border-accent hover:text-accent"
                >
                  <span>{t.caseStudy[language]}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              )}
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-border px-4 py-2 text-sm text-foreground transition-colors duration-300 hover:border-accent hover:text-accent"
                >
                  <span>{t.viewProject[language]}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          )}
        </article>
      </main>
      <Footer />
    </>
  )
}
