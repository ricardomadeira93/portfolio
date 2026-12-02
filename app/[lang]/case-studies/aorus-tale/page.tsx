import { notFound } from "next/navigation"
import { AorusCasePage, aorusCaseMetadata } from "@/lib/pages"
import { languageFromParam } from "@/lib/site"

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props) {
  const language = languageFromParam((await params).lang)
  return language ? aorusCaseMetadata(language) : {}
}

export default async function Page({ params }: Props) {
  const language = languageFromParam((await params).lang)
  if (!language) notFound()
  return <AorusCasePage language={language} />
}
