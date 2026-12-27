import type { SiteLanguage } from "@/lib/site"

// Words for the creative page (/creative, /pt/creative, /es/creative). The
// software pages keep their own copy; only the switch label is shared.

export { creativePath, switchLabels } from "@/lib/portfolio-switch"

type Words = Record<SiteLanguage, string>

export const creativeCopy = {
  title: {
    en: "Creative websites | Ricardo Madeira",
    "pt-PT": "Sites criativos | Ricardo Madeira",
    es: "Webs creativas | Ricardo Madeira",
  },
  description: {
    en: "Three creative websites by Ricardo Madeira: The Invisible Man, an unofficial promo page for the 1933 film made from 19th-century engravings; NUWO, an uncommissioned shop concept hung in space; and Kloser, a prototype for an engineering firm.",
    "pt-PT":
      "Três sites criativos de Ricardo Madeira: The Invisible Man, uma página promocional não oficial para o filme de 1933, feita com gravuras do século XIX; NUWO, um conceito de loja suspenso no espaço que ninguém encomendou; e Kloser, um protótipo para uma empresa de engenharia.",
    es: "Tres webs creativas de Ricardo Madeira: The Invisible Man, una página promocional no oficial de la película de 1933, hecha con grabados del siglo XIX; NUWO, un concepto de tienda suspendido en el espacio que nadie encargó; y Kloser, un prototipo para una empresa de ingeniería.",
  },
  heading: {
    en: "Creative websites",
    "pt-PT": "Sites criativos",
    es: "Webs creativas",
  },
  language: { en: "Language", "pt-PT": "Idioma", es: "Idioma" },
  pieces: { en: "Pieces", "pt-PT": "Trabalhos", es: "Trabajos" },
  pause: { en: "Pause", "pt-PT": "Pausar", es: "Pausar" },
  play: { en: "Play", "pt-PT": "Retomar", es: "Reanudar" },
  motion: { en: "motion", "pt-PT": "movimento", es: "movimiento" },
} satisfies Record<string, Words>

export const pieces = {
  invisibleMan: {
    id: "invisible-man",
    name: "The Invisible Man",
    url: "/creative/invisible-man",
    text: {
      en: "An unofficial promo page for the 1933 film, made from 19th-century engravings. As you scroll, his bandages come off and there is nobody underneath.",
      "pt-PT":
        "Uma página promocional não oficial para o filme O Homem Invisível, de 1933, feita com gravuras do século XIX. Ao fazer scroll, as ligaduras saem e não há ninguém por baixo.",
      es: "Una página promocional no oficial de la película El hombre invisible, de 1933, hecha con grabados del siglo XIX. Al hacer scroll se le caen las vendas y debajo no hay nadie.",
    },
    visit: { en: "Visit The Invisible Man", "pt-PT": "Visitar The Invisible Man", es: "Visitar The Invisible Man" },
  },
  nuwo: {
    id: "nuwo",
    name: "NUWO",
    url: "https://nuwo.vercel.app",
    text: {
      en: "A shop for a clothing label, hung in space around its own logo. Concept by Forma Studio: nobody commissioned it and the label isn't involved.",
      "pt-PT":
        "Uma loja para uma marca de roupa, suspensa no espaço à volta do próprio logótipo. Conceito da Forma Studio: ninguém o encomendou e a marca não está envolvida.",
      es: "Una tienda para una marca de ropa, suspendida en el espacio alrededor de su propio logotipo. Concepto de Forma Studio: nadie lo encargó y la marca no participa.",
    },
    visit: { en: "Visit the concept", "pt-PT": "Ver o conceito", es: "Ver el concepto" },
  },
  kloser: {
    id: "kloser",
    name: "Kloser",
    url: "https://klose-omega.vercel.app",
    text: {
      en: "A prototype for an engineering firm in Rio de Janeiro. Pick a job and the building comes apart to show it.",
      "pt-PT":
        "Um protótipo para uma empresa de engenharia no Rio de Janeiro. Escolhe-se um serviço e o edifício desmonta-se para o mostrar.",
      es: "Un prototipo para una empresa de ingeniería de Río de Janeiro. Eliges un trabajo y el edificio se abre para enseñarlo.",
    },
    visit: { en: "Visit Kloser", "pt-PT": "Visitar o Kloser", es: "Visitar Kloser" },
    jobsLabel: {
      en: "Show a job on the building",
      "pt-PT": "Mostrar um serviço no edifício",
      es: "Ver un trabajo en el edificio",
    },
    // In the order the recording plays them; the roof is shown first.
    jobs: {
      en: ["Waterproofing", "Painting", "Electrics", "Roof"],
      "pt-PT": ["Impermeabilização", "Pintura", "Eletricidade", "Telhado"],
      es: ["Impermeabilización", "Pintura", "Electricidad", "Tejado"],
    },
  },
} as const

export type PieceId = keyof typeof pieces
export const pieceOrder: PieceId[] = ["invisibleMan", "nuwo", "kloser"]
