const body = `# Ricardo Madeira

> Full Stack Developer based in Portugal, working remotely. Builds web applications in production with React, Next.js, TypeScript, Python/FastAPI and .NET. Languages: Portuguese, English, Spanish.

The site is available in English (/), Portuguese (/pt) and Spanish (/es).

## Current work

- Winning (Alan Allman Associates), since May 2026: full stack developer on a public geospatial portal for the public administration. React, TypeScript and Vite on the front end, .NET 10 on the back end, PostgreSQL/PostGIS and SQL Server, GeoServer, GeoNetwork, pygeoapi, Martin and ScalarGIS in Docker Compose. https://www.ricardomadeira.dev/projects/gis

## Earlier work

- Betacode, 2024 to May 2026: Next.js, React, Python and FastAPI applications in production, including RAG pipelines and LLM integrations.
- CoderStein Portugal, July 2023 to July 2024: frontend on a large-scale event management platform. https://www.ricardomadeira.dev/projects/coderstein-events

## Projects

- Aorus Tale, since May 2026: website and operations system for an online game. Next.js, TypeScript, Supabase, Mercado Pago payments with signature-checked webhooks, LiveKit voice rooms, and a signed service in front of the game's SQL Server databases. https://www.ricardomadeira.dev/projects/aorus-tale (live site: https://www.aorustale.com/)
- STARK: local document assistant with hybrid retrieval (semantic search, BM25, cross-encoder reranking). https://www.ricardomadeira.dev/projects/stark (live site: https://stark-snowy.vercel.app/)
- Draft: RFP and security questionnaire automation with LangChain and Pinecone. https://www.ricardomadeira.dev/projects/draft (live site: https://draft-pink.vercel.app)

## Creative sites

https://www.ricardomadeira.dev/creative shows four creative websites, one per screen, each in its own type and colours:

- Ummel: a site for Pedro Boullosa's video agency in Natal, Brazil. The page lasts one day, from sunrise to sunset. https://ummel.vercel.app
- NUWO: an uncommissioned concept by Forma Studio for a clothing label's shop, hung in space around its own logo. The label is not involved. https://nuwo.vercel.app
- Mood: a storefront mockup for a fashion house with stock photography. https://mood-gamma.vercel.app/en
- Kloser: a prototype for an engineering firm in Rio de Janeiro; picking a job takes the building apart to show it. https://klose-omega.vercel.app

## Case studies

- A declined card retry cancelled an order that was paid for: how a payment webhook's order model was fixed so an approved retry is never dropped. https://www.ricardomadeira.dev/case-studies/payment-retries

## Links

- Site: https://www.ricardomadeira.dev/
- GitHub: https://github.com/ricardomadeira93/
- LinkedIn: https://www.linkedin.com/in/ricardo-madeira-8ab393280/
`

export function GET() {
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
