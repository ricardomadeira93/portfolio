import { aorusTitle, aorusUrl, aorusCasePath } from "./aorus-case"
import type { SiteLanguage } from "./site"

export interface Project {
  title: string
  subtitle: string
  meta?: string
  url?: string
  caseHref?: string
  tags: string[]
  description: string
  details: { label: string; value: string }[]
}

export const projects: Record<SiteLanguage, Project[]> = {
  en: [
    {
      title: aorusTitle,
      subtitle: "Community site, player dashboard and back office for a private game server",
      meta: "Since May 2026, for the server's owner",
      url: aorusUrl,
      caseHref: aorusCasePath,
      tags: ["Next.js", "TypeScript", "Supabase", "SQL Server", "Mercado Pago"],
      description:
        "The community site of a private online game server. One Next.js codebase serves three groups: visitors reading news, guides and rankings, players with a dashboard, forum, clan pages and store, and staff running orders, support, moderation and content from a back office. I am its only developer: I built it and maintain it for the server's owner, including the signed service on a VPS that is the only way the site reaches the game's SQL Server databases.",
      details: [
        {
          label: "Size",
          value: "71 pages, 230 API routes and 59 database migrations, counted in the repository on 2 December 2026.",
        },
        {
          label: "Game data",
          value:
            "The game's databases are reached only through a Node service on a VPS. Every request is signed with HMAC and carries a one-time ID, and the service accepts a fixed list of 39 actions.",
        },
        {
          label: "Payments",
          value:
            "Mercado Pago with signature-checked webhooks and a reconciliation job. A declined retry no longer cancels an order that is approved later. Freight quotes from Melhor Envio are signed, so the price cannot be edited in the browser.",
        },
        {
          label: "Back office",
          value:
            "29 admin pages: users, bans, coupons, orders, reconciliation, shipments, tickets, CMS and moderation.",
        },
        {
          label: "Analytics",
          value:
            "Admin charts in Recharts for active players and revenue. A separate 5-minute sampler keeps peak history from being overwritten.",
        },
        {
          label: "Voice rooms",
          value:
            "WebRTC rooms on LiveKit from September 2026. Voice was switched off on 1 December 2026 and the text chat stayed.",
        },
      ],
    },
    {
      title: "GIS Project",
      subtitle: "Geospatial portal for public administration",
      meta: "Winning, May 2026 to present",
      tags: ["React", "TypeScript", ".NET 10", "PostGIS", "GeoServer"],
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
        {
          label: "Legacy data",
          value: "Migration of data from an older GeoMedia system.",
        },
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
      title: "STARK",
      subtitle: "Local document assistant",
      url: "https://stark-snowy.vercel.app/",
      tags: ["RAG", "Next.js", "FastAPI", "ChromaDB", "Ollama"],
      description:
        "A document assistant that works on private files entirely on the device, with a full RAG pipeline for searching and answering over them.",
      details: [
        {
          label: "Retrieval",
          value: "Hybrid: semantic search, BM25 and a cross-encoder reranker.",
        },
        {
          label: "Inputs",
          value:
            "OCR, Whisper audio transcription, several document formats and persistent memory.",
        },
        {
          label: "Runs locally",
          value:
            "Through Ollama, with no API cost and no data leaving the machine.",
        },
      ],
    },
    {
      title: "Draft",
      subtitle: "RFP and security questionnaire automation",
      url: "https://draft-pink.vercel.app",
      tags: ["LangChain", "Pinecone", "Next.js", "FastAPI"],
      description:
        "An AI-assisted workflow for filling in RFPs and security questionnaires from a company knowledge base: document retrieval and answer generation with LangChain, embeddings and vector search.",
      details: [
        {
          label: "Embeddings",
          value: "Cloud and local flows, with Groq in production and Ollama locally.",
        },
        {
          label: "Delivery",
          value: "CI/CD with GitHub Actions, deployed on Vercel and Render.",
        },
      ],
    },
    {
      title: "CoderStein Events",
      subtitle: "Enterprise event management platform",
      meta: "CoderStein Portugal, July 2023 to July 2024",
      tags: ["React", "Next.js", "Astro", "TypeScript", "Tailwind CSS"],
      description:
        "A large-scale event management platform used in complex workflows. I built and maintained reusable UI components and added LangChain-based AI features to the production interfaces.",
      details: [
        {
          label: "Testing",
          value: "Unit and end-to-end tests with Jest, to cut regressions.",
        },
        {
          label: "Team",
          value:
            "A fully remote engineering team, with code reviews and iterative delivery.",
        },
      ],
    },
  ],
  "pt-PT": [
    {
      title: aorusTitle,
      subtitle: "Site de comunidade, área de jogador e backoffice para um servidor privado de um jogo",
      meta: "Desde maio de 2026, para o dono do servidor",
      url: aorusUrl,
      caseHref: aorusCasePath,
      tags: ["Next.js", "TypeScript", "Supabase", "SQL Server", "Mercado Pago"],
      description:
        "O site de comunidade de um servidor privado de um jogo online. Uma única base de código Next.js serve três públicos: visitantes que leem notícias, guias e rankings, jogadores com dashboard, fórum, páginas de clãs e loja, e a equipa, que gere pedidos, suporte, moderação e conteúdo num backoffice. Sou o único programador: construí-o e mantenho-o para o dono do servidor, incluindo o serviço assinado numa VPS que é a única via do site para as bases de dados SQL Server do jogo.",
      details: [
        {
          label: "Dimensão",
          value: "71 páginas, 230 rotas de API e 59 migrações de base de dados, contadas no repositório a 2 de dezembro de 2026.",
        },
        {
          label: "Dados do jogo",
          value:
            "As bases de dados do jogo só são acedidas através de um serviço Node numa VPS. Cada pedido é assinado com HMAC e leva um ID de uso único, e o serviço aceita uma lista fixa de 39 ações.",
        },
        {
          label: "Pagamentos",
          value:
            "Mercado Pago com webhooks de assinatura verificada e uma tarefa de reconciliação. Uma nova tentativa recusada já não cancela um pedido aprovado mais tarde. As cotações de frete do Melhor Envio são assinadas, por isso o preço não pode ser alterado no browser.",
        },
        {
          label: "Backoffice",
          value:
            "29 páginas de administração: utilizadores, banimentos, cupões, pedidos, reconciliação, envios, tickets, CMS e moderação.",
        },
        {
          label: "Analítica",
          value:
            "Gráficos de administração em Recharts para jogadores ativos e receita. Um amostrador separado, de 5 em 5 minutos, impede que o histórico de picos seja apagado.",
        },
        {
          label: "Salas de voz",
          value:
            "Salas WebRTC em LiveKit desde setembro de 2026. A voz foi desligada a 1 de dezembro de 2026 e o chat de texto ficou.",
        },
      ],
    },
    {
      title: "Projeto GIS",
      subtitle: "Portal geoespacial para a administração pública",
      meta: "Winning, desde maio de 2026",
      tags: ["React", "TypeScript", ".NET 10", "PostGIS", "GeoServer"],
      description:
        "Portal geoespacial de acesso público. Trabalho nas duas pontas: React, TypeScript e Vite no frontend, .NET 10 no backend, com PostgreSQL/PostGIS e SQL Server por baixo. O geoportal permite pesquisar e filtrar camadas, ver legendas dinâmicas e gerar documentos para impressão.",
      details: [
        {
          label: "Serviços geoespaciais",
          value:
            "GeoServer (WMS e grupos de camadas), GeoNetwork para metadados, pygeoapi e Martin, com o ScalarGIS como visualizador, tudo integrado em Docker Compose.",
        },
        {
          label: "Backoffice",
          value:
            "Gere as camadas e os registos de condicionantes territoriais e de planeamento: servidões, restrições e planos de ordenamento.",
        },
        {
          label: "Dados legados",
          value: "Migração de dados de um sistema GeoMedia anterior.",
        },
        {
          label: "Ordem das camadas",
          value:
            "Vem do grupo de camadas do GeoServer e o frontend segue o GetCapabilities, em vez de reordenar no cliente.",
        },
        {
          label: "Testes",
          value:
            "Vitest, Playwright e xUnit, pipelines de CI no Azure DevOps e validação dos critérios de aceitação junto do cliente.",
        },
      ],
    },
    {
      title: "STARK",
      subtitle: "Assistente de documentos local",
      url: "https://stark-snowy.vercel.app/",
      tags: ["RAG", "Next.js", "FastAPI", "ChromaDB", "Ollama"],
      description:
        "Assistente de documentos que trabalha sobre ficheiros privados inteiramente no dispositivo, com um pipeline RAG completo para pesquisar e responder.",
      details: [
        {
          label: "Recuperação",
          value:
            "Híbrida: pesquisa semântica, BM25 e reranking com cross-encoder.",
        },
        {
          label: "Entradas",
          value:
            "OCR, transcrição de áudio com Whisper, vários formatos de documento e memória persistente.",
        },
        {
          label: "Corre localmente",
          value:
            "Através do Ollama, sem custos de API e sem que os dados saiam da máquina.",
        },
      ],
    },
    {
      title: "Draft",
      subtitle: "Automação de RFPs e questionários de segurança",
      url: "https://draft-pink.vercel.app",
      tags: ["LangChain", "Pinecone", "Next.js", "FastAPI"],
      description:
        "Fluxo assistido por IA para preencher RFPs e questionários de segurança a partir de uma base de conhecimento da empresa: recuperação de documentos e geração de respostas com LangChain, embeddings e pesquisa vetorial.",
      details: [
        {
          label: "Embeddings",
          value:
            "Fluxos na cloud e locais, com Groq em produção e Ollama em ambiente local.",
        },
        {
          label: "Entrega",
          value: "CI/CD com GitHub Actions, deploy na Vercel e na Render.",
        },
      ],
    },
    {
      title: "CoderStein Events",
      subtitle: "Plataforma empresarial de gestão de eventos",
      meta: "CoderStein Portugal, julho de 2023 a julho de 2024",
      tags: ["React", "Next.js", "Astro", "TypeScript", "Tailwind CSS"],
      description:
        "Plataforma de gestão de eventos de grande escala, usada em fluxos de trabalho complexos. Desenvolvi e mantive componentes de UI reutilizáveis e integrei funcionalidades de IA baseadas em LangChain nas interfaces em produção.",
      details: [
        {
          label: "Testes",
          value:
            "Testes unitários e end-to-end com Jest, para reduzir regressões.",
        },
        {
          label: "Equipa",
          value:
            "Equipa de engenharia totalmente remota, com revisões de código e entregas iterativas.",
        },
      ],
    },
  ],
  es: [
    {
      title: aorusTitle,
      subtitle: "Sitio de comunidad, panel de jugador y backoffice para un servidor privado de un juego",
      meta: "Desde mayo de 2026, para el dueño del servidor",
      url: aorusUrl,
      caseHref: aorusCasePath,
      tags: ["Next.js", "TypeScript", "Supabase", "SQL Server", "Mercado Pago"],
      description:
        "El sitio de comunidad de un servidor privado de un juego online. Una sola base de código Next.js sirve a tres públicos: visitantes que leen noticias, guías y rankings, jugadores con panel, foro, páginas de clanes y tienda, y el equipo, que gestiona pedidos, soporte, moderación y contenido desde un backoffice. Soy su único desarrollador: lo construí y lo mantengo para el dueño del servidor, incluido el servicio firmado en un VPS que es la única vía del sitio hacia las bases de datos SQL Server del juego.",
      details: [
        {
          label: "Tamaño",
          value: "71 páginas, 230 rutas de API y 59 migraciones de base de datos, contadas en el repositorio el 2 de diciembre de 2026.",
        },
        {
          label: "Datos del juego",
          value:
            "Las bases de datos del juego solo se alcanzan a través de un servicio Node en un VPS. Cada petición va firmada con HMAC y lleva un ID de un solo uso, y el servicio acepta una lista fija de 39 acciones.",
        },
        {
          label: "Pagos",
          value:
            "Mercado Pago con webhooks de firma verificada y una tarea de conciliación. Un reintento rechazado ya no cancela un pedido aprobado más tarde. Las cotizaciones de envío de Melhor Envio van firmadas, así que el precio no se puede cambiar en el navegador.",
        },
        {
          label: "Backoffice",
          value:
            "29 páginas de administración: usuarios, bloqueos, cupones, pedidos, conciliación, envíos, tickets, CMS y moderación.",
        },
        {
          label: "Analítica",
          value:
            "Gráficos de administración en Recharts de jugadores activos e ingresos. Un muestreador aparte, cada 5 minutos, evita que se sobrescriba el historial de picos.",
        },
        {
          label: "Salas de voz",
          value:
            "Salas WebRTC en LiveKit desde septiembre de 2026. La voz se apagó el 1 de diciembre de 2026 y el chat de texto se quedó.",
        },
      ],
    },
    {
      title: "Proyecto GIS",
      subtitle: "Portal geoespacial para la administración pública",
      meta: "Winning, desde mayo de 2026",
      tags: ["React", "TypeScript", ".NET 10", "PostGIS", "GeoServer"],
      description:
        "Portal geoespacial de acceso público. Trabajo en las dos puntas: React, TypeScript y Vite en el frontend, .NET 10 en el backend, con PostgreSQL/PostGIS y SQL Server debajo. El geoportal permite buscar y filtrar capas, ver leyendas dinámicas y generar documentos para impresión.",
      details: [
        {
          label: "Servicios geoespaciales",
          value:
            "GeoServer (WMS y grupos de capas), GeoNetwork para metadatos, pygeoapi y Martin, con ScalarGIS como visor, todo integrado en Docker Compose.",
        },
        {
          label: "Backoffice",
          value:
            "Gestiona las capas y los registros de condicionantes territoriales y de planeamiento: servidumbres, restricciones y planes de ordenación.",
        },
        {
          label: "Datos heredados",
          value: "Migración de datos desde un sistema GeoMedia anterior.",
        },
        {
          label: "Orden de las capas",
          value:
            "Viene del grupo de capas de GeoServer y el frontend sigue el GetCapabilities, en lugar de reordenar en el cliente.",
        },
        {
          label: "Pruebas",
          value:
            "Vitest, Playwright y xUnit, pipelines de CI en Azure DevOps y validación de los criterios de aceptación con el cliente.",
        },
      ],
    },
    {
      title: "STARK",
      subtitle: "Asistente de documentos local",
      url: "https://stark-snowy.vercel.app/",
      tags: ["RAG", "Next.js", "FastAPI", "ChromaDB", "Ollama"],
      description:
        "Asistente de documentos que trabaja sobre archivos privados íntegramente en el dispositivo, con un pipeline RAG completo para buscar y responder.",
      details: [
        {
          label: "Recuperación",
          value:
            "Híbrida: búsqueda semántica, BM25 y reranking con cross-encoder.",
        },
        {
          label: "Entradas",
          value:
            "OCR, transcripción de audio con Whisper, varios formatos de documento y memoria persistente.",
        },
        {
          label: "Se ejecuta en local",
          value:
            "Con Ollama, sin costes de API y sin que los datos salgan de la máquina.",
        },
      ],
    },
    {
      title: "Draft",
      subtitle: "Automatización de RFP y cuestionarios de seguridad",
      url: "https://draft-pink.vercel.app",
      tags: ["LangChain", "Pinecone", "Next.js", "FastAPI"],
      description:
        "Flujo asistido por IA para completar RFP y cuestionarios de seguridad a partir de una base de conocimiento de la empresa: recuperación de documentos y generación de respuestas con LangChain, embeddings y búsqueda vectorial.",
      details: [
        {
          label: "Embeddings",
          value:
            "Flujos en la nube y locales, con Groq en producción y Ollama en local.",
        },
        {
          label: "Entrega",
          value: "CI/CD con GitHub Actions, despliegue en Vercel y Render.",
        },
      ],
    },
    {
      title: "CoderStein Events",
      subtitle: "Plataforma empresarial de gestión de eventos",
      meta: "CoderStein Portugal, de julio de 2023 a julio de 2024",
      tags: ["React", "Next.js", "Astro", "TypeScript", "Tailwind CSS"],
      description:
        "Plataforma de gestión de eventos de gran escala, usada en flujos de trabajo complejos. Desarrollé y mantuve componentes de UI reutilizables e integré funcionalidades de IA basadas en LangChain en las interfaces en producción.",
      details: [
        {
          label: "Pruebas",
          value:
            "Pruebas unitarias y end-to-end con Jest, para reducir regresiones.",
        },
        {
          label: "Equipo",
          value:
            "Equipo de ingeniería totalmente remoto, con revisiones de código y entregas iterativas.",
        },
      ],
    },
  ],
}

