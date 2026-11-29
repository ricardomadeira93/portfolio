import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { ContactBlock } from "@/components/prototype/contact-block"
import { InteractionStrip } from "@/components/prototype/interaction-strip"
import { ProtoHero } from "@/components/prototype/proto-hero"
import { ProtoProjects } from "@/components/prototype/proto-projects"
import "@/components/prototype/prototype.css"

export const metadata: Metadata = {
  title: "Prototype | Ricardo Madeira",
  alternates: { canonical: "/prototype" },
  robots: { index: false, follow: false },
}

export default function PrototypePage() {
  return (
    <main className="proto min-h-screen">
      <SiteHeader />
      <ProtoHero />
      <ProtoProjects />
      <InteractionStrip />
      <ContactBlock />
    </main>
  )
}
