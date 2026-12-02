"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { aorusUrl, disclosure } from "@/lib/aorus-case"
import { Architecture, shots } from "./aorus-shared"
import { ImageZoom } from "./image-zoom"

// The visual version of the Aorus Tale case study: the same facts as the full
// version (components/aorus-case.tsx, where each one has its source), cut to
// one line each, with two animations that each show something true: the one
// path a request takes to the game's data, and the cache that hid a live event.
// Both play once when scrolled into view and stay still for reduced motion.

function H2({ children }: { children: ReactNode }) {
  return <h2 className="mt-20 text-2xl font-semibold tracking-tight">{children}</h2>
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">{children}</p>
}

function Code({ children }: { children: ReactNode }) {
  return <code className="font-mono text-[0.9em]">{children}</code>
}

// Sets play to true the first time the element is half on screen.
function usePlayOnView<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  // null until mounted, so the server render and a page without scripts show
  // the finished state instead of an empty one.
  const [play, setPlay] = useState<boolean | null>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    setPlay(false)
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlay(true)
          io.disconnect()
        }
      },
      { threshold: 0.5 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return { ref, play: play === null ? undefined : String(play) }
}

function Replay({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-11 items-center text-sm text-muted-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:text-foreground"
    >
      Play again
    </button>
  )
}

const pathSteps = [
  { node: "Player", step: "Opens the dashboard" },
  { node: "Next.js on Vercel", step: "Signs the request with HMAC and a one-time ID" },
  { node: "Bridge on the VPS", step: "Checks the signature, the ID, and that it is one of 39 actions" },
  { node: "SQL Server", step: "Runs that one action on the game's database" },
]

// One request travelling to the game's data. The dot moves along each link in
// turn and each stop lights up as it arrives.
function RequestPath() {
  const { ref, play } = usePlayOnView<HTMLDivElement>()
  const [run, setRun] = useState(0)
  return (
    <figure className="mt-8">
      <div
        ref={ref}
        key={run}
        data-play={play}
        className="rp grid grid-cols-1 gap-0 sm:grid-cols-[1fr_2.5rem_1fr_2.5rem_1fr_2.5rem_1fr]"
      >
        {pathSteps.map((s, i) => (
          <div key={s.node} className="contents">
            <div
              className={"rp-node border bg-surface px-3 py-3 " + (i >= 2 ? "rp-signed" : "")}
              style={{ ["--i" as string]: i }}
            >
              <div className="text-sm font-semibold">{s.node}</div>
              <div className="mt-1 text-sm leading-snug text-muted-foreground">{s.step}</div>
            </div>
            {i < pathSteps.length - 1 && (
              <div aria-hidden="true" className="rp-link" style={{ ["--i" as string]: i }}>
                <span className="rp-dot" />
              </div>
            )}
          </div>
        ))}
      </div>
      <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-sm text-muted-foreground">
        <span>The only way in. The site never holds a connection to the game&apos;s database.</span>
        <Replay onClick={() => setRun((n) => n + 1)} />
      </figcaption>
    </figure>
  )
}

// The Bless Castle bug: the page polled every 30 seconds, but the endpoint was
// cached for 5 minutes, so a live siege looked "not started" for up to 5 minutes.
// Scale: 0 to 330 seconds; 300 s is 90.9%, 60 s is 18.2%.
function CacheTimeline() {
  const { ref, play } = usePlayOnView<HTMLDivElement>()
  const [run, setRun] = useState(0)
  const polls = Array.from({ length: 11 }, (_, i) => (i * 30 * 100) / 330)
  const track = (label: string, late: number, lateLabel: string) => (
    <div>
      <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 text-sm">
        <span className="font-semibold">{label}</span>
        <span className="text-muted-foreground">{lateLabel}</span>
      </div>
      <div className="relative h-7 border border-border bg-surface">
        <div
          className="absolute inset-y-0 left-0 bg-[var(--case-carnelian)]/25"
          style={{ width: `${late}%` }}
        />
        <div
          className="absolute inset-y-0 right-0 bg-[var(--case-lapis)]/30"
          style={{ left: `${late}%` }}
        />
        <span className="absolute inset-y-0 left-2 flex items-center text-xs text-foreground">
          {late > 30 ? "page says: not started" : ""}
        </span>
        <span
          className="absolute inset-y-0 flex items-center pl-2 text-xs text-foreground"
          style={{ left: `${late}%` }}
        >
          live
        </span>
        {polls.map((x) => (
          <span key={x} aria-hidden="true" className="absolute bottom-0 h-1.5 w-px bg-border-strong" style={{ left: `${x}%` }} />
        ))}
        <span aria-hidden="true" className="ct-cover absolute inset-0" />
        <span aria-hidden="true" className="ct-head absolute inset-y-0 w-0.5 bg-foreground" />
      </div>
    </div>
  )
  return (
    <figure className="mt-8">
      <div ref={ref} key={run} data-play={play} className="ct relative space-y-5">
        {track("Before: endpoint cached for 5 minutes", 90.9, "up to 5 min late")}
        {track("After: cache matches the 30-second poll", 18.2, "under a minute")}
      </div>
      <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-sm text-muted-foreground">
        <span>
          The siege starts at 0. Ticks are the page&apos;s polls, every 30 seconds. Fixed on 22
          August 2026 (<Code>5828c9e</Code>).
        </span>
        <Replay onClick={() => setRun((n) => n + 1)} />
      </figcaption>
    </figure>
  )
}