// The few things a recruiter should not miss, per project. Every line repeats
// a fact that is already in the card or in the CV.
export const highlights: Record<SiteLanguage, Record<string, string[]>> = {
  en: {
    "GIS Project": [
      "React geoportal on GeoServer WMS and layer groups",
      "PostGIS and SQL Server behind a .NET 10 API, GeoMedia data migrated",
      "Vitest, Playwright and xUnit, CI on Azure DevOps",
    ],
    [aorusTitle]: [
      "One codebase for public visitors, logged-in players and staff",
      "Mercado Pago payments with signature-checked webhooks",
      "Game databases reached only through a signed Node service",
    ],
    STARK: [
      "Hybrid retrieval: ChromaDB embeddings plus BM25, reranked by a cross-encoder",
      "Whisper transcription and OCR for audio and scanned files",
      "Local inference through Ollama, no API cost",
    ],
    Draft: [
      "RAG with LangChain and Pinecone embeddings",
      "Groq in production, Ollama locally",
      "GitHub Actions CI/CD to Vercel and Render",
    ],
    "CoderStein Events": [
      "Reusable React, Next.js and Astro components in TypeScript and Tailwind",
      "LangChain features wired into production interfaces",
      "Jest unit and end-to-end tests",
    ],
  },
  "pt-PT": {
    "Projeto GIS": [
      "Geoportal em React sobre WMS e grupos de camadas do GeoServer",
      "PostGIS e SQL Server atrás de uma API .NET 10, dados do GeoMedia migrados",
      "Vitest, Playwright e xUnit, CI no Azure DevOps",
    ],
    [aorusTitle]: [
      "Uma base de código para visitantes, jogadores com sessão iniciada e equipa",
      "Pagamentos Mercado Pago com webhooks de assinatura verificada",
      "Bases de dados do jogo acedidas só através de um serviço Node assinado",
    ],
    STARK: [
      "Recuperação híbrida: embeddings em ChromaDB mais BM25, com reranking por cross-encoder",
      "Transcrição com Whisper e OCR para áudio e ficheiros digitalizados",
      "Inferência local com Ollama, sem custos de API",
    ],
    Draft: [
      "RAG com LangChain e embeddings no Pinecone",
      "Groq em produção, Ollama em local",
      "CI/CD com GitHub Actions para Vercel e Render",
    ],
    "CoderStein Events": [
      "Componentes reutilizáveis em React, Next.js e Astro, com TypeScript e Tailwind",
      "Funcionalidades LangChain integradas em interfaces em produção",
      "Testes unitários e end-to-end com Jest",
    ],
  },
  es: {
    "Proyecto GIS": [
      "Geoportal en React sobre WMS y grupos de capas de GeoServer",
      "PostGIS y SQL Server detrás de una API .NET 10, datos de GeoMedia migrados",
      "Vitest, Playwright y xUnit, CI en Azure DevOps",
    ],
    [aorusTitle]: [
      "Una base de código para visitantes, jugadores con sesión iniciada y equipo",
      "Pagos con Mercado Pago y webhooks de firma verificada",
      "Bases de datos del juego alcanzadas solo a través de un servicio Node firmado",
    ],
    STARK: [
      "Recuperación híbrida: embeddings en ChromaDB más BM25, con reranking por cross-encoder",
      "Transcripción con Whisper y OCR para audio y archivos escaneados",
      "Inferencia local con Ollama, sin costes de API",
    ],
    Draft: [
      "RAG con LangChain y embeddings en Pinecone",
      "Groq en producción, Ollama en local",
      "CI/CD con GitHub Actions hacia Vercel y Render",
    ],
    "CoderStein Events": [
      "Componentes reutilizables en React, Next.js y Astro, con TypeScript y Tailwind",
      "Funcionalidades LangChain integradas en interfaces en producción",
      "Pruebas unitarias y end-to-end con Jest",
    ],
  },
}

