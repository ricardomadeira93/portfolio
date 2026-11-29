import { ProjectRoute, projectMetadata, projectParams } from "@/lib/pages"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = projectParams

export async function generateMetadata({ params }: Props) {
  return projectMetadata("en", (await params).slug)
}

export default async function Page({ params }: Props) {
  return <ProjectRoute language="en" slug={(await params).slug} />
}
