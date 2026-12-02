// What may be shown about the project. The owner agreed to it being public
// (Ricardo, 2 Dec 2026). Every page that mentions the project reads from here,
// so turning a switch off removes that item everywhere at once.
export const disclosure = {
  // The "Aorus Tale" name, the live link and the screenshots, which show the brand.
  named: true,
  // The August 2026 incident: bridge source backups served as plain text.
  // Written in components/aorus-case.tsx; off until Ricardo chooses to show it.
  incident: false,
}

// True while any TODO on the case study is unanswered: noindex, out of the
// sitemap, open questions shown on the page.
export const caseDraft = false

// Results confirmed by Ricardo, each with when it was measured. Empty means the
// "Measured results" section is not shown. Candidates: work/2026-12-02-aorus-case-study/claims.md.
export const measuredResults: { text: string; measured: string }[] = []

export const aorusTitle = disclosure.named ? "Aorus Tale" : "Game community site"
export const aorusUrl = disclosure.named ? "https://www.aorustale.com/" : undefined

export const aorusCasePath = "/case-studies/aorus-tale"
