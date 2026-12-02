"use client"

import { highlights, projects, projectSlugs, showcase } from "@/lib/projects"
import { useLanguage } from "./language-provider"
import { ProjectRow } from "./project-row"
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
}

export function Projects() {
  const { language, href } = useLanguage()
  const t = translations
  const list = projects[language]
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

      <div className="space-y-16 md:space-y-24">
        {list.map((project, index) => {
          const slug = projectSlugs[index]
          return (
            <ProjectRow
              key={slug}
              slug={slug}
              project={project}
              showcase={showcase[language][slug]}
              highlights={highlights[language][project.title] ?? []}
              language={language}
              labels={labels}
              pageHref={href(`/projects/${slug}`)}
              caseHref={project.caseHref ? href(project.caseHref) : undefined}
              flip={index % 2 === 1}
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