const decisions = [
  {
    chose: "Live reads by default",
    cost: "Every visit is a round trip to Supabase; egress grows with traffic.",
    more: "In August 2026, 31 files fetched with no-store against 2 with revalidate. Egress measured at about 75 MB a day. Caching what does not need to be live is next on my list.",
  },
  {
    chose: "A bridge with 39 fixed actions",
    cost: "One process on one server, no second instance, deployed by hand.",
    more: "A stolen site credential can only do what those actions allow. The first bridge ran as PHP on shared hosting whose firewall blocked Vercel, so it moved to its own server in São Paulo, close to the players.",
  },
  {
    chose: "Mercado Pago only",
    cost: "One payment provider to depend on.",
    more: "Stripe and PayPal were in the first version and were dropped because of their fees. Webhooks are signature-checked and a reconciliation job settles orders whose webhook never came.",
  },
  {
    chose: "Signed freight quotes",
    cost: "A quote expires after 30 minutes.",
    more: "The price that reaches checkout is the one the server quoted, not one edited in the browser. A SEDEX-only option was tried and reverted because it left some postcodes with no option.",
  },
  {
    chose: "Language in a cookie",
    cost: "Only the Portuguese version is indexed.",
    more: "Six interface languages. CMS content is written in Portuguese, English and Spanish; Filipino, Korean and Vietnamese fall back to English for it.",
  },
  {
    chose: "Voice rooms on LiveKit",
    cost: "Few players took to them, so voice was switched off on 1 December 2026.",
    more: "Built in September 2026 when Discord's video and screen share were suspended in Brazil. The text chat stayed.",
  },
]

const broke = [
  {
    date: "23 Jun 2026",
    what: "A bridge deploy took the bridge down.",
    fix: "A missing import. A static check now runs before every bridge deploy, and the whole directory is copied, not just the entry file.",
  },
  {
    date: "22 Aug 2026",
    what: "The live siege page froze behind a 5-minute cache.",
    fix: "Cache set to 30 seconds, the same as the poll. The game's feed still sees at most two requests a minute.",
    commit: "5828c9e",
  },
  {
    date: "21 Sep 2026",
    what: "The peak-online chart erased its own history.",
    fix: "The job wrote null for every day but today. Write fixed and a 5-minute sampler added; past peaks are lost.",
  },
  {
    date: "23 Sep 2026",
    what: "A chat moderator got staff powers on the whole site.",
    fix: "Promoting in chat wrote players.role, which the forum and back office trust. Chat staff now have their own table.",
    commit: "9413770",
  },
  {
    date: "23 Sep 2026",
    what: "Every Tailwind spacing class computed to zero.",
    fix: "A global reset sat outside any CSS layer and outranked the utilities. Moved into @layer base.",
    commit: "4f1b72c",
  },
  {
    date: "23 Sep 2026",
    what: "The checkout flickered when it opened.",
    fix: "A shared-element morph overlapped the real modal for one frame. Reverted to a plain fade.",
    commit: "9a584c5",
  },
]

const differently = [
  "Measure traffic from the first day. There was none until 23 September 2026.",
  "Cache by default and go live only where it matters.",
  "Put the language in the URL, so five of the six languages are not invisible to search.",
  "Drop an unused fallback sooner. The old PHP bridge doubled every change and was never used.",
]

function Chevron() {
  return (
    <span
      aria-hidden="true"
      className="ml-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border-strong text-base leading-none text-muted-foreground transition-[transform,background-color,color,border-color] duration-200 group-open:rotate-90 group-hover/row:border-[var(--case-lapis)] group-hover/row:bg-[var(--case-lapis)] group-hover/row:text-background"
    >
      ›
    </span>
  )
}

