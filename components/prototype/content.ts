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
    { label: "RAG and LLM features", project: "STARK", href: "#project-stark", layer: "pipeline" },
    { label: "Geospatial portals (GIS)", project: "GIS Project", href: "#project-gis", layer: "map" },
    { label: "Payments and back offices", project: "Aorus Tale", href: "#project-aorus-tale", layer: "flow" },
  ],
  stackLabel: "Stack",
  stack: [
    { layer: "Front end", items: "React, Next.js, TypeScript" },
    { layer: "Back end", items: "Python, FastAPI, .NET" },
    { layer: "Data", items: "PostgreSQL, SQL Server" },
  ],
} as const

export type VisualKind = "layers" | "flow" | "pipeline" | "draft" | "events"

export interface ProtoStep {
  group?: string
  text: string
}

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
  // Screenshots of the live site, in public/projects. Unaltered 1600x1000
  // captures; labels and alt text only say what is on screen.
  shots?: { src: string; label: string; alt: string }[]
  // Diagram states, in scroll order. Text is taken from the project copy and,
  // for Aorus Tale, from the flow in components/payment-retries-case.tsx.
  steps: ProtoStep[]
}

export const projectsSection = {
  title: "What I've built",
  label: "Projects",
  more: "More projects on request",
  caseStudy: "Read the case study",
  viewProject: "View project",
  details: "Details",
  site: "Site",
  diagram: "Diagram",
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
    steps: [
      { text: "Layer order comes from the GeoServer layer group" },
      { text: "Search and filter map layers" },
      { text: "Read dynamic legends" },
      { text: "Generate documents for print" },
    ],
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
    shots: [
      {
        src: "/projects/aorus-home.jpg",
        label: "Home",
        alt: "Screenshot of the Aorus Tale home page, in Portuguese, with the game's title art and a button to start playing.",
      },
      {
        src: "/projects/aorus-forum.jpg",
        label: "Forum",
        alt: "Screenshot of the Aorus Tale forum, in Portuguese: announcement and community categories beside a server status panel.",
      },
      {
        src: "/projects/aorus-rankings.jpg",
        label: "Rankings",
        alt: "Screenshot of the Aorus Tale rankings page, in Portuguese, with ranking and class filters.",
      },
    ],
    steps: [
      { group: "Before", text: "Attempt 1 is declined" },
      { group: "Before", text: "Order cancelled" },
      { group: "Before", text: "Attempt 2 is approved" },
      { group: "Before", text: "Fulfilment refuses: paid, nothing delivered" },
      { group: "After", text: "Attempt 1 is declined" },
      { group: "After", text: "Order stays open" },
      { group: "After", text: "Attempt 2 is approved" },
      { group: "After", text: "Order marked paid and delivered" },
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
    shots: [
      {
        src: "/projects/stark-home.jpg",
        label: "Landing page",
        alt: "Screenshot of the STARK landing page: a headline beside a panel with an example question, its answer and the two source passages it cites.",
      },
    ],
    steps: [
      { text: "Query over private files" },
      { text: "Semantic search and BM25" },
      { text: "Cross-encoder reranker" },
      { text: "Local inference through Ollama" },
    ],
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
  {
    id: "draft",
    visual: "draft",
    visualLabel:
      "Diagram: a questionnaire is answered from a company knowledge base. Questions go to vector search over Pinecone embeddings, LangChain generates the answers, with Groq in production and Ollama locally.",
    title: "Draft",
    subtitle: "RFP and security questionnaire automation",
    url: "https://draft-pink.vercel.app",
    tags: ["LangChain", "Pinecone", "Next.js", "FastAPI"],
    highlights: [
      "RAG with LangChain and Pinecone embeddings",
      "Groq in production, Ollama locally",
      "GitHub Actions CI/CD to Vercel and Render",
    ],
    description:
      "An AI-assisted workflow for filling in RFPs and security questionnaires from a company knowledge base: document retrieval and answer generation with LangChain, embeddings and vector search.",
    shots: [
      {
        src: "/projects/draft-home.jpg",
        label: "Landing page",
        alt: "Screenshot of the Draft landing page, with its headline and an Open workspace button.",
      },
      {
        src: "/projects/draft-inspect.jpg",
        label: "Answer Inspector",
        alt: "Screenshot of Draft's Answer Inspector screen: a question field and a Run button, with the workspace navigation on the left.",
      },
    ],
    steps: [
      { text: "RFPs and security questionnaires" },
      { text: "Document retrieval: embeddings and vector search" },
      { text: "Answer generation with LangChain" },
      { text: "Groq in production, Ollama locally" },
    ],
    details: [
      {
        label: "Embeddings",
        value: "Cloud and local flows, with Groq in production and Ollama locally.",
      },
      { label: "Delivery", value: "CI/CD with GitHub Actions, deployed on Vercel and Render." },
    ],
  },
  {
    id: "coderstein-events",
    visual: "events",
    visualLabel:
      "Diagram: reusable components feed two production interfaces, LangChain features are wired into those interfaces, and Jest unit and end-to-end tests sit underneath.",
    title: "CoderStein Events",
    subtitle: "Enterprise event management platform",
    meta: "CoderStein Portugal, July 2023 to July 2024",
    tags: ["React", "Next.js", "Astro", "TypeScript", "Tailwind CSS"],
    highlights: [
      "Reusable React, Next.js and Astro components in TypeScript and Tailwind",
      "LangChain features wired into production interfaces",
      "Jest unit and end-to-end tests",
    ],
    description:
      "A large-scale event management platform used in complex workflows. I built and maintained reusable UI components and added LangChain-based AI features to the production interfaces.",
    steps: [
      { text: "Reusable React, Next.js and Astro components" },
      { text: "LangChain features wired into production interfaces" },
      { text: "Jest unit and end-to-end tests" },
    ],
    details: [
      { label: "Testing", value: "Unit and end-to-end tests with Jest, to cut regressions." },
      {
        label: "Team",
        value: "A fully remote engineering team, with code reviews and iterative delivery.",
      },
    ],
  },
]

export const flowLabels = { before: "Before", after: "After" }

// Employers and dates as written in components/projects.tsx and
// app/llms.txt/route.ts. Betacode's start month is not given anywhere on the
// site, so the timeline marks 2024 as approximate instead of picking a month.
// Months are counted from January 2023.
export const experience = {
  label: "Experience",
  title: "Where I've worked",
  axisStart: 2023,
  axisYears: 4,
  approxNote: "Hatched: month not given",
  items: [
    {
      name: "Winning",
      dates: "May 2026 to present",
      note: "Full stack developer on a public geospatial portal for the public administration.",
      start: 40,
      end: 48,
      open: true,
    },
    {
      name: "Betacode",
      dates: "2024 to May 2026",
      note: "Next.js, React, Python and FastAPI applications in production, including RAG pipelines and LLM integrations.",
      approxStart: 12,
      start: 24,
      end: 41,
    },
    {
      name: "CoderStein Portugal",
      dates: "July 2023 to July 2024",
      note: "Frontend on a large-scale event management platform.",
      start: 6,
      end: 19,
    },
  ] as { name: string; dates: string; note: string; start: number; end: number; approxStart?: number; open?: boolean }[],
}

export const palette = {
  open: "Go to",
  title: "Command palette",
  placeholder: "Search",
  empty: "No matches",
  sections: "Sections",
  projects: "Projects",
  actions: "Actions",
  theme: "Switch theme",
}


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
