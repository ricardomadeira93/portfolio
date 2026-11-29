import { projects, projectsSection, totalProjects } from "./content"
import { ProjectCard } from "./project-card"
import { SectionHeading } from "./section-heading"

export function ProtoProjects() {
  return (
    <section
      id="projects"
      className="scroll-mt-14 border-t border-border px-4 py-20 sm:px-6 md:px-12 md:py-24 lg:px-24"
    >
      <SectionHeading
        index="01"
        label={projectsSection.label}
        title={projectsSection.title}
        meta={`${String(projects.length).padStart(2, "0")} / ${String(totalProjects).padStart(2, "0")}`}
      />
      <div className="space-y-12 md:space-y-16">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} flip={index % 2 === 1} />
        ))}
      </div>
      <p className="mt-16 text-sm text-muted-foreground sm:text-right">{projectsSection.more}</p>
    </section>
  )
}
