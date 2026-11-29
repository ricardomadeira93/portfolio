import { projects, projectsSection } from "./content"
import { ProjectRow } from "./project-row"
import { SectionHeading } from "./section-heading"

export function ProtoProjects() {
  const count = String(projects.length).padStart(2, "0")
  return (
    <section
      id="projects"
      className="scroll-mt-14 border-t border-border px-4 py-20 sm:px-6 md:px-12 md:py-28 lg:px-24"
    >
      <SectionHeading index="01" label={projectsSection.label} title={projectsSection.title} meta={`${count} / ${count}`} />
      <div className="space-y-16 md:space-y-24">
        {projects.map((project, index) => (
          <ProjectRow key={project.id} project={project} index={index} flip={index % 2 === 1} />
        ))}
      </div>
      <p className="mt-16 text-sm text-muted-foreground sm:text-right">{projectsSection.more}</p>
    </section>
  )
}
