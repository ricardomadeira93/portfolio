"use client"

import type { ReactNode } from "react"

// Pieces the full and the visual versions of the Aorus Tale case study share:
// the architecture diagram with its reason tooltips, and the screenshots.

// Why each part was chosen, shown on hover or focus of its box. Only parts
// with a reason in the sources get one. Sources: docs/ops-vps.md,
// services/game-service/server.mjs, Ricardo (2 Dec 2026) for the payment providers.
const why = {
  bridge:
    "A bridge exposes 39 fixed actions instead of a database connection, so a stolen site credential can only do what those actions allow. It moved to its own server because the first bridge ran as PHP on shared hosting, whose firewall blocked requests from Vercel. The server is in São Paulo, close to the players.",
  sqlServer:
    "Not a choice: it is the game server's own database. The site only reaches it through the bridge.",
  outside:
    "Mercado Pago takes every payment. Stripe and PayPal were in the first version and were dropped because of their fees.",
}

// One box in the diagram. With a reason, it gets a "?" in the top right corner
// and a tooltip that opens on hover, or on focus for keyboard and touch.
function Box({
  title,
  className,
  reason,
  children,
}: {
  title: string
  className: string
  reason?: string
  children: ReactNode
}) {
  const id = "why-" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-")
  return (
    <div
      className={
        "group relative px-3 py-3 " +
        className +
        (reason
          ? " cursor-help shadow-sm transition-[background-color,box-shadow,transform] duration-150 hover:z-30 hover:-translate-y-0.5 hover:bg-surface-elevated hover:shadow-md focus-within:z-30 focus-within:bg-surface-elevated"
          : "")
      }
    >
      <div className={"font-semibold" + (reason ? " pr-7 pointer-coarse:pr-10" : "")}>{title}</div>
      {children}
      {reason && (
        <>
          <button
            type="button"
            aria-label={`Why ${title}`}
            aria-describedby={id}
            className="absolute right-2 top-2 flex h-6 w-6 pointer-coarse:h-9 pointer-coarse:w-9 cursor-help items-center justify-center rounded-full border border-[var(--case-lapis)] text-xs font-semibold text-[var(--case-lapis)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring group-hover:bg-[var(--case-lapis)] group-hover:text-background"
          >
            ?
          </button>
          <div
            id={id}
            role="tooltip"
            className="pointer-events-none invisible absolute left-0 right-0 top-full z-20 mt-2 border border-border-strong bg-surface-elevated p-3 text-sm leading-relaxed text-foreground opacity-0 shadow-lg transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100"
          >
            {reason}
          </div>
        </>
      )}
    </div>
  )
}

// Architecture, drawn as boxes. The signed path to the game's data is the one
// line in lapis; everything else is neutral.
export function Architecture() {
  return (
    <figure className="!mt-8">
      <div className="space-y-3 text-sm">
        <div className="grid grid-cols-3 gap-2">
          {["Visitors", "Players, logged in", "Staff, in /admin"].map((who) => (
            <div key={who} className="border border-border bg-surface px-3 py-2 text-center text-muted-foreground">
              {who}
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="text-center text-muted-foreground">↓</div>
        <Box title="Next.js 16 on Vercel" className="border border-border-strong bg-surface-elevated sm:px-4">
          <div className="text-muted-foreground">71 pages, 230 API routes, scheduled jobs</div>
        </Box>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="space-y-2">
            <div aria-hidden="true" className="text-center text-muted-foreground">↓</div>
            <Box title="Supabase" className="border border-border bg-surface">
              <div className="text-muted-foreground">
                What belongs to the site: forum, orders, coupons, CMS, player profiles
              </div>
            </Box>
          </div>
          <div className="space-y-2">
            <div aria-hidden="true" className="text-center text-[var(--case-lapis)]">↓</div>
            <Box title="Bridge" reason={why.bridge} className="border-2 border-[var(--case-lapis)] bg-surface">
              <div className="text-muted-foreground">
                Node on its own server in São Paulo. HMAC signature, one-time request
                ID, 39 actions
              </div>
            </Box>
            <div aria-hidden="true" className="text-center text-[var(--case-lapis)]">↓</div>
            <Box title="SQL Server" reason={why.sqlServer} className="border border-[var(--case-lapis)] bg-surface">
              <div className="text-muted-foreground">
                What belongs to the game: accounts, characters, clans, coins
              </div>
            </Box>
          </div>
          <div className="space-y-2">
            <div aria-hidden="true" className="text-center text-muted-foreground">↓</div>
            <Box title="Outside services" reason={why.outside} className="border border-border bg-surface">
              <ul className="text-muted-foreground">
                <li>Mercado Pago: payments, signed webhooks</li>
                <li>Melhor Envio: freight quotes</li>
                <li>LiveKit: voice, off since 1 Dec 2026</li>
              </ul>
            </Box>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">
        The site never opens a connection to the game&apos;s database in production. The path
        outlined in blue, through the bridge, is the only way in. Hover or tap a box with a ? to see
        why that part was chosen.
      </figcaption>
    </figure>
  )
}

export const shots = [
  {
    src: "/projects/aorus-home.jpg",
    caption: "The public home page, in Portuguese, the site's default language.",
    alt: "Aorus Tale home page: a full-width in-game scene behind the headline and a button to start playing.",
  },
  {
    src: "/projects/aorus-case-rankings.jpg",
    caption:
      "Rankings, read from the game's database through the bridge. Character and clan names are blurred.",
    alt: "Aorus Tale rankings table with class filters. Each row shows a position, a blurred character name, the class and level 135.",
  },
  {
    src: "/projects/aorus-case-forum.jpg",
    caption:
      "The forum. Topic titles and the live counts in the side panel (in game, on the site, registered, new this week) are blurred.",
    alt: "Aorus Tale forum: announcement and community boards with post counts, and a side panel whose numbers are blurred.",
  },
  {
    src: "/projects/aorus-case-store.jpg",
    caption: "The physical store, with freight quoted by postcode at checkout.",
    alt: "Aorus Tale store page listing one product, a cap, at R$ 89,90 with 25 left.",
  },
]
