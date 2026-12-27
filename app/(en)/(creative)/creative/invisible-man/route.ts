import { readFile } from "node:fs/promises"
import { join } from "node:path"

// The Invisible Man tribute page, served as it was made: one self-contained
// HTML file with its own type, pictures and script. Read once at build time.
export const dynamic = "force-static"

export async function GET() {
  const html = await readFile(join(process.cwd(), "app/(en)/(creative)/creative/invisible-man/invisible-man.html"), "utf8")
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } })
}
