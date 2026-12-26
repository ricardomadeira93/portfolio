import { notFound } from "next/navigation"
import { ProjectRoute, projectMetadata } from "@/lib/pages"
import { projectSlugs } from "@/lib/projects"
import { languageFromParam, prefixedLanguages } from "@/lib/site"

type Props = { params: Promise<{ lang: string; slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () =>
  prefixedLanguages.flatMap(({ lang }) => projectSlugs.map((slug) => ({ lang, slug })))

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params
  const language = languageFromParam(lang)
  return language ? projectMetadata(language, slug) : {}
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params
  const language = languageFromParam(lang)
  if (!language) notFound()
  return <ProjectRoute language={language} slug={slug} />
}
