import { notFound } from "next/navigation"
import { CreativeRoute, creativeMetadata } from "@/lib/creative-page"
import { languageFromParam } from "@/lib/site"

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props) {
  const language = languageFromParam((await params).lang)
  return language ? creativeMetadata(language) : {}
}

export default async function Page({ params }: Props) {
  const language = languageFromParam((await params).lang)
  if (!language) notFound()
  return <CreativeRoute language={language} />
}
