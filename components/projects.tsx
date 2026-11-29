"use client"

import { highlights, projects, projectSlugs, screenshots } from "@/lib/projects"
import { useLanguage } from "./language-provider"
import { SystemModule } from "./system-module"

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
}

// The current role spans the full width; the other four sit in a 2x2 grid.
const layout = ["lg:col-span-2"]

export function Projects() {
  const { language, href } = useLanguage()
  const t = translations
  const list = projects[language]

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

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
        {list.map((project, index) => (
          <div key={project.title} className={layout[index]}>
            <SystemModule
              {...project}
              pageHref={href(`/projects/${projectSlugs[index]}`)}
              caseHref={project.caseHref ? href(project.caseHref) : undefined}
              image={project.url ? screenshots[project.url] : undefined}
              highlights={highlights[language][project.title]}
              detailsLabel={t.details[language]}
              ctaLabel={t.viewProject[language]}
              caseLabel={t.caseStudy[language]}
            />
          </div>
        ))}
      </div>

      <p className="mt-16 text-sm text-muted-foreground sm:text-right">
        {t.moreProjects[language]}
      </p>
    </section>
  )
}
