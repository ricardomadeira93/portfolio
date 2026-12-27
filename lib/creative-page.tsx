import type { Metadata } from "next"
import { CreativePage } from "@/components/creative/creative-page"
import { pieceFonts } from "@/components/creative/creative-shell"
import { creativeCopy, creativePath, pieceOrder, pieces } from "@/lib/creative"
import { localePath, pageMetadata, person, siteUrl, type SiteLanguage } from "@/lib/site"

// The creative page, mounted at /creative and under /pt and /es like the
// software pages, but with its own root layout (components/creative/creative-shell.tsx).
// Kept out of lib/pages.tsx so the software routes never import it.

// Same as JsonLd in components/site-shell.tsx, repeated here because importing that
// module would bring the software page's fonts and globals.css into this page.
function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

const shareImage = {
  url: "/creative/share.jpg",
  width: 1200,
  height: 630,
  alt: "The Invisible Man, NUWO and Kloser: three sites by Ricardo Madeira",
}

export function creativeMetadata(language: SiteLanguage): Metadata {
  const base = pageMetadata({
    language,
    path: creativePath,
    title: creativeCopy.title[language],
    description: creativeCopy.description[language],
  })
  return {
    ...base,
    openGraph: { ...base.openGraph, images: [shareImage] },
    twitter: { ...base.twitter, images: [shareImage.url] },
  }
}

const labels: Record<(typeof pieceOrder)[number], string> = {
  invisibleMan: "Website",
  nuwo: "Website concept",
  kloser: "Website prototype",
}

export function CreativeRoute({ language }: { language: SiteLanguage }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: creativeCopy.heading[language],
          description: creativeCopy.description[language],
          url: siteUrl + localePath(language, creativePath),
          inLanguage: language,
          author: { "@id": person["@id"] },
          image: siteUrl + shareImage.url,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: pieceOrder.map((id, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "CreativeWork",
                name: pieces[id].name,
                genre: labels[id],
                description: pieces[id].text[language],
                url: pieces[id].url.startsWith("/") ? siteUrl + pieces[id].url : pieces[id].url,
                creator: { "@id": person["@id"] },
              },
            })),
          },
        }}
      />
      <CreativePage language={language} fonts={pieceFonts} />
    </>
  )
}
