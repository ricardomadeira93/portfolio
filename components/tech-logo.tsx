import {
  siAstro,
  siDocker,
  siDotnet,
  siFastapi,
  siJest,
  siLangchain,
  siMercadopago,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siOllama,
  siPostgresql,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
  siVitest,
  type SimpleIcon,
} from "simple-icons"

// Tool logos from Simple Icons, in each brand's own colour. Only the stack gets
// colour; every other icon on the site is a neutral Phosphor icon. Tools with no
// logo in Simple Icons (PostGIS, SQL Server, GeoServer, Pinecone, ...) render as
// text only.

const logos: Record<string, SimpleIcon> = {
  React: siReact,
  "Next.js": siNextdotjs,
  "Next.js 16": siNextdotjs,
  TypeScript: siTypescript,
  "Tailwind CSS": siTailwindcss,
  Vite: siVite,
  Astro: siAstro,
  "Node.js": siNodedotjs,
  Node: siNodedotjs,
  Python: siPython,
  FastAPI: siFastapi,
  ".NET": siDotnet,
  ".NET 10": siDotnet,
  PostgreSQL: siPostgresql,
  Supabase: siSupabase,
  LangChain: siLangchain,
  Ollama: siOllama,
  Docker: siDocker,
  "Docker Compose": siDocker,
  Vercel: siVercel,
  Vitest: siVitest,
  Jest: siJest,
  "Mercado Pago": siMercadopago,
  nginx: siNginx,
}

// Black and near-black marks (Next.js, Vercel, Ollama) follow the text colour,
// so they stay visible in dark mode.
function colourFor(hex: string) {
  const n = parseInt(hex, 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return lum < 0.12 ? "currentColor" : `#${hex}`
}

export function TechLogo({ name, size = 14 }: { name: string; size?: number }) {
  const icon = logos[name]
  if (!icon) return null
  return (
    <svg
      role="img"
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={colourFor(icon.hex)}
      className="shrink-0"
    >
      <path d={icon.path} />
    </svg>
  )
}

// A tool name with its logo in front, for tags and stack lists.
export function TechName({ name, size }: { name: string; size?: number }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <TechLogo name={name} size={size} />
      {name}
    </span>
  )
}
