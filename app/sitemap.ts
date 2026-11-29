import type { MetadataRoute } from "next"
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
    { path: caseStudy.path, changeFrequency: "yearly" as const, priority: 0.6 },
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
