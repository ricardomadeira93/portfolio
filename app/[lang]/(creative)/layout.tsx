import type { Metadata } from "next"
import { notFound } from "next/navigation"
import type { ReactNode } from "react"
import { CreativeShell } from "@/components/creative/creative-shell"
import { languageFromParam, prefixedLanguages, siteUrl } from "@/lib/site"

export const metadata: Metadata = { metadataBase: new URL(siteUrl) }

// Only the prefixed languages exist here ("/pt/creative", "/es/creative"); anything else is a 404.
export const dynamicParams = false
export const generateStaticParams = () => prefixedLanguages.map(({ lang }) => ({ lang }))

export default async function CreativeLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ lang: string }>
}) {
  const language = languageFromParam((await params).lang)
  if (!language) notFound()
  return <CreativeShell language={language}>{children}</CreativeShell>
}
