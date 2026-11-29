import { cn } from "@/lib/utils"
import { contactLinks } from "@/lib/contact"
import { contact, hero, projects, projectsSection, strip } from "./content"
import { ButtonLink, CopyButton, Tag, TextLink } from "./controls"
import { NumberTicker } from "./number-ticker"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

const email = contactLinks.find((link) => link.href.startsWith("mailto:"))?.href.replace("mailto:", "") ?? ""
const github = contactLinks.find((link) => link.label === "GitHub")
const stats = projects.find((project) => project.stats)?.stats ?? []

function Cell({
  label,
  children,
  className,
}: {
  label: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("bg-surface p-5 sm:p-6", className)}>
      <div className="mb-5 font-mono text-[10px] uppercase tracking-widest text-accent">{label}</div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">{children}</div>
    </div>
  )
}

// Prototype only: the small controls on their own, so hover, press and focus
// states can be tried in one place.
export function InteractionStrip() {
  return (
    <section className="border-t border-border px-4 py-20 sm:px-6 md:px-12 md:py-28 lg:px-24">
      <SectionHeading index="03" label={strip.label} title={strip.title} />
      <Reveal>
        <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2 xl:grid-cols-6">
          <Cell label={strip.groups.buttons} className="xl:col-span-2">
            <ButtonLink href="#projects">{hero.seeWork}</ButtonLink>
            <ButtonLink href="#contact" variant="ghost" arrow={false}>
              {hero.contact}
            </ButtonLink>
          </Cell>
          <Cell label={strip.groups.links} className="xl:col-span-2">
            <TextLink href="/case-studies/payment-retries">{projectsSection.caseStudy}</TextLink>
            {github && <TextLink href={github.href}>{github.label}</TextLink>}
          </Cell>
          <Cell label={strip.groups.feedback} className="md:col-span-2 xl:col-span-2">
            <CopyButton value={email} label={contact.copyEmail} copiedLabel={contact.copied} />
          </Cell>
          <Cell label={strip.groups.tags} className="xl:col-span-3">
            <ul className="flex flex-wrap gap-2">
              {projects[0].tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </ul>
          </Cell>
          <Cell label={strip.groups.numbers} className="xl:col-span-3">
            <dl className="flex flex-wrap gap-x-8 gap-y-3">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse">
                  <dt className="font-mono text-[11px] text-muted-foreground">{stat.label}</dt>
                  <dd className="font-mono text-2xl font-medium">
                    <NumberTicker value={stat.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </Cell>
        </div>
      </Reveal>
    </section>
  )
}
