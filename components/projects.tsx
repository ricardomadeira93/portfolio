"use client"

import Link from "next/link"
import { useState } from "react"
import { highlights, projects, projectSlugs, showcase, type Project, type ProjectShowcase } from "@/lib/projects"
import type { SiteLanguage } from "@/lib/site"
import { useLanguage } from "./language-provider"
import { ProjectDiagram } from "./project-diagrams"
import { ProjectRow } from "./project-row"
import { TechName } from "./tech-logo"
import "./project-rows.css"

export const translations = {
  title: {
    en: "What I've built",
    "pt-PT": "O que construí",
    es: "Lo que he construido",
  },
  moreProjects: {
    en: "More projects on request",
    "pt-PT": "Mais projetos sob consulta",
    es: "Más proyectos bajo consulta",
  },
  details: {
    en: "More detail",
    "pt-PT": "Mais detalhe",
    es: "Más detalle",
  },
  caseStudy: {
    en: "Read the case study",
    "pt-PT": "Ler o caso de estudo",
    es: "Leer el caso de estudio",
  },
  viewProject: {
    en: "View project",
    "pt-PT": "Ver projeto",
    es: "Ver proyecto",
  },
  site: {
    en: "Site",
    "pt-PT": "Site",
    es: "Sitio",
  },
  diagram: {
    en: "Diagram",
    "pt-PT": "Diagrama",
    es: "Diagrama",
  },
  open: {
    en: "See the project",
    "pt-PT": "Ver o projeto",
    es: "Ver el proyecto",
  },
}

// A smaller project, two per row under the featured one. The steps and the
// details live on the project's own page, which the whole card links to.
function CardDiagram({ sc, language }: { sc: ProjectShowcase; language: SiteLanguage }) {
  return (
    <div className="flex h-full items-center justify-center overflow-hidden px-2 pb-2 pt-14 sm:pt-10" aria-hidden="true">
      <div className="w-[150%] shrink-0 scale-[0.42] sm:scale-[0.52]">
        <ProjectDiagram kind={sc.diagram} label={sc.diagramLabel} language={language} step={0} all />
      </div>
    </div>
  )
}

function ProjectCard({
  project,
  showcase: sc,
  language,
  pageHref,
  tabs,
}: {
  project: Project
  showcase: ProjectShowcase
  language: SiteLanguage
  pageHref: string
  // Site (or Map) and Diagram switch over the image, as on the featured row.
  tabs?: { site: string; diagram: string }
}) {
  const shot = sc.shots?.[0]
  const [view, setView] = useState<"shot" | "diagram">("shot")
  const showShot = shot && (!tabs || view === "shot")
  const siteLabel = sc.standIn?.label ?? tabs?.site
  return (
    // The link is stretched over the whole card; the tabs sit above it, so
    // they switch the image without opening the project page.
    <div className="group relative flex flex-col border border-border bg-surface transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-accent hover:shadow-md">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-background">
        {tabs && shot && (
          <div className="prow-tabs" role="group" aria-label={`${project.title}: ${siteLabel}, ${tabs.diagram}`}>
            <button type="button" aria-pressed={view === "shot"} onClick={() => setView("shot")}>
              {siteLabel}
            </button>
            <button type="button" aria-pressed={view === "diagram"} onClick={() => setView("diagram")}>
              {tabs.diagram}
            </button>
          </div>
        )}
        {showShot ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={shot.src}
            alt={shot.alt}
            width={1600}
            height={1000}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <CardDiagram sc={sc} language={language} />
        )}
        {showShot && sc.standIn && (
          <span className="absolute bottom-0 left-0 bg-background/90 px-2 py-1 text-xs text-muted-foreground">
            {sc.standIn.credit}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {project.meta && <p className="text-sm text-muted-foreground">{project.meta}</p>}
        <h3 className="mt-1 text-2xl font-medium tracking-tight">
          <Link href={pageHref} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-base leading-relaxed text-muted-foreground">{project.subtitle}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="border border-border px-2 py-1 font-mono text-xs text-muted-foreground">
              <TechName name={tag} />
            </li>
          ))}
        </ul>
        <span
          aria-hidden="true"
          className="mt-auto inline-flex min-h-11 items-center gap-2 pt-4 text-sm font-medium text-foreground group-hover:text-accent"
        >
          {translations.open[language]}
          <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </span>
      </div>
    </div>
  )
}

export function Projects() {
  const { language, href } = useLanguage()
  const t = translations
  const [featured, ...rest] = projects[language]
  const labels = {
    site: t.site[language],
    diagram: t.diagram[language],
    details: t.details[language],
    caseStudy: t.caseStudy[language],
    viewProject: t.viewProject[language],
  }

  return (
    <section
      id="projects"
      className="scroll-mt-14 border-t border-border px-4 py-20 sm:px-6 md:px-12 md:py-24 lg:px-24"
    >
      <div className="mb-16">
        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl">
          {t.title[language]}
        </h2>
        <div className="mt-4 h-px w-24 bg-accent" />
      </div>

      {/* The first project is the featured one, at full width with its
          diagram and steps. The rest are cards, two per row. */}
      {featured && (
        <ProjectRow
          slug={projectSlugs[0]}
          project={featured}
          showcase={showcase[language][projectSlugs[0]]}
          highlights={highlights[language][featured.title] ?? []}
          language={language}
          labels={labels}
          pageHref={href(`/projects/${projectSlugs[0]}`)}
          caseHref={featured.caseHref ? href(featured.caseHref) : undefined}
        />
      )}

      <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 md:grid-cols-2">
        {rest.map((project, i) => {
          const slug = projectSlugs[i + 1]
          return (
            <ProjectCard
              key={slug}
              project={project}
              showcase={showcase[language][slug]}
              language={language}
              pageHref={href(`/projects/${slug}`)}
              tabs={slug === "gis" ? { site: labels.site, diagram: labels.diagram } : undefined}
            />
          )
        })}
      </div>

      <p className="mt-16 text-sm text-muted-foreground sm:text-right">
        {t.moreProjects[language]}
      </p>
    </section>
  )
}