// Screenshots of the live sites, keyed by project URL so all languages share them.
export const screenshots: Record<string, string> = {
  ...(aorusUrl ? { [aorusUrl]: "/projects/aorus-home.jpg" } : {}),
  "https://stark-snowy.vercel.app/": "/projects/stark-home.jpg",
  "https://draft-pink.vercel.app": "/projects/draft-home.jpg",
}

// Stable URL slugs, in the same order as the project lists above.
export const projectSlugs = ["aorus-tale", "gis", "stark", "draft", "coderstein-events"] as const

export type ProjectSlug = (typeof projectSlugs)[number]

// What the home page draws beside each project: a diagram, the steps it is
// walked through, and screenshots of the live site where there is one. Every
// step repeats a fact already in the project copy above or, for Aorus Tale,
// the before and after flow of the payment retries case study.

export type DiagramKind = "layers" | "flow" | "pipeline" | "draft" | "events"

export interface ProjectStep {
  group?: string
  text: string
}

export interface ProjectShot {
  src: string
  label: string
  alt: string
}

export interface ProjectShowcase {
  diagram: DiagramKind
  // Read out in place of the diagram, which is drawn as an image.
  diagramLabel: string
  steps: ProjectStep[]
  shots?: ProjectShot[]
  // Set when the image is not the project itself but a stand-in for work that
  // cannot be shown: no browser frame, its own tab label and a credit line.
  standIn?: { label: string; credit: string }
}

