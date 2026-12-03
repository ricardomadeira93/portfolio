"use client";

import {
  Browser,
  Bug,
  Clock,
  CreditCard,
  type Icon,
} from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { aorusCasePath } from "@/lib/aorus-case";
import { caseStudy } from "@/lib/site";
import { Footer } from "./footer";
import { useLanguage } from "./language-provider";
import { SiteHeader } from "./site-header";

// The case studies, one card each. The anonymised GIS case study joins this
// list only once it is approved for publication.

// Categories. A study can sit in more than one; the card shows all of them.
// The GIS case study adds "geospatial" once it is published.
type Category = "web" | "payments";
// Neutral icons: colour on this site is reserved for the stack logos.
const categoryIcon: Record<Category, Icon> = {
  web: Browser,
  payments: CreditCard,
};
const categories: Record<Category, Record<"en" | "pt-PT" | "es", string>> = {
  web: { en: "Web platform", "pt-PT": "Plataforma web", es: "Plataforma web" },
  payments: { en: "Payments", "pt-PT": "Pagamentos", es: "Pagos" },
};

const t = {
  all: { en: "All", "pt-PT": "Todos", es: "Todos" },
  filterLabel: {
    en: "Filter by category",
    "pt-PT": "Filtrar por categoria",
    es: "Filtrar por categoría",
  },
  title: {
    en: "Case studies",
    "pt-PT": "Casos de estudo",
    es: "Casos de estudio",
  },
  intro: {
    en: "Longer write-ups of real production work: what was built, what each decision cost, and what broke.",
    "pt-PT":
      "Relatos mais longos de trabalho real em produção: o que foi construído, quanto custou cada decisão e o que falhou.",
    es: "Relatos más largos de trabajo real en producción: qué se construyó, cuánto costó cada decisión y qué falló.",
  },
  read: { en: "Read it", "pt-PT": "Ler", es: "Leer" },
  englishOnly: {
    en: null,
    "pt-PT": "Disponível só em inglês.",
    es: "Disponible solo en inglés.",
  },
  aorusLine: {
    en: "One Next.js codebase for visitors, players and staff, the game's database reached only through a signed bridge, and what each decision cost.",
    "pt-PT":
      "Um só código Next.js para visitantes, jogadores e equipa, a base de dados do jogo acedida só por uma ponte assinada, e quanto custou cada decisão.",
    es: "Un solo código Next.js para visitantes, jugadores y equipo, la base de datos del juego accesible solo a través de un puente firmado, y cuánto costó cada decisión.",
  },
  aorusMeta: {
    en: "Visual version in about 2 minutes, full text for the detail",
    "pt-PT":
      "Versão visual em cerca de 2 minutos, texto completo para o detalhe",
    es: "Versión visual en unos 2 minutos, texto completo para el detalle",
  },
  paymentMeta: {
    en: "One bug, the fix and why it is safe to run twice",
    "pt-PT": "Um erro, a correção e porque é seguro corrê-la duas vezes",
    es: "Un error, la corrección y por qué es seguro ejecutarla dos veces",
  },
  flow: {
    en: ["Declined", "Cancelled", "Approved", "Not delivered"],
    "pt-PT": ["Recusada", "Cancelada", "Aprovada", "Não entregue"],
    es: ["Rechazado", "Cancelado", "Aprobado", "No entregado"],
  },
};

function Card({
  href,
  title,
  line,
  meta,
  note,
  visual,
  lang,
  tags,
  metaIcon: MetaIcon,
}: {
  href: string;
  title: string;
  line: string;
  meta: string;
  note: string | null;
  visual: React.ReactNode;
  lang?: string;
  tags: Category[];
  metaIcon: Icon;
}) {
  const { language } = useLanguage();
  return (
    <Link
      href={href}
      className="group flex flex-col border border-border bg-surface transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-accent hover:shadow-md"
    >
      <div className="aspect-[16/10] overflow-hidden border-b border-border">
        {visual}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h2
          className="text-xl font-semibold leading-snug tracking-tight"
          lang={lang}
        >
          {title}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          {line}
        </p>
        <p className="mt-4 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MetaIcon
            size={16}
            weight="duotone"
            aria-hidden="true"
            className="shrink-0"
          />
          {meta}
        </p>
        {note && <p className="mt-1 text-sm text-muted-foreground">{note}</p>}
        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-2 pt-4">
          <span className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground group-hover:text-accent">
            {t.read[language]}
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </span>
          <ul
            className="flex flex-wrap justify-end gap-1.5"
            aria-label="Categories"
          >
            {tags.map((tag) => (
              <li
                key={tag}
                className="inline-flex items-center gap-1 border border-border px-2 py-0.5 text-xs text-muted-foreground"
              >
                {(() => {
                  const I = categoryIcon[tag];
                  return <I size={14} weight="duotone" aria-hidden="true" />;
                })()}
                {categories[tag][language]}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Link>
  );
}

export function CaseStudiesIndex() {
  const { language, href } = useLanguage();
  const flow = t.flow[language];
  const [filter, setFilter] = useState<Category | "all">("all");
  const show = (tags: Category[]) => filter === "all" || tags.includes(filter);
  const filters: (Category | "all")[] = ["all", "web", "payments"];

  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:px-12 md:py-20">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            {t.title[language]}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {t.intro[language]}
          </p>

          <div
            role="group"
            aria-label={t.filterLabel[language]}
            className="mt-10 flex flex-wrap gap-2"
          >
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className="inline-flex min-h-11 items-center gap-2 border border-border-strong px-4 text-sm text-muted-foreground transition-colors hover:border-accent hover:text-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
              >
                {f !== "all" &&
                  (() => {
                    const I = categoryIcon[f];
                    return <I size={20} weight="duotone" aria-hidden="true" />;
                  })()}
                {f === "all" ? t.all[language] : categories[f][language]}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {show(["web", "payments"]) && (
              <Card
                tags={["web", "payments"]}
                metaIcon={Clock}
                href={href(aorusCasePath)}
                title="Aorus Tale: the site I build and run for a private game server"
                lang="en"
                line={t.aorusLine[language]}
                meta={t.aorusMeta[language]}
                note={t.englishOnly[language]}
                visual={
                  <Image
                    src="/projects/aorus-home.jpg"
                    alt="Aorus Tale home page: an in-game scene behind the headline and a button to start playing."
                    width={1600}
                    height={1000}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                }
              />
            )}
            {show(["payments"]) && (
              <Card
                tags={["payments"]}
                metaIcon={Bug}
                href={href(caseStudy.path)}
                title={caseStudy.title[language]}
                line={caseStudy.description[language]}
                meta={t.paymentMeta[language]}
                note={null}
                visual={
                  <div className="flex h-full items-center justify-center bg-background p-6">
                    <ol className="grid w-full max-w-md grid-cols-2 gap-2 text-sm sm:grid-cols-4">
                      {flow.map((step, i) => (
                        <li
                          key={step}
                          className={
                            "border px-2 py-3 text-center " +
                            (i === flow.length - 1
                              ? "border-destructive text-foreground"
                              : "border-border-strong text-muted-foreground")
                          }
                        >
                          <span className="block font-mono text-xs">
                            {i + 1}.
                          </span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                }
              />
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
