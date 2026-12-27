# ricardomadeira.dev

The source of my portfolio, [ricardomadeira.dev](https://www.ricardomadeira.dev/). It shows what I build and where I have worked, in English, Portuguese and Spanish.

## What is on the page

- **Header.** Stays at the top while scrolling, with the name, links to the projects, the case study and the contact section, a language select and the theme toggle.
- **Hero.** Name, role, a short summary, contact links and three groups: domains, employers and stack.
- **Projects.** Five cards with the key points first and the full detail list behind a "More detail" toggle: a geospatial portal for the public administration, Aorus Tale, STARK, Draft and CoderStein Events. Cards link to a live site where one is public.
- **Case study.** `/case-studies/payment-retries`: a payment webhook bug, its cause and the fix, with a before and after flow.
- **Contact.** Links to GitHub, LinkedIn and email.

## How it is built

- **Next.js 16** (App Router), **React 19**, **TypeScript** and **Tailwind CSS 4**. The animations are plain CSS.
- **Languages.** English at `/`, Portuguese (Portugal) at `/pt` and Spanish at `/es`. The select in the header goes to the same page in the chosen language. Pages are defined once in `lib/pages.tsx` and mounted by `app/(en)` and `app/[lang]`.
- **Project pages.** Each project has its own page at `/projects/<slug>` (and `/pt/...`, `/es/...`), built from `lib/projects.ts`.
- **Theme.** Light and dark through `next-themes`. Switching runs a short wipe from the right edge, built on the View Transitions API (`lib/theme-transition.ts`). It falls back to an instant switch without that API or when the visitor prefers reduced motion.
- **Findability.** `robots.txt`, a `sitemap.xml` with every page in every language, an `llms.txt` summary, structured data (JSON-LD: ProfilePage, CreativeWork per project, TechArticle for the case study), canonical and hreflang links, Open Graph tags and a generated share image (`app/opengraph-image.tsx`).
- **Analytics.** Vercel Analytics in production only.

## The creative page

`/creative` (and `/pt/creative`, `/es/creative`) shows three creative sites, one at a time: The Invisible Man, NUWO and Kloser. Each one fills the screen with its own type and colours, and scrolling opens the next one through a door taken from that site. A Software / Creative switch in both headers moves between the two pages.

- **Separate root layout.** The software pages live in `app/(en)/(software)` and `app/[lang]/(software)`; the creative page in the matching `(creative)` groups, with its own shell, fonts and stylesheet (`components/creative/`). Nothing from it loads on the software pages, and moving between the two is a full page load.
- **Recordings, not live scenes.** Each site is a video recorded from lossless frames, in AV1 with an H.264 fallback for Safari, a desktop and a portrait version, and a still under each one (`public/creative/media/`). Only the first piece loads up front; the others load as they come near.
- **Interactions.** The four job buttons on Kloser play that job, arrow keys and the index move between pieces, and Pause motion stops every video. Reduced motion starts paused, with The Invisible Man's bandages already off.
- **Without JavaScript** the three pieces are stacked in order, each with its text and link.
- **The Invisible Man page** itself is served at `/creative/invisible-man`: one self-contained HTML file with its own fonts, pictures and script, kept as it was made in `app/(en)/(creative)/creative/invisible-man/` and returned by a static route handler.
- Copy for the three languages is in `lib/creative.ts`.

## Running it

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000. `pnpm build` makes a production build and `pnpm lint` runs ESLint.

## Deployment

Pushes to `main` deploy on Vercel to https://www.ricardomadeira.dev/.
