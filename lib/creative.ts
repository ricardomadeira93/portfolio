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
    en: "Four creative websites by Ricardo Madeira: Ummel, a video agency site that lasts one day; NUWO, an uncommissioned shop concept hung in space; Mood, a fashion storefront mockup; and Kloser, a prototype for an engineering firm.",
    "pt-PT":
      "Quatro sites criativos de Ricardo Madeira: Ummel, o site de uma produtora de vídeo que dura um dia; NUWO, um conceito de loja suspenso no espaço que ninguém encomendou; Mood, a maqueta de uma loja de moda; e Kloser, um protótipo para uma empresa de engenharia.",
    es: "Cuatro webs creativas de Ricardo Madeira: Ummel, la web de una productora de vídeo que dura un día; NUWO, un concepto de tienda suspendido en el espacio que nadie encargó; Mood, la maqueta de una tienda de moda; y Kloser, un prototipo para una empresa de ingeniería.",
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
  ummel: {
    name: "Ummel",
    url: "https://ummel.vercel.app",
    text: {
      en: "A site for Pedro Boullosa's video agency in Natal, Brazil. It lasts one day: the sun rises when you arrive and has set by the time you reach the end.",
      "pt-PT":
        "Um site para a produtora de vídeo de Pedro Boullosa, em Natal, no Brasil. Dura um dia: o sol nasce quando se entra e já se pôs quando se chega ao fim.",
      es: "Una web para la productora de vídeo de Pedro Boullosa en Natal, Brasil. Dura un día: el sol sale cuando entras y ya se ha puesto cuando llegas al final.",
    },
    visit: { en: "Visit Ummel", "pt-PT": "Visitar o Ummel", es: "Visitar Ummel" },
    sun: { en: "Move the sun", "pt-PT": "Mover o sol", es: "Mover el sol" },
    hours: {
      en: ["Dawn", "Morning", "Midday", "Afternoon", "Sunset"],
      "pt-PT": ["Amanhecer", "Manhã", "Meio-dia", "Tarde", "Pôr do sol"],
      es: ["Amanecer", "Mañana", "Mediodía", "Tarde", "Atardecer"],
    },
  },
  nuwo: {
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
  mood: {
    name: "Mood",
    url: "https://mood-gamma.vercel.app/en",
    text: {
      en: "A storefront mockup for a fashion house. You choose a door first: ready to wear, or made to order. The garments turn in 3D and the photography is stock.",
      "pt-PT":
        "A maqueta de uma loja online para uma casa de moda. Primeiro escolhe-se uma porta: pronto-a-vestir ou feito por medida. As peças rodam em 3D e as fotografias são de banco de imagens.",
      es: "La maqueta de una tienda online para una casa de moda. Primero eliges una puerta: prêt-à-porter o a medida. Las prendas giran en 3D y las fotos son de banco de imágenes.",
    },
    visit: { en: "Visit Mood", "pt-PT": "Visitar o Mood", es: "Visitar Mood" },
    alt: {
      left: {
        en: "A person seen from behind in a white hooded sweatshirt",
        "pt-PT": "Uma pessoa vista de costas, com uma sweatshirt branca com capuz",
        es: "Una persona de espaldas con una sudadera blanca con capucha",
      },
      right: {
        en: "A model in a cream top with white eyeliner, head tilted",
        "pt-PT": "Uma modelo com um top cor de creme e eyeliner branco, de cabeça inclinada",
        es: "Una modelo con un top color crema y delineador blanco, con la cabeza inclinada",
      },
    },
  },
  kloser: {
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
export const pieceOrder: PieceId[] = ["ummel", "nuwo", "mood", "kloser"]
