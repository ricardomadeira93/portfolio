import { Analytics } from "@vercel/analytics/next"
import { Libre_Franklin, Martian_Mono, Urbanist } from "next/font/google"
import type { ReactNode } from "react"
import type { SiteLanguage } from "@/lib/site"
import "./creative.css"

// One face per piece, each taken from that site. Only Libre Franklin (The
// Invisible Man, the first piece) is preloaded; the page asks for the
// others as their piece comes near.
const franklin = Libre_Franklin({ subsets: ["latin"], variable: "--f-franklin", display: "swap" })
const martian = Martian_Mono({ subsets: ["latin"], axes: ["wdth"], variable: "--f-martian", display: "swap", preload: false })
const urbanist = Urbanist({ subsets: ["latin"], variable: "--f-urbanist", display: "swap", preload: false })

export const pieceFonts = [franklin, martian, urbanist].map((font) => font.style.fontFamily)

// Marks the document before the first paint so the stacked no-script layout
// never flashes before the stage.
const mark = `document.documentElement.classList.add("js")`

export function CreativeShell({ language, children }: { language: SiteLanguage; children: ReactNode }) {
  return (
    <html
      lang={language}
      className={[franklin.variable, martian.variable, urbanist.variable].join(" ")}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: mark }} />
      </head>
      <body>
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
