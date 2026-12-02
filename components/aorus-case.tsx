"use client"

import Link from "next/link"
import { useEffect, useState, type ReactNode } from "react"
import { aorusUrl, caseDraft, disclosure, measuredResults } from "@/lib/aorus-case"
import { caseStudy } from "@/lib/site"
import { Footer } from "./footer"
import { Architecture, shots } from "./aorus-shared"
import { AorusVisual } from "./aorus-visual"
import { ImageZoom } from "./image-zoom"
import { useLanguage } from "./language-provider"
import { SiteHeader } from "./site-header"

// The Aorus Tale case study. English only for now; the Portuguese and Spanish
// routes show the same text with a note saying so.
//
// Every claim carries its source in a comment: a file or commit in the Aorus
// repository (F:\aorus\site), Ricardo's vault note (projects/aorus-tale.md,
// clients/aorus-tale.md), or his own words in the brief of 2 December 2026.
// The full claim list is in work/2026-12-02-aorus-case-study/claims.md.

const name = disclosure.named ? "Aorus Tale" : "The site"

const notice = {
  en: null,
  "pt-PT": "Este caso de estudo ainda só existe em inglês.",
  es: "Este caso de estudio todavía solo está en inglés.",
}

const back = {
  en: "Back to the portfolio",
  "pt-PT": "Voltar ao portefólio",
  es: "Volver al portafolio",
}

// An open question for Ricardo, shown on the page while the case study is a draft.
function Todo({ children }: { children: ReactNode }) {
  if (!caseDraft) return null
  return (
    <p className="border border-dashed border-[var(--case-carnelian)] px-3 py-2 font-mono text-sm text-foreground">
      <span className="font-semibold text-[var(--case-carnelian)]">TODO </span>
      {children}
    </p>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-16 scroll-mt-20">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-5 space-y-4 text-base leading-relaxed text-foreground">{children}</div>
    </section>
  )
}

function Sub({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-10 space-y-4">
      <h3 className="text-lg font-semibold">{title}</h3>
      {children}
    </div>
  )
}

function Code({ children }: { children: ReactNode }) {
  return <code className="font-mono text-[0.9em]">{children}</code>
}

function Commit({ sha }: { sha: string }) {
  return <Code>{sha}</Code>
}

type View = "visual" | "full"

