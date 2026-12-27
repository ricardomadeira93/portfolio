"use client"

import { languages, localePath, type SiteLanguage } from "@/lib/site"
import { creativePath } from "@/lib/creative"

const names: Record<SiteLanguage, string> = { en: "English", "pt-PT": "Português", es: "Español" }
const codes: Record<SiteLanguage, string> = { en: "EN", "pt-PT": "PT", es: "ES" }

// The native select, so phones open their own picker, but showing only the
// short code in the header: the full names appear once it is open. Choosing a
// language opens the same piece at that language's URL.
export function CreativeLanguage({ language, label }: { language: SiteLanguage; label: string }) {
  return (
    <label className="lang">
      <span className="vh">{label}</span>
      <span className="code" aria-hidden="true">
        {codes[language]}
      </span>
      <select
        value={language}
        onChange={(e) => {
          const now = document.querySelector<HTMLElement>(".stage")?.dataset.now
          const piece = now && now !== "invisible-man" ? `#${now}` : ""
          window.location.assign(localePath(e.target.value as SiteLanguage, creativePath) + piece)
        }}
      >
        {languages.map((item) => (
          <option key={item} value={item} lang={item}>
            {names[item]}
          </option>
        ))}
      </select>
    </label>
  )
}
