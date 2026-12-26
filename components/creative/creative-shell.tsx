import { Analytics } from "@vercel/analytics/next"
import { Archivo, Bodoni_Moda, Martian_Mono, Urbanist } from "next/font/google"
import type { ReactNode } from "react"
import type { SiteLanguage } from "@/lib/site"
import "./creative.css"

// One face per piece, each taken from that site. Only Archivo (Ummel, the
// first piece) is preloaded; the page asks for the others as their piece
// comes near.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--f-archivo", display: "swap" })
const martian = Martian_Mono({ subsets: ["latin"], axes: ["wdth"], variable: "--f-martian", display: "swap", preload: false })
const bodoni = Bodoni_Moda({ subsets: ["latin"], axes: ["opsz"], variable: "--f-bodoni", display: "swap", preload: false })
const urbanist = Urbanist({ subsets: ["latin"], variable: "--f-urbanist", display: "swap", preload: false })

export const pieceFonts = [archivo, martian, bodoni, urbanist].map((font) => font.style.fontFamily)

// Marks the document before the first paint so the stacked no-script layout
// never flashes before the stage.
const mark = `document.documentElement.classList.add("js")`

export function CreativeShell({ language, children }: { language: SiteLanguage; children: ReactNode }) {
  return (
    <html
      lang={language}
      className={[archivo.variable, martian.variable, bodoni.variable, urbanist.variable].join(" ")}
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