// Two ways to read the same case study: "visual" (default) for a quick look,
// "full" for every detail. The choice is kept in the URL (?view=full), so a
// link can open either one.
function ViewSwitch({ view, onChange }: { view: View; onChange: (view: View) => void }) {
  const options: { id: View; label: string }[] = [
    { id: "visual", label: "Visual, 2 minutes" },
    { id: "full", label: "Full text" },
  ]
  return (
    <div role="group" aria-label="How to read this case study" className="mt-8 inline-flex border border-border-strong p-0.5 text-sm" lang="en">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={view === o.id}
          onClick={() => onChange(o.id)}
          className={
            "px-3 py-1.5 transition-colors duration-200 " +
            (view === o.id ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground")
          }
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function AorusCase() {
  const { language, href } = useLanguage()
  const [view, setView] = useState<View>("visual")

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("view") === "full") setView("full")
  }, [])

  function choose(next: View) {
    setView(next)
    const url = new URL(window.location.href)
    if (next === "full") url.searchParams.set("view", "full")
    else url.searchParams.delete("view")
    window.history.replaceState(null, "", url)
  }

  return (
    <>
      <SiteHeader />
      <main id="main">
        <article className="aorus-case mx-auto max-w-3xl px-4 py-14 sm:px-6 md:py-20">
          <Link
            href={href("/#projects")}
            className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"
          >
            ← {back[language]}
          </Link>

          {notice[language] && (
            <p className="mt-6 border-l-2 border-border-strong pl-3 text-sm text-muted-foreground" lang={language}>
              {notice[language]}
            </p>
          )}

          <h1 className="mt-8 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl" lang="en">
            {disclosure.named
              ? "Aorus Tale: the site I build and run for a private game server"
              : "The site I build and run for a private game server"}
          </h1>

          <ViewSwitch view={view} onChange={choose} />

          {view === "visual" ? (
            <AorusVisual onFull={() => choose("full")} />
          ) : (
          <div lang="en">
            {/* Source: brief of 2 Dec 2026 ("I build and maintain it for the server owner"),
                AGENTS.md "Three audiences". */}
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {disclosure.named ? "Aorus Tale is" : "This is"}{" "}a private server of an old online
              role-playing game, with its own community. I built its website and I keep it running: the
              public pages, the player area and the staff back office, in one Next.js codebase, plus the
              small service that lets the site reach the game&apos;s own databases. This page is about
              the decisions that came with running it in production, what they cost, and what broke.
            </p>

            <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-5 border-y border-border py-6 text-sm sm:grid-cols-[8rem_1fr]">
              <dt className="font-semibold">Role</dt>
              <dd className="space-y-2">
                {/* Source: Ricardo, 2 Dec 2026 ("i develop 100%"). */}
                <p>The only developer. I build and maintain it for the server&apos;s owner.</p>
              </dd>
              <dt className="font-semibold">Dates</dt>
              {/* Sources: first commit 2026-05-17 (git log); live 16 Jun 2026 (clients/aorus-tale.md). */}
              <dd>First commit on 17 May 2026. Live since 16 June 2026.</dd>
              <dt className="font-semibold">Stack</dt>
              {/* Source: package.json, docs/ops-vps.md, lib/shipping, lib/payments. */}
              <dd>
                Next.js 16, React 19, TypeScript, Tailwind CSS 4, Supabase, SQL Server behind a Node
                bridge, Mercado Pago, Melhor Envio, LiveKit, Vercel
              </dd>
              <dt className="font-semibold">Size</dt>
              {/* Measured 2 Dec 2026: find app -name page.tsx; app/api route.ts; supabase/migrations. */}
              <dd>71 pages, 230 API routes, 59 database migrations, counted on 2 December 2026</dd>
              {aorusUrl && (
                <>
                  <dt className="font-semibold">Live site</dt>
                  <dd>
                    <a
                      href={aorusUrl}
                      className="underline decoration-[var(--case-lapis)] underline-offset-4 hover:text-[var(--case-lapis)]"
                    >
                      aorustale.com
                    </a>
                  </dd>
                </>
              )}
            </dl>

            <Section id="problem" title="The problem and who it serves">
              {/* Sources: docs/legacy-panel-migration.md; docs/plano-saida-kelvin.md (last legacy
                  Mercado Pago transaction 2026-07-27, measured 2026-08-17). */}
              <p>
                Before this site, players used an older PHP panel for their account, donations and vote
                rewards, and staff worked from a cPanel admin. The new site replaced both. The last
                payment through the old panel was on 27 July 2026; every payment since has gone through
                the new one.
              </p>
              <p>It serves three groups who want different things from the same data:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  Visitors who have not played yet, looking for news, guides, rankings, the download and
                  the sign-up.
                </li>
                <li>
                  Players, who log in with their game account to see their characters, coins and vote
                  points, buy coin packages, post in the forum and follow their clan.
                </li>
                <li>
                  Staff, who handle orders, bans, support tickets, coupons and the CMS from{" "}
                  <Code>/admin</Code>, without opening the game&apos;s database.
                </li>
              </ul>
            </Section>

            {disclosure.named && (
              <section className="mt-16" aria-label="Screens">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {shots.map((shot) => (
                    <figure key={shot.src}>
                      <div className="overflow-hidden border border-border">
                        <ImageZoom
                          src={shot.src}
                          alt={shot.alt}
                          width={1600}
                          height={1000}
                          sizes="(min-width: 768px) 368px, 100vw"
                        />
                      </div>
                      <figcaption className="mt-2 text-sm text-muted-foreground">{shot.caption}</figcaption>
                    </figure>
                  ))}
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  Click a screen to see it full size. Captured from the live public site on 2 December 2026, logged out, at 1600 by 1000
                  pixels with Playwright. The blurring was applied in the page before each capture; no
                  admin screen is shown.
                </p>
              </section>
            )}

            <Section id="architecture" title="Architecture">
              <Architecture />
              {/* Sources: vault note "Stack"; AGENTS.md; docs/ops-vps.md. */}
              <p>
                The site is a Next.js app on Vercel. What belongs to the site lives in Supabase. What
                belongs to the game lives in SQL Server on the game&apos;s host, and the site reaches it
                only through the bridge.
              </p>
              <p>
                I put a bridge there for two reasons. It offers a fixed list of 39 actions instead of a
                database connection, so a stolen site credential can only do what those actions allow.
                And the direct route did not work: the first bridge ran as PHP on a shared cPanel host,
                and that host&apos;s firewall blocked requests coming from Vercel. The bridge moved to its
                own server in São Paulo, close to the players, with Cloudflare&apos;s proxy turned off
                for it because the proxy blocked Vercel the same way.
              </p>
              {/* Sources: services/game-service/server.mjs:109,119,2063; request-replay.mjs ttlSeconds 300. */}
              <p>
                Each request body is signed with HMAC-SHA256 and checked with a timing-safe comparison.
                Each request also carries a UUID that the bridge remembers for five minutes, so a captured
                request cannot be sent again.
              </p>
              {/* Source: docs/ops-vps.md (deploy steps, 2026-06-23 regression). */}
              <p>
                The cost is that it is one process on one server, with no second instance. Bridge changes are deployed by hand over SSH. The runbook
                has me run a static check first, because on 23 June 2026 a missing import took the
                bridge down.
              </p>
            </Section>

            <Section id="decisions" title="Production decisions and what they cost">
              <Sub title="Fresh data or cached data">
                {/* Sources: vault note "Restrições reais" (31 no-store vs 2 revalidate, Aug 2026);
                    commit 5828c9e, 22 Aug 2026. */}
                <p>
                  Most of the site&apos;s reads are live. When I counted in August 2026, 31 files fetched
                  with <Code>cache: &quot;no-store&quot;</Code> and 2 used <Code>revalidate</Code>. That
                  keeps balances, rankings and event pages current, and it means every visit is a round
                  trip to Supabase with nothing cached at Vercel&apos;s edge.
                </p>
                <p>
                  Caching failed me the other way once. The Bless Castle page follows an in-game siege
                  while it is live and polls every 30 seconds, but the endpoint behind it was cached for
                  five minutes. That endpoint also carried the flag saying the siege had started, so the
                  page could miss the start by up to five minutes. I set its cache to 30 seconds, the
                  same as the poll. Next.js deduplicates the upstream fetch, so the game&apos;s feed still
                  sees at most two requests a minute however many people are watching (
                  <Commit sha="5828c9e" />, 22 August 2026).
                </p>
              </Sub>

              <Sub title="Database traffic">
                {/* Source: vault note "Restrições reais" and "Histórico recente" 2026-09-21; 75 MB/day confirmed measured by Ricardo, 2 Dec 2026. */}
                <p>
                  Because the reads are live, Supabase egress grows in step with traffic, all of it
                  through PostgREST. In August 2026 I measured about 75 MB a day. Converting the reads that do not need to be live to <Code>revalidate</Code> is still on
                  my list, because it would cut Supabase egress and Vercel compute at the same time.
                </p>
                <p>
                  Clan tags and the ranking API are served by the game host&apos;s own web server, not
                  Supabase. Store product photos and the manual patch download are a deliberate
                  exception: they sit in Supabase Storage because staff can upload there from the back
                  office without SSH access to a server.
                </p>
              </Sub>

              <Sub title="Payments, delivery and shipping">
                {/* Sources: lib/payments/mercadopago.ts:484-531; app/api/cron/reconcile-orders;
                    lib/payments/method-availability.ts:11; docs/legacy-panel-migration.md. */}
                <p>
                  Payments go through Mercado Pago. Webhooks are checked against the provider&apos;s
                  signature with a timing-safe comparison, and a scheduled reconciliation job settles
                  orders whose webhooks never arrived or were abandoned. A separate case study covers the
                  bug where a declined card retry cancelled an order that was then paid for:{" "}
                  <Link
                    href={href(caseStudy.path)}
                    className="underline decoration-[var(--case-lapis)] underline-offset-4 hover:text-[var(--case-lapis)]"
                  >
                    {caseStudy.title.en}
                  </Link>
                  .
                </p>
                <p>
                  Stripe and PayPal were in the first version. Their fees took a bigger share of each
                  payment, so payments went entirely to Mercado Pago. Old orders still name them, so the code still recognises them.
                </p>
                {/* Source: docs/plano-saida-kelvin.md, "Fase 2". */}
                <p>
                  Coins are credited in the game through the bridge, idempotently. Items are
                  delivered by an API on the game host that answers success for any item
                  code, including codes that do not exist. Its answer cannot be treated as proof that
                  anything was delivered, and nothing in the database records the delivery either.
                </p>
                {/* Sources: lib/shipping/quote-token.ts (30-minute TTL, HMAC); vault note 2026-09-23. */}
                <p>
                  The physical store quotes freight from Melhor Envio by postcode. The quote is signed and
                  expires after 30 minutes, so the price that reaches checkout is the one the server
                  quoted. A SEDEX-only option was tried and reverted, because it left some postcodes with
                  no option at all.
                </p>
              </Sub>

              <Sub title="Voice">
                {/* Sources: vault note 2026-09-16; commits fdc70ca (16 Sep 2026), 5a2e6f9 (27 Nov 2026). */}
                <p>
                  In September 2026 the owner asked for voice chat on the site itself, after Discord&apos;s
                  video and screen share were suspended in Brazil in August, with text and voice still
                  working. I built voice rooms on LiveKit (<Commit sha="fdc70ca" />, 16 September 2026).
                  They grew into channels, direct messages, profiles and badges. Few players took to
                  voice, so it was switched off on 1 December 2026 and the text chat stayed (
                  <Commit sha="5a2e6f9" />).
                </p>
              </Sub>

              <Sub title="Six interface languages">
                {/* Sources: i18n/translations.ts (Lang type); lib/cms-i18n.ts:7; commit 7898c2c
                    (15 Jul 2026); vault note "Seis idiomas por cookie". */}
                <p>
                  The interface has six languages: Brazilian Portuguese, English, Spanish, Filipino, Korean
                  and Vietnamese. The last three were added in July 2026. CMS content is written in the
                  first three, and the other three fall back to English for anything the CMS holds. The
                  language is a cookie, not part of the URL, so search engines only ever see the
                  Portuguese version. That was cheap to build, and it is why the other five do nothing for
                  search.
                </p>
              </Sub>
            </Section>

            <Section id="broke" title="What broke, and how I fixed it">
              <ul className="space-y-6">
                {disclosure.incident && (
                  <li>
                    {/* Source: docs/incident-2026-08-15-bridge-secret-exposure.md. */}
                    <p className="font-semibold">The bridge secret was readable on the web.</p>
                    <p className="mt-1">
                      In August 2026, six backup copies of the old PHP bridge turned up in its public
                      folder on the shared host, as <Code>.bak</Code> and <Code>.save</Code> files.
                      Apache ran <Code>.php</Code> files but served these as plain text, so anyone who
                      guessed the names could read the bridge&apos;s source, with the shared secret and the
                      game database credentials in it. The oldest had been there since 17 June. They were
                      moved out of the web root on 15 August, a rule now denies backup file extensions in
                      that folder, every secret involved has a written rotation runbook, and the actions
                      that could write coin balances were removed from the bridge.
                    </p>
                  </li>
                )}
                <li>
                  {/* Sources: vault note 2026-09-21; lib/admin-daily-metrics.ts:76. */}
                  <p className="font-semibold">A chart that erased its own history.</p>
                  <p className="mt-1">
                    The &quot;peak online&quot; chart in the admin only ever had today. The job wrote{" "}
                    <Code>null</Code> for every other day, and the hourly upsert replaced what was there.
                    That was a bug in the write, and the past peaks cannot be recovered. I fixed the write and added a separate sampler every five minutes, so the
                    history fills in from 21 September 2026 onward.
                  </p>
                </li>
                <li>
                  {/* Source: commit 9413770, 23 Sep 2026; vault note "Armadilhas". */}
                  <p className="font-semibold">A chat moderator with staff powers everywhere.</p>
                  <p className="mt-1">
                    Promoting someone to staff inside the voice chat wrote{" "}
                    <Code>players.role = &quot;staff&quot;</Code>, the same field the forum, the
                    dashboard and the back office trust. A chat moderator got staff powers on the whole
                    site. Chat staff now live in their own table, <Code>community_staff</Code>, and{" "}
                    <Code>players.role</Code> is only set from the back office (
                    <Commit sha="9413770" />).
                  </p>
                </li>
                <li>
                  {/* Source: docs/ops-vps.md, "Deploy a bridge code update". */}
                  <p className="font-semibold">A bridge deploy that killed the bridge.</p>
                  <p className="mt-1">
                    The bridge entry file imports a sibling module. Copying only the entry file to the
                    VPS left the service dead on an import it could not resolve. The runbook now copies
                    the whole directory and checks the health endpoint after the restart.
                  </p>
                </li>
                <li>
                  {/* Source: vault note "Armadilhas". */}
                  <p className="font-semibold">A database driver in the browser bundle.</p>
                  <p className="mt-1">
                    A client component imported a value, not just a type, from a module that talks to SQL
                    Server. That pulled the whole <Code>tedious</Code> driver into the browser bundle and
                    the build failed. Client code now imports only types from those modules.
                  </p>
                </li>
                <li>
                  {/* Source: vault note "Armadilhas"; lib/cms-defaults.ts. */}
                  <p className="font-semibold">Defaults that did nothing.</p>
                  <p className="mt-1">
                    The CMS defaults in code are used only when there is no saved row for that section,
                    and rows are saved per language. Changing a default changes nothing on a section
                    someone has already saved, in any language. I lost time to this more than once before
                    writing it down.
                  </p>
                </li>
                <li>
                  {/* Source: commit 4f1b72c, 23 Sep 2026. */}
                  <p className="font-semibold">Spacing that computed to zero.</p>
                  <p className="mt-1">
                    A global <Code>margin: 0; padding: 0</Code>{" "}reset sat outside any CSS layer, so it
                    outranked Tailwind&apos;s utilities and every <Code>p-*</Code> and <Code>m-*</Code>{" "}
                    class came out as zero. Moving the reset into <Code>@layer base</Code> fixed it (
                    <Commit sha="4f1b72c" />).
                  </p>
                </li>
                <li>
                  {/* Source: commit 9a584c5, 23 Sep 2026; vault note "Armadilhas". */}
                  <p className="font-semibold">A checkout that flickered.</p>
                  <p className="mt-1">
                    I had the store card grow into the checkout modal with a shared Framer Motion{" "}
                    <Code>layoutId</Code>. For one frame the growing card and the real modal overlapped,
                    and it flickered. I reverted it (<Commit sha="9a584c5" />) and modals now open with a
                    plain fade and rise.
                  </p>
                </li>
              </ul>
            </Section>

            <Section id="differently" title="What I would do differently, and known limits">
              <ul className="space-y-6">
                <li>
                  {/* Sources: commit 7fdf5c4 (23 Sep 2026); vault note "Não existe analytics". */}
                  <p className="font-semibold">Measure traffic from the first day.</p>
                  <p className="mt-1">
                    There was no traffic measurement until Vercel Web Analytics went on the public site on
                    23 September 2026 (<Commit sha="7fdf5c4" />). For the first three months live I cannot
                    say how many people visited, so I cannot attribute the egress to anything or project
                    growth from it.
                  </p>
                </li>
                <li>
                  <p className="font-semibold">Cache by default and go live where it matters.</p>
                  <p className="mt-1">
                    I would start every route on <Code>revalidate</Code> and opt into{" "}
                    <Code>no-store</Code> only for what must be live, instead of the other way round.
                  </p>
                </li>
                <li>
                  <p className="font-semibold">Put the language in the URL.</p>
                  <p className="mt-1">
                    A cookie was the quickest way to add languages, and it means five of the six are
                    invisible to search engines.
                  </p>
                </li>
                <li>
                  {/* Source: docs/plano-saida-kelvin.md, "Fase 1". */}
                  <p className="font-semibold">Drop the fallback sooner.</p>
                  <p className="mt-1">
                    For weeks the old PHP bridge was kept in sync as a fallback for the VPS. It was never
                    used, every change had to be made twice, and it still had an action that could create
                    coins after that action was removed from the Node bridge. The site now runs only on the
                    VPS bridge.
                  </p>
                </li>
                <li>
                  {/* Source: docs/ops-vps.md; docs/plano-saida-kelvin.md. */}
                  <p className="font-semibold">Known limits.</p>
                  <p className="mt-1">
                    The bridge is a single process on a single machine, deployed by hand. In-game item
                    delivery has no confirmation, for the reason above. There is no uptime monitoring I
                    can quote.
                  </p>
                </li>
                <li>
                  {/* Source: UI/design-anti-ai-tells.md, "Aorus Tale audit (2026-10-24)". */}
                  <p className="font-semibold">The look.</p>
                  <p className="mt-1">
                    People who saw the site said it looked machine-generated. I audited it against my own
                    checklist and they were right: small tracked capitals as labels, centred all-caps
                    headings, scroll reveals on every block, dashes all through the CMS copy. The fixes are
                    planned for the next redesign rather than patched onto this one.
                  </p>
                </li>
              </ul>
            </Section>

            {/* Shown only once Ricardo confirms a number and when it was measured (lib/aorus-case.ts). */}
            {measuredResults.length > 0 && (
              <Section id="results" title="Measured results">
                <ul className="list-disc space-y-2 pl-5">
                  {measuredResults.map((r) => (
                    <li key={r.text}>
                      {r.text} <span className="text-muted-foreground">(measured {r.measured})</span>
                    </li>
                  ))}
                </ul>
              </Section>
            )}
          </div>
          )}
        </article>
      </main>
      <Footer />
    </>
  )
}
