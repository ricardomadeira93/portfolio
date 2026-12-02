import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { AorusCase } from "@/components/aorus-case"
import { CaseStudiesIndex } from "@/components/case-studies-index"
import { Footer } from "@/components/footer"
import { aorusCasePath, caseDraft } from "@/lib/aorus-case"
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
    <main id="main" className="min-h-screen">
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

export const caseStudiesPath = "/case-studies"

const caseStudiesTitle: Record<SiteLanguage, string> = {
  en: "Case studies",
  "pt-PT": "Casos de estudo",
  es: "Casos de estudio",
}
const caseStudiesDescription: Record<SiteLanguage, string> = {
  en: "Case studies of real production work by Ricardo Madeira: what was built, what each decision cost, and what broke.",
  "pt-PT":
    "Casos de estudo de trabalho real em produção de Ricardo Madeira: o que foi construído, quanto custou cada decisão e o que falhou.",
  es: "Casos de estudio de trabajo real en producción de Ricardo Madeira: qué se construyó, cuánto costó cada decisión y qué falló.",
}

export const caseStudiesMetadata = (language: SiteLanguage): Metadata =>
  pageMetadata({
    language,
    path: caseStudiesPath,
    title: `${caseStudiesTitle[language]} | ${siteName}`,
    description: caseStudiesDescription[language],
    type: "website",
  })

export function CaseStudiesPage({ language }: { language: SiteLanguage }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: caseStudiesTitle[language],
          url: abs(language, caseStudiesPath),
          inLanguage: language,
        }}
      />
      <CaseStudiesIndex />
    </>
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

const aorusCaseTitle = "Aorus Tale: the site I build and run for a private game server"
const aorusCaseDescription =
  "A case study on running a game community site in production: one Next.js codebase for visitors, players and staff, Supabase for site data, the game's SQL Server reached only through a signed bridge on a VPS, and what each decision cost."

export const aorusCaseMetadata = (language: SiteLanguage): Metadata => ({
  ...pageMetadata({
    language,
    path: aorusCasePath,
    title: `${aorusCaseTitle} | ${siteName}`,
    description: aorusCaseDescription,
    type: "article",
  }),
  // Kept out of search until every TODO on the page is answered.
  ...(caseDraft ? { robots: { index: false, follow: true } } : {}),
})

export function AorusCasePage({ language }: { language: SiteLanguage }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: aorusCaseTitle,
          description: aorusCaseDescription,
          url: abs(language, aorusCasePath),
          inLanguage: "en",
          author: { "@id": person["@id"] },
        }}
      />
      <AorusCase />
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
