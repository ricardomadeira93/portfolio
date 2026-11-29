import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Footer } from "@/components/footer"
import { Hero } from "@/components/hero"
import { PaymentRetriesCase } from "@/components/payment-retries-case"
import { ProjectPage } from "@/components/project-page"
import { Projects } from "@/components/projects"
import { SiteHeader } from "@/components/site-header"
import { JsonLd } from "@/components/site-shell"
import { getProject, projectSlugs } from "@/lib/projects"
import {
  caseStudy,
  homeDescription,
  localePath,
  pageMetadata,
  person,
  siteName,
  siteUrl,
  type SiteLanguage,
} from "@/lib/site"

// Each page exists once here and is mounted at "/" for English and under
// "/pt" and "/es" for the other languages.

const homeTitle = "Ricardo Madeira | Full Stack Developer"
const abs = (language: SiteLanguage, path: string) => siteUrl + localePath(language, path)

export const homeMetadata = (language: SiteLanguage): Metadata =>
  pageMetadata({ language, path: "/", title: homeTitle, description: homeDescription[language], type: "profile" })

export function HomePage({ language }: { language: SiteLanguage }) {
  return (
    <main className="min-h-screen">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: abs(language, "/"),
          inLanguage: language,
          name: homeTitle,
          mainEntity: { ...person, description: homeDescription[language] },
        }}
      />
      <SiteHeader />
      <Hero />
      <Projects />
      <Footer />
    </main>
  )
}

export const caseMetadata = (language: SiteLanguage): Metadata =>
  pageMetadata({
    language,
    path: caseStudy.path,
    title: `${caseStudy.title[language]} | ${siteName}`,
    description: caseStudy.description[language],
    type: "article",
  })

export function CasePage({ language }: { language: SiteLanguage }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: caseStudy.title[language],
          description: caseStudy.description[language],
          url: abs(language, caseStudy.path),
          inLanguage: language,
          author: { "@id": person["@id"] },
        }}
      />
      <PaymentRetriesCase />
    </>
  )
}

export const projectParams = () => projectSlugs.map((slug) => ({ slug }))

export function projectMetadata(language: SiteLanguage, slug: string): Metadata {
  const project = getProject(language, slug)
  if (!project) return {}
  return pageMetadata({
    language,
    path: `/projects/${slug}`,
    title: `${project.title}: ${project.subtitle} | ${siteName}`,
    description: project.description,
    type: "article",
  })
}

export function ProjectRoute({ language, slug }: { language: SiteLanguage; slug: string }) {
  const project = getProject(language, slug)
  if (!project) notFound()

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          headline: project.subtitle,
          description: project.description,
          url: abs(language, `/projects/${slug}`),
          inLanguage: language,
          keywords: project.tags.join(", "),
          author: { "@id": person["@id"] },
          ...(project.url ? { sameAs: project.url } : {}),
          ...(project.image ? { image: siteUrl + project.image } : {}),
        }}
      />
      <ProjectPage slug={slug} />
    </>
  )
}
