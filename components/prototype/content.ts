// Prototype content. English copy duplicated from components/hero.tsx,
// components/projects.tsx, components/footer.tsx and
// components/payment-retries-case.tsx so the prototype does not import from
// files that are being edited. Nothing here is new copy; if the prototype is
// adopted, read from the originals instead.

export const hero = {
  name: ["Ricardo", "Madeira"],
  role: "Full Stack Developer",
  location: "Portugal, remote",
  description:
    "Full stack developer with four years building web applications that run in production. React, Next.js and TypeScript on the front end; Python, FastAPI and .NET on the back end. I have delivered RAG pipelines and LLM features, a geospatial portal for the public administration, and payment and back-office systems.",
  seeWork: "See the work",
  contact: "Contact",
  experienceLabel: "Experience",
  employers: ["Winning", "Betacode", "CoderStein"],
  domainsLabel: "Domains",
  domains: [
    { label: "RAG and LLM features", project: "STARK", href: "#project-stark", glyph: "pipeline" },
    { label: "Geospatial portals (GIS)", project: "GIS Project", href: "#project-gis", glyph: "layers" },
    { label: "Payments and back offices", project: "Aorus Tale", href: "#project-aorus-tale", glyph: "flow" },
  ],
  stackLabel: "Stack",
  stack: [
    { layer: "Front end", items: "React, Next.js, TypeScript" },
    { layer: "Back end", items: "Python, FastAPI, .NET" },
    { layer: "Data", items: "PostgreSQL, SQL Server" },
  ],
} as const

export type VisualKind = "layers" | "flow" | "pipeline"

export interface ProtoProject {
  id: string
  visual: VisualKind
  visualLabel: string
  title: string
  subtitle: string
  meta?: string
  url?: string
  caseHref?: string
  tags: string[]
  highlights: string[]
  description: string
  stats?: { value: number; label: string }[]
  details: { label: string; value: string }[]
}

export const projectsSection = {
  title: "What I've built",
  label: "Projects",
  more: "More projects on request",
  caseStudy: "Read the case study",
  viewProject: "View project",
  details: "Details",
}

export const projects: ProtoProject[] = [
  {
    id: "gis",
    visual: "layers",
    visualLabel:
      "Diagram: three stacked map layers. Their order comes from the GeoServer layer group, is read through GetCapabilities and followed by the viewer.",
    title: "GIS Project",
    subtitle: "Geospatial portal for the public administration",
    meta: "Winning, May 2026 to present",
    tags: ["React", "TypeScript", ".NET 10", "PostGIS", "GeoServer"],
    highlights: [
      "React geoportal on GeoServer WMS and layer groups",
      "PostGIS and SQL Server behind a .NET 10 API, GeoMedia data migrated",
      "Vitest, Playwright and xUnit, CI on Azure DevOps",
    ],
    description:
      "A publicly accessible geospatial portal. I work on both sides: React, TypeScript and Vite on the front end, .NET 10 on the back end, with PostgreSQL/PostGIS and SQL Server underneath. The geoportal lets people search and filter map layers, read dynamic legends and generate documents for print.",
    details: [
      {
        label: "Geospatial services",
        value:
          "GeoServer (WMS and layer groups), GeoNetwork for metadata, pygeoapi and Martin, with ScalarGIS as the viewer, all wired together in Docker Compose.",
      },
      {
        label: "Back office",
        value:
          "Manages the layers and the records of territorial and planning restrictions: easements, restrictions and land-use plans.",
      },
      { label: "Legacy data", value: "Migration of data from an older GeoMedia system." },
      {
        label: "Layer order",
        value:
          "It comes from the GeoServer layer group and the front end follows GetCapabilities, instead of re-sorting on the client.",
      },
      {
        label: "Testing",
        value:
          "Vitest, Playwright and xUnit, CI pipelines on Azure DevOps, and acceptance criteria checked with the client.",
      },
    ],
  },
  {
    id: "aorus-tale",
    visual: "flow",
    visualLabel:
      "Diagram: one order with two payment attempts. Attempt 1 is declined and the order stays open. Attempt 2 is approved and the order is marked paid and delivered.",
    title: "Aorus Tale",
    subtitle: "Website and operations system for an online game",
    meta: "Since May 2026",
    url: "https://www.aorustale.com/",
    caseHref: "/case-studies/payment-retries",
    tags: ["Next.js", "TypeScript", "Supabase", "Mercado Pago", "SQL Server"],
    highlights: [
      "Voice rooms on LiveKit, with screen share and Krisp noise suppression",
      "Mercado Pago payments with signature-checked webhooks",
      "Game databases reached only through a signed Node service",
    ],
    description:
      "The website and operations system around an online game. Players get a dashboard, forum, clan pages, a store and voice rooms. Staff get a back office for orders, support, moderation and content. I built it end to end, including the service that lets the site read and act on the game's databases.",
    stats: [
      { value: 71, label: "pages" },
      { value: 233, label: "API routes" },
      { value: 59, label: "database migrations" },
    ],
    details: [
      {
        label: "Game data",
        value:
          "The game's databases are reached only through a signed HTTP service with a fixed list of actions, never directly from the site.",
      },
      {
        label: "Payments",
        value:
          "Mercado Pago with signature-checked webhooks. A declined retry no longer cancels an order that is approved later. Freight quotes through the Melhor Envio API. Order status updates over Supabase Realtime channels.",
      },
      {
        label: "Back office",
        value:
          "About 35 pages: users, bans, coupons, orders, reconciliation, shipments, tickets, CMS and moderation.",
      },
      {
        label: "Analytics",
        value:
          "Admin charts in Recharts for active players and revenue. A separate 5-minute sampler keeps peak history from being overwritten.",
      },
      {
        label: "Voice rooms",
        value:
          "WebRTC rooms on LiveKit. The server issues short-lived room tokens and the browser joins with livekit-client, with screen share, Krisp noise suppression, chat and moderation.",
      },
    ],
  },
  {
    id: "stark",
    visual: "pipeline",
    visualLabel:
      "Diagram: a query goes to semantic search over ChromaDB embeddings and to BM25, both feed a cross-encoder reranker, and the result goes to local inference through Ollama.",
    title: "STARK",
    subtitle: "Local document assistant",
    url: "https://stark-snowy.vercel.app/",
    tags: ["RAG", "Next.js", "FastAPI", "ChromaDB", "Ollama"],
    highlights: [
      "Hybrid retrieval: ChromaDB embeddings plus BM25, reranked by a cross-encoder",
      "Whisper transcription and OCR for audio and scanned files",
      "Local inference through Ollama, no API cost",
    ],
    description:
      "A document assistant that works on private files entirely on the device, with a full RAG pipeline for searching and answering over them.",
    details: [
      { label: "Retrieval", value: "Hybrid: semantic search, BM25 and a cross-encoder reranker." },
      {
        label: "Inputs",
        value: "OCR, Whisper audio transcription, several document formats and persistent memory.",
      },
      {
        label: "Runs locally",
        value: "Through Ollama, with no API cost and no data leaving the machine.",
      },
    ],
  },
]

export const totalProjects = 5

export const contact = {
  label: "Contact",
  title: "Open to new projects.",
  body: "Email is the quickest way to reach me. I answer in English, Portuguese or Spanish.",
  rights: "© 2026 Ricardo Madeira",
  copyEmail: "Copy email",
  copied: "Copied",
}

export const strip = {
  label: "Interactions",
  title: "Micro-interactions",
  groups: { buttons: "Buttons", links: "Links", tags: "Tags", feedback: "Feedback", numbers: "Numbers" },
}
