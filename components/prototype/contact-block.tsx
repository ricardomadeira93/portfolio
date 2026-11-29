import { contactLinks } from "@/lib/contact"
import { contact } from "./content"
import { CopyButton } from "./controls"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

const email = contactLinks.find((link) => link.href.startsWith("mailto:"))?.href.replace("mailto:", "") ?? ""

export function ContactBlock() {
  return (
    <footer
      id="contact"
      className="scroll-mt-14 border-t border-border px-4 py-20 sm:px-6 md:px-12 md:py-28 lg:px-24"
    >
      <SectionHeading index="04" label={contact.label} title={contact.title} />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="max-w-md text-base leading-relaxed text-muted-foreground">{contact.body}</p>
          {email && (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <CopyButton value={email} label={contact.copyEmail} copiedLabel={contact.copied} />
              <span className="break-all font-mono text-xs text-muted-foreground">{email}</span>
            </div>
          )}
        </Reveal>

        <Reveal className="lg:col-span-7" delay={100}>
          <nav aria-label={contact.label} className="border-t border-border">
            {contactLinks.map((link, i) => {
              const external = link.href.startsWith("http")
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  className="proto-row flex min-h-16 items-center justify-between gap-4 border-b border-border px-4 py-4 text-xl sm:px-5"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{link.label}</span>
                  </span>
                  <span aria-hidden="true" className="proto-row__arrow proto-row__arrow--out">
                    ↗
                  </span>
                </a>
              )
            })}
          </nav>
        </Reveal>
      </div>

      <p className="mt-24 border-t border-border pt-8 text-sm text-muted-foreground">{contact.rights}</p>
    </footer>
  )
}