export function AorusVisual({ onFull }: { onFull: () => void }) {
  const hero = shots[0]
  return (
    <div lang="en">
      {/* Summary: what, role, stack, the hard part. */}
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-[1fr_1.1fr] md:items-start">
        <div className="space-y-5">
          <p className="text-lg leading-relaxed">
            {disclosure.named ? "Aorus Tale is" : "This is"} the community site of a private game server:
            public pages, a player area and a staff back office in one Next.js codebase.
          </p>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="font-semibold">Role</dt>
              <dd className="text-muted-foreground">The only developer, building and running it for the server&apos;s owner</dd>
            </div>
            <div>
              <dt className="font-semibold">What it replaced</dt>
              <dd className="text-muted-foreground">
                An old PHP player panel and a cPanel staff admin. Every payment since 27 July 2026 has
                gone through the new site
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Live</dt>
              <dd className="text-muted-foreground">Since 16 June 2026. 71 pages, 230 API routes, 59 migrations</dd>
            </div>
            <div>
              <dt className="font-semibold">Hardest part</dt>
              <dd className="text-muted-foreground">
                Letting the site act on the game&apos;s own database without ever connecting to it
              </dd>
            </div>
          </dl>
          <ul className="flex flex-wrap gap-1.5">
            {["Next.js 16", "TypeScript", "Supabase", "SQL Server", "Node", "Mercado Pago", "Vercel"].map((t) => (
              <li key={t} className="border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground">
                {t}
              </li>
            ))}
          </ul>
          {aorusUrl && (
            <a
              href={aorusUrl}
              className="inline-block text-sm underline decoration-[var(--case-lapis)] underline-offset-4 hover:text-[var(--case-lapis)]"
            >
              aorustale.com ↗
            </a>
          )}
        </div>
        {disclosure.named && (
          <div className="overflow-hidden border border-border">
            <ImageZoom src={hero.src} alt={hero.alt} width={1600} height={1000} sizes="(min-width: 768px) 400px, 100vw" />
          </div>
        )}
      </div>

      <H2>How a request reaches the game</H2>
      <Lead>Three groups use the site, and anything they do that touches the game goes this way.</Lead>
      <RequestPath />

      <H2>Everything it talks to</H2>
      <Architecture />

      <H2>Decisions and what they cost</H2>
      <div className="mt-6 border-t border-border">
        {decisions.map((d) => (
          <details key={d.chose} className="group border-b border-border">
            <summary className="group/row -mx-3 flex cursor-pointer list-none items-center gap-4 px-3 py-4 transition-colors hover:bg-surface-elevated [&::-webkit-details-marker]:hidden">
              <span className="grid flex-1 grid-cols-1 gap-1 sm:grid-cols-[14rem_1fr] sm:gap-6">
                <span className="font-semibold">{d.chose}</span>
                <span className="text-muted-foreground">{d.cost}</span>
              </span>
              <Chevron />
            </summary>
            <p className="pb-4 text-sm leading-relaxed sm:pl-[15.5rem]">{d.more}</p>
          </details>
        ))}
      </div>

      <H2>A cache that hid a live event</H2>
      <Lead>
        The siege page polled every 30 seconds, but the endpoint behind it, which also said whether the
        siege had started, was cached for 5 minutes.
      </Lead>
      <CacheTimeline />

      <H2>What broke</H2>
      <ol className="mt-6 border-l border-border-strong">
        {broke.map((b) => (
          <li key={b.what} className="relative pl-6">
            <span aria-hidden="true" className="absolute -left-[5px] top-[1.35rem] h-2.5 w-2.5 rounded-full border border-border-strong bg-background" />
            <details className="group">
              <summary className="group/row -mx-3 flex cursor-pointer list-none items-center gap-4 px-3 py-3 transition-colors hover:bg-surface-elevated [&::-webkit-details-marker]:hidden">
                <span className="grid flex-1 grid-cols-1 gap-0.5 sm:grid-cols-[7rem_1fr] sm:gap-4">
                  <span className="font-mono text-sm text-muted-foreground">{b.date}</span>
                  <span>{b.what}</span>
                </span>
                <Chevron />
              </summary>
              <p className="pb-3 text-sm leading-relaxed text-muted-foreground sm:pl-[8rem]">
                {b.fix}
                {b.commit && (
                  <>
                    {" "}
                    <Code>{b.commit}</Code>
                  </>
                )}
              </p>
            </details>
          </li>
        ))}
      </ol>

      <H2>What I would do differently</H2>
      <ul className="mt-6 space-y-3">
        {differently.map((d) => (
          <li key={d} className="flex gap-3">
            <span aria-hidden="true" className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 bg-[var(--case-lapis)]" />
            <span>{d}</span>
          </li>
        ))}
      </ul>

      {disclosure.named && (
        <>
          <H2>Screens</H2>
          <Lead>Live public site, 2 December 2026, logged out. Names and live counts blurred. Click to enlarge.</Lead>
          <div className="mt-6 flex snap-x gap-4 overflow-x-auto pb-3">
            {shots.map((shot) => (
              <figure key={shot.src} className="w-[17rem] shrink-0 snap-start sm:w-[20rem]">
                <div className="overflow-hidden border border-border">
                  <ImageZoom src={shot.src} alt={shot.alt} width={1600} height={1000} sizes="320px" />
                </div>
                <figcaption className="mt-2 text-sm text-muted-foreground">{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        </>
      )}

      <div className="mt-20 border-t border-border pt-8">
        <button
          type="button"
          onClick={() => {
            onFull()
            window.scrollTo({ top: 0 })
          }}
          className="inline-flex min-h-11 items-center border border-border-strong px-4 text-sm transition-colors hover:border-foreground"
        >
          Read the full version
        </button>
        <p className="mt-3 text-sm text-muted-foreground">
          Every decision in detail, with sources, the full list of what broke, and the known limits.
        </p>
        <p className="mt-10 text-lg">
          Need a site like this built, or one you already have kept running?{" "}
          <a
            href="mailto:madeiragpersonal@gmail.com"
            className="underline decoration-[var(--case-lapis)] underline-offset-4 hover:text-[var(--case-lapis)]"
          >
            Email me
          </a>
          .
        </p>
      </div>
    </div>
  )
}