// Unaltered 1600x1000 captures in public/projects, shared by every language.
const shotFiles = {
  aorusHome: "/projects/aorus-home.jpg",
  aorusForum: "/projects/aorus-forum.jpg",
  aorusRankings: "/projects/aorus-rankings.jpg",
  starkHome: "/projects/stark-home.jpg",
  draftHome: "/projects/draft-home.jpg",
  draftInspect: "/projects/draft-inspect.jpg",
  // A public-domain USGS web map of Boulder, Colorado, cropped. Not the client's portal.
  gisMap: "/projects/gis-map.jpg",
}

export const showcase: Record<SiteLanguage, Record<ProjectSlug, ProjectShowcase>> = {
  en: {
    gis: {
      diagram: "layers",
      diagramLabel:
        "Diagram: stacked map layers. Their order comes from the GeoServer layer group, is read through GetCapabilities and followed by the viewer. Each layer has a legend entry, and the map is framed for print.",
      steps: [
        { text: "Layer order comes from the GeoServer layer group" },
        { text: "Search and filter map layers" },
        { text: "Read dynamic legends" },
        { text: "Generate documents for print" },
      ],
      shots: [
        {
          src: shotFiles.gisMap,
          label: "Map",
          alt: "A US Geological Survey web map of Boulder, Colorado, with shaded relief, streets and trails, used as a stand-in for the client's portal.",
        },
      ],
      standIn: { label: "Map", credit: "Map: USGS, public domain. A stand-in: the client's portal is not shown." },
    },
    "aorus-tale": {
      diagram: "flow",
      diagramLabel:
        "Diagram: one order with two payment attempts. Before the fix, attempt 1 is declined, the order is cancelled and fulfilment refuses the approved attempt 2. After it, the order stays open and attempt 2 marks it paid and delivered.",
      steps: [
        { group: "Before: a retry after a declined card is paid but not delivered", text: "Attempt 1 is declined" },
        { group: "Before: a retry after a declined card is paid but not delivered", text: "Order cancelled" },
        { group: "Before: a retry after a declined card is paid but not delivered", text: "Attempt 2 is approved" },
        { group: "Before: a retry after a declined card is paid but not delivered", text: "Fulfilment refuses: paid, nothing delivered" },
        { group: "After: the retry delivers the order", text: "Attempt 1 is declined" },
        { group: "After: the retry delivers the order", text: "Order stays open" },
        { group: "After: the retry delivers the order", text: "Attempt 2 is approved" },
        { group: "After: the retry delivers the order", text: "Order marked paid and delivered" },
      ],
      shots: [
        {
          src: shotFiles.aorusHome,
          label: "Home",
          alt: "Screenshot of the Aorus Tale home page, in Portuguese, with the game's title art and a button to start playing.",
        },
        {
          src: shotFiles.aorusForum,
          label: "Forum",
          alt: "Screenshot of the Aorus Tale forum, in Portuguese: announcement and community categories beside a server status panel.",
        },
        {
          src: shotFiles.aorusRankings,
          label: "Rankings",
          alt: "Screenshot of the Aorus Tale rankings page, in Portuguese, with ranking and class filters.",
        },
      ],
    },
    stark: {
      diagram: "pipeline",
      diagramLabel:
        "Diagram: a query goes to semantic search over ChromaDB embeddings and to BM25, both feed a cross-encoder reranker, and the result goes to local inference through Ollama.",
      steps: [
        { text: "Query over private files" },
        { text: "Semantic search and BM25" },
        { text: "Cross-encoder reranker" },
        { text: "Local inference through Ollama" },
      ],
      shots: [
        {
          src: shotFiles.starkHome,
          label: "Landing page",
          alt: "Screenshot of the STARK landing page: a headline beside a panel with an example question, its answer and the two source passages it cites.",
        },
      ],
    },
    draft: {
      diagram: "draft",
      diagramLabel:
        "Diagram: a questionnaire is answered from a company knowledge base. Questions go to vector search over Pinecone embeddings, LangChain generates the answers, with Groq in production and Ollama locally.",
      steps: [
        { text: "RFPs and security questionnaires" },
        { text: "Document retrieval: embeddings and vector search" },
        { text: "Answer generation with LangChain" },
        { text: "Groq in production, Ollama locally" },
      ],
      shots: [
        {
          src: shotFiles.draftHome,
          label: "Landing page",
          alt: "Screenshot of the Draft landing page, with its headline and an Open workspace button.",
        },
        {
          src: shotFiles.draftInspect,
          label: "Answer Inspector",
          alt: "Screenshot of Draft's Answer Inspector screen: a question field and a Run button, with the workspace navigation on the left.",
        },
      ],
    },
    "coderstein-events": {
      diagram: "events",
      diagramLabel:
        "Diagram: reusable components feed the production interfaces, LangChain features are wired into those interfaces, and Jest unit and end-to-end tests sit underneath.",
      steps: [
        { text: "Reusable React, Next.js and Astro components" },
        { text: "LangChain features wired into production interfaces" },
        { text: "Jest unit and end-to-end tests" },
      ],
    },
  },
  "pt-PT": {
    gis: {
      diagram: "layers",
      diagramLabel:
        "Diagrama: camadas de mapa sobrepostas. A ordem vem do grupo de camadas do GeoServer, é lida através do GetCapabilities e seguida pelo visualizador. Cada camada tem uma entrada na legenda e o mapa está enquadrado para impressão.",
      steps: [
        { text: "A ordem das camadas vem do grupo de camadas do GeoServer" },
        { text: "Pesquisar e filtrar camadas" },
        { text: "Ver legendas dinâmicas" },
        { text: "Gerar documentos para impressão" },
      ],
      shots: [
        {
          src: shotFiles.gisMap,
          label: "Mapa",
          alt: "Um mapa web do Serviço Geológico dos EUA de Boulder, no Colorado, com relevo sombreado, ruas e trilhos, usado em vez do portal do cliente.",
        },
      ],
      standIn: { label: "Mapa", credit: "Mapa: USGS, domínio público. Usado em vez do portal do cliente, que não é mostrado." },
    },
    "aorus-tale": {
      diagram: "flow",
      diagramLabel:
        "Diagrama: uma encomenda com duas tentativas de pagamento. Antes da correção, a tentativa 1 é recusada, a encomenda é cancelada e o cumprimento recusa a tentativa 2, que foi aprovada. Depois da correção, a encomenda continua aberta e a tentativa 2 marca-a como paga e entregue.",
      steps: [
        { group: "Antes: uma nova tentativa após um cartão recusado fica paga mas não entregue", text: "Tentativa 1 recusada" },
        { group: "Antes: uma nova tentativa após um cartão recusado fica paga mas não entregue", text: "Encomenda cancelada" },
        { group: "Antes: uma nova tentativa após um cartão recusado fica paga mas não entregue", text: "Tentativa 2 aprovada" },
        { group: "Antes: uma nova tentativa após um cartão recusado fica paga mas não entregue", text: "O cumprimento recusa: pago, nada entregue" },
        { group: "Depois: a nova tentativa entrega a encomenda", text: "Tentativa 1 recusada" },
        { group: "Depois: a nova tentativa entrega a encomenda", text: "A encomenda continua aberta" },
        { group: "Depois: a nova tentativa entrega a encomenda", text: "Tentativa 2 aprovada" },
        { group: "Depois: a nova tentativa entrega a encomenda", text: "Encomenda marcada como paga e entregue" },
      ],
      shots: [
        {
          src: shotFiles.aorusHome,
          label: "Início",
          alt: "Captura de ecrã da página inicial do Aorus Tale, em português, com a arte do título do jogo e um botão para começar a jogar.",
        },
        {
          src: shotFiles.aorusForum,
          label: "Fórum",
          alt: "Captura de ecrã do fórum do Aorus Tale, em português: categorias de anúncios e da comunidade ao lado de um painel com o estado do servidor.",
        },
        {
          src: shotFiles.aorusRankings,
          label: "Rankings",
          alt: "Captura de ecrã da página de rankings do Aorus Tale, em português, com filtros por ranking e por classe.",
        },
      ],
    },
    stark: {
      diagram: "pipeline",
      diagramLabel:
        "Diagrama: uma consulta segue para a pesquisa semântica sobre embeddings em ChromaDB e para o BM25, ambas alimentam um reranking com cross-encoder e o resultado segue para inferência local com Ollama.",
      steps: [
        { text: "Consulta sobre ficheiros privados" },
        { text: "Pesquisa semântica e BM25" },
        { text: "Reranking com cross-encoder" },
        { text: "Inferência local com Ollama" },
      ],
      shots: [
        {
          src: shotFiles.starkHome,
          label: "Página inicial",
          alt: "Captura de ecrã da página inicial do STARK: um título ao lado de um painel com uma pergunta de exemplo, a resposta e as duas passagens de origem que cita.",
        },
      ],
    },
    draft: {
      diagram: "draft",
      diagramLabel:
        "Diagrama: um questionário é respondido a partir de uma base de conhecimento da empresa. As perguntas seguem para pesquisa vetorial sobre embeddings no Pinecone e o LangChain gera as respostas, com Groq em produção e Ollama em local.",
      steps: [
        { text: "RFPs e questionários de segurança" },
        { text: "Recuperação de documentos: embeddings e pesquisa vetorial" },
        { text: "Geração de respostas com LangChain" },
        { text: "Groq em produção, Ollama em local" },
      ],
      shots: [
        {
          src: shotFiles.draftHome,
          label: "Página inicial",
          alt: "Captura de ecrã da página inicial do Draft, com o título e um botão Open workspace.",
        },
        {
          src: shotFiles.draftInspect,
          label: "Answer Inspector",
          alt: "Captura de ecrã da vista Answer Inspector do Draft: um campo de pergunta e um botão Run, com a navegação do espaço de trabalho à esquerda.",
        },
      ],
    },
    "coderstein-events": {
      diagram: "events",
      diagramLabel:
        "Diagrama: componentes reutilizáveis alimentam as interfaces em produção, as funcionalidades LangChain estão integradas nessas interfaces e os testes unitários e end-to-end com Jest ficam por baixo.",
      steps: [
        { text: "Componentes reutilizáveis em React, Next.js e Astro" },
        { text: "Funcionalidades LangChain integradas em interfaces em produção" },
        { text: "Testes unitários e end-to-end com Jest" },
      ],
    },
  },
  es: {
    gis: {
      diagram: "layers",
      diagramLabel:
        "Diagrama: capas de mapa superpuestas. El orden viene del grupo de capas de GeoServer, se lee a través del GetCapabilities y el visor lo sigue. Cada capa tiene una entrada en la leyenda y el mapa está encuadrado para impresión.",
      steps: [
        { text: "El orden de las capas viene del grupo de capas de GeoServer" },
        { text: "Buscar y filtrar capas" },
        { text: "Ver leyendas dinámicas" },
        { text: "Generar documentos para impresión" },
      ],
      shots: [
        {
          src: shotFiles.gisMap,
          label: "Mapa",
          alt: "Un mapa web del Servicio Geológico de EE. UU. de Boulder, Colorado, con relieve sombreado, calles y senderos, usado en lugar del portal del cliente.",
        },
      ],
      standIn: { label: "Mapa", credit: "Mapa: USGS, dominio público. Se usa en lugar del portal del cliente, que no se muestra." },
    },
    "aorus-tale": {
      diagram: "flow",
      diagramLabel:
        "Diagrama: un pedido con dos intentos de pago. Antes de la corrección, el intento 1 se rechaza, el pedido se cancela y el cumplimiento se niega a actuar cuando el intento 2 se aprueba. Después de la corrección, el pedido sigue abierto y el intento 2 lo marca como pagado y entregado.",
      steps: [
        { group: "Antes: un reintento tras una tarjeta rechazada queda pagado pero no entregado", text: "Intento 1 rechazado" },
        { group: "Antes: un reintento tras una tarjeta rechazada queda pagado pero no entregado", text: "Pedido cancelado" },
        { group: "Antes: un reintento tras una tarjeta rechazada queda pagado pero no entregado", text: "Intento 2 aprobado" },
        { group: "Antes: un reintento tras una tarjeta rechazada queda pagado pero no entregado", text: "El cumplimiento se niega: pagado, nada entregado" },
        { group: "Después: el reintento entrega el pedido", text: "Intento 1 rechazado" },
        { group: "Después: el reintento entrega el pedido", text: "El pedido sigue abierto" },
        { group: "Después: el reintento entrega el pedido", text: "Intento 2 aprobado" },
        { group: "Después: el reintento entrega el pedido", text: "Pedido marcado como pagado y entregado" },
      ],
      shots: [
        {
          src: shotFiles.aorusHome,
          label: "Inicio",
          alt: "Captura de pantalla de la página de inicio de Aorus Tale, en portugués, con el arte del título del juego y un botón para empezar a jugar.",
        },
        {
          src: shotFiles.aorusForum,
          label: "Foro",
          alt: "Captura de pantalla del foro de Aorus Tale, en portugués: categorías de anuncios y de la comunidad junto a un panel con el estado del servidor.",
        },
        {
          src: shotFiles.aorusRankings,
          label: "Rankings",
          alt: "Captura de pantalla de la página de rankings de Aorus Tale, en portugués, con filtros por ranking y por clase.",
        },
      ],
    },
    stark: {
      diagram: "pipeline",
      diagramLabel:
        "Diagrama: una consulta va a la búsqueda semántica sobre embeddings en ChromaDB y a BM25, ambas alimentan un reranking con cross-encoder y el resultado va a la inferencia local con Ollama.",
      steps: [
        { text: "Consulta sobre archivos privados" },
        { text: "Búsqueda semántica y BM25" },
        { text: "Reranking con cross-encoder" },
        { text: "Inferencia local con Ollama" },
      ],
      shots: [
        {
          src: shotFiles.starkHome,
          label: "Página de inicio",
          alt: "Captura de pantalla de la página de inicio de STARK: un titular junto a un panel con una pregunta de ejemplo, su respuesta y los dos pasajes de origen que cita.",
        },
      ],
    },
    draft: {
      diagram: "draft",
      diagramLabel:
        "Diagrama: un cuestionario se responde a partir de una base de conocimiento de la empresa. Las preguntas van a la búsqueda vectorial sobre embeddings en Pinecone y LangChain genera las respuestas, con Groq en producción y Ollama en local.",
      steps: [
        { text: "RFP y cuestionarios de seguridad" },
        { text: "Recuperación de documentos: embeddings y búsqueda vectorial" },
        { text: "Generación de respuestas con LangChain" },
        { text: "Groq en producción, Ollama en local" },
      ],
      shots: [
        {
          src: shotFiles.draftHome,
          label: "Página de inicio",
          alt: "Captura de pantalla de la página de inicio de Draft, con su titular y un botón Open workspace.",
        },
        {
          src: shotFiles.draftInspect,
          label: "Answer Inspector",
          alt: "Captura de pantalla de la vista Answer Inspector de Draft: un campo de pregunta y un botón Run, con la navegación del espacio de trabajo a la izquierda.",
        },
      ],
    },
    "coderstein-events": {
      diagram: "events",
      diagramLabel:
        "Diagrama: componentes reutilizables alimentan las interfaces en producción, las funcionalidades LangChain están integradas en esas interfaces y las pruebas unitarias y end-to-end con Jest quedan debajo.",
      steps: [
        { text: "Componentes reutilizables en React, Next.js y Astro" },
        { text: "Funcionalidades LangChain integradas en interfaces en producción" },
        { text: "Pruebas unitarias y end-to-end con Jest" },
      ],
    },
  },
}

export function getProject(language: SiteLanguage, slug: string) {
  const index = projectSlugs.indexOf(slug as ProjectSlug)
  if (index === -1) return null
  const project = projects[language][index]
  return {
    ...project,
    slug: projectSlugs[index],
    highlights: highlights[language][project.title] ?? [],
    image: project.url ? screenshots[project.url] : undefined,
  }
}
