import type { MetadataRoute } from "next"
import { aorusCasePath, caseDraft } from "@/lib/aorus-case"
import { creativePath } from "@/lib/portfolio-switch"
import { projectSlugs } from "@/lib/projects"
import { caseStudy, languages, localePath, siteUrl } from "@/lib/site"

// Every page in every language, each with hreflang links to its translations.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", changeFrequency: "monthly" as const, priority: 1 },
    ...projectSlugs.map((slug) => ({
      path: `/projects/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { path: creativePath, changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/case-studies", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: caseStudy.path, changeFrequency: "yearly" as const, priority: 0.6 },
    // Left out while the case study still has open TODOs (it is noindex too).
    ...(caseDraft ? [] : [{ path: aorusCasePath, changeFrequency: "monthly" as const, priority: 0.8 }]),
  ]

  return pages.flatMap(({ path, changeFrequency, priority }) =>
    languages.map((language) => ({
      url: siteUrl + localePath(language, path),
      changeFrequency,
      priority,
      alternates: {
        languages: Object.fromEntries(languages.map((item) => [item, siteUrl + localePath(item, path)])),
      },
    }))
  )
}
