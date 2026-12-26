import type { Metadata } from "next"
import type { ReactNode } from "react"
import { CreativeShell } from "@/components/creative/creative-shell"
import { siteUrl } from "@/lib/site"

export const metadata: Metadata = { metadataBase: new URL(siteUrl) }

// Root layout of the creative page: its own document, type and stylesheet,
// separate from the software pages in app/(en)/(software).
export default function CreativeLayout({ children }: { children: ReactNode }) {
  return <CreativeShell language="en">{children}</CreativeShell>
}
