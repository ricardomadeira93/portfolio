"use client"

import { useEffect, useRef } from "react"
import { creativeCopy, creativePath, pieces, switchLabels } from "@/lib/creative"
import { localePath, type SiteLanguage } from "@/lib/site"
import { CreativeLanguage } from "./creative-language"

const media = (name: string) => `/creative/media/${name}`
// The phone recordings are framed for a tall screen; this query and the
// container query in creative.css pick the same one.
const tall = "(max-aspect-ratio: 9/10)"
const STEP = 1.45 // stage heights of scrolling between two pieces

function Still({ name, className }: { name: string; className?: string }) {
  return (
    <picture className={className}>
      <source media={tall} srcSet={media(`${name}-m.webp`)} />
      <img src={media(`${name}-d.webp`)} alt="" decoding="async" loading={name === "ummel" ? "eager" : "lazy"} />
    </picture>
  )
}

function Scene({ name, loop }: { name: string; loop?: boolean }) {
  return (
    <div className="media" aria-hidden="true">
      <Still name={name} className="still" />
      <video muted playsInline loop={loop} preload="none" tabIndex={-1} data-name={name} />
    </div>
  )
}

function MoodDoor({ name, alt }: { name: string; alt: string }) {
  return (
    <div className="half">
      <picture>
        <source type="image/avif" srcSet={`${media(`${name}-900.avif`)} 900w, ${media(`${name}-1400.avif`)} 1400w`} sizes="50vw" />
        <img
          src={media(`${name}-900.webp`)}
          srcSet={`${media(`${name}-900.webp`)} 900w, ${media(`${name}-1400.webp`)} 1400w`}
          sizes="50vw"
          alt={alt}
          loading="lazy"
          decoding="async"
        />
      </picture>
    </div>
  )
}

export function CreativePage({ language, fonts }: { language: SiteLanguage; fonts: string[] }) {
  const root = useRef<HTMLDivElement>(null)
  const { ummel, nuwo, mood, kloser } = pieces
  const t = creativeCopy

  useEffect(() => {
    const track = root.current
    if (!track) return
    return run(track, language, fonts)
  }, [language, fonts])

  return (
    <div className="cr" ref={root}>
      <div className="stage" data-now="ummel">
        <header className="bar">
          <h1>
            Ricardo Madeira<span className="vh">: {t.heading[language]}</span>
          </h1>
          <div className="tools">
            <nav className="switch" aria-label={switchLabels.nav[language]}>
              <a href={localePath(language, "/")}>{switchLabels.software[language]}</a>
              <a href={localePath(language, creativePath)} aria-current="page" data-top>
                {switchLabels.creative[language]}
              </a>
            </nav>
            <CreativeLanguage language={language} label={t.language[language]} />
          </div>
        </header>

        <main id="main" className="rooms">
          <section className="room ummel" id="ummel" data-i="0" aria-labelledby="h-ummel">
            <Scene name="ummel" />
            <div className="haze" />
            <div className="night" />
            <h2 id="h-ummel">{ummel.name}</h2>
            <div className="sea">
              <div>
                <p>{ummel.text[language]}</p>
                <a className="visit" href={ummel.url} target="_blank" rel="noopener">
                  {ummel.visit[language]}
                </a>
              </div>
              <label className="day js-only">
                <span>{ummel.sun[language]}</span>
                <input type="range" min="0" max="1000" defaultValue="0" aria-valuetext={ummel.hours[language][0]} />
              </label>
            </div>
          </section>

          <div className="ring" />

          <section className="room nuwo" id="nuwo" data-i="1" aria-labelledby="h-nuwo">
            <Scene name="nuwo" loop />
            <div className="words">
              <h2 id="h-nuwo">{nuwo.name}</h2>
              <div>
                <p>{nuwo.text[language]}</p>
                <a className="visit" href={nuwo.url} target="_blank" rel="noopener">
                  {nuwo.visit[language]}
                </a>
              </div>
            </div>
          </section>

          <section className="room mood" id="mood" data-i="2" aria-labelledby="h-mood">
            <div className="doors">
              <MoodDoor name="mood-left" alt={mood.alt.left[language]} />
              <MoodDoor name="mood-right" alt={mood.alt.right[language]} />
            </div>
            <h2 id="h-mood">{mood.name}</h2>
            <div className="words">
              <div>
                <p>{mood.text[language]}</p>
                <a className="visit" href={mood.url} target="_blank" rel="noopener">
                  {mood.visit[language]}
                </a>
              </div>
            </div>
            <div className="edge" />
          </section>

          <section className="room kloser" id="kloser" data-i="3" aria-labelledby="h-kloser">
            <Scene name="kloser" />
            <canvas className="fade" aria-hidden="true" />
            <div className="panel">
              <h2 id="h-kloser">{kloser.name}</h2>
              <div>
                <p>{kloser.text[language]}</p>
                <div className="services js-only" role="group" aria-label={kloser.jobsLabel[language]}>
                  {[3, 0, 1, 2].map((s) => (
                    <button key={s} type="button" data-s={s} aria-pressed={s === 3}>
                      {kloser.jobs[language][s]}
                    </button>
                  ))}
                </div>
              </div>
              <a className="visit" href={kloser.url} target="_blank" rel="noopener">
                {kloser.visit[language]}
              </a>
            </div>
          </section>
        </main>

        <nav className="index" aria-label={t.pieces[language]}>
          {[ummel, nuwo, mood, kloser].map((piece, i) => (
            <a key={piece.name} href={`#${piece.name.toLowerCase()}`} data-go={i} aria-current={i === 0 ? "true" : undefined}>
              {piece.name}
            </a>
          ))}
          <button type="button" className="pause js-only">
            <span className="verb">{t.pause[language]}</span>
            <span className="more">&nbsp;{t.motion[language]}</span>
          </button>
        </nav>
      </div>
    </div>
  )
}

// Everything that moves. Kept outside React: it runs on every scroll frame and
// only writes styles, so there is no state worth rendering.
function run(track: HTMLDivElement, language: SiteLanguage, fonts: string[]) {
  const $ = <T extends Element = HTMLElement>(s: string) => track.querySelector(s) as T
  const $$ = <T extends Element = HTMLElement>(s: string) => [...track.querySelectorAll(s)] as T[]
  const stage = $(".stage")
  const room = { ummel: $(".ummel"), nuwo: $(".nuwo"), mood: $(".mood"), kloser: $(".kloser") }
  const names = ["ummel", "nuwo", "mood", "kloser"] as const
  const ring = $(".ring")
  const [doorL, doorR] = $$(".half")
  const moodText = [$(".mood h2"), $(".mood .words")]
  const calm = matchMedia("(prefers-reduced-motion: reduce)")
  const narrow = matchMedia(tall)
  const corner = { first: [$(".bar h1"), $(".pause")], last: [$(".tools"), ...$$(".index a")] }
  const clamp = (v: number) => Math.min(1, Math.max(0, v))
  const off = new AbortController()
  const on = (el: EventTarget, type: string, fn: (e: Event) => void, opts: AddEventListenerOptions = {}) =>
    el.addEventListener(type, fn as EventListener, { ...opts, signal: off.signal })
  const timers = new Set<number>()
  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => (timers.delete(id), fn()), ms)
    timers.add(id)
    return id
  }
  const cancel = (id: number) => (clearTimeout(id), timers.delete(id))

  let paused = calm.matches
  let now = -1
  let S = 1
  let W = 1
  let frame = 0

  // Sources: AV1 where the browser can play it, H.264 otherwise; the tall cut on tall screens.
  const probe = document.createElement("video")
  const av1 = probe.canPlayType('video/mp4; codecs="av01.0.08M.08"') === "probably"
  const videos = $$<HTMLVideoElement>("video")
  const near = new Set<number>()
  function source(v: HTMLVideoElement, codec = av1) {
    const file = `${v.dataset.name}-${narrow.matches ? "m" : "d"}${codec ? ".av1" : ""}.mp4`
    if (v.dataset.file === file) return
    const at = v.currentTime
    v.dataset.file = file
    v.src = media(file)
    v.preload = "auto"
    if (at) on(v, "loadedmetadata", () => (v.currentTime = at), { once: true })
  }
  videos.forEach((v) => {
    on(v, "error", () => source(v, false), { once: true }) // AV1 refused after all: fall back
    on(v, "loadeddata", () => v.closest(".media")?.classList.add("ready"))
  })
  function bring(i: number) {
    if (near.has(i)) return
    near.add(i)
    room[names[i]].classList.add("near")
    const v = room[names[i]].querySelector("video")
    if (v) source(v)
    if (fonts[i]) document.fonts?.load(`16px ${fonts[i]}`).catch(() => {})
  }

  function layout() {
    S = stage.clientHeight
    W = stage.clientWidth
    // the painted horizon sits at 71.5% of the wide recording and 65% of the tall one; follow it through the cover crop
    const [aspect, line] = narrow.matches ? [950 / 1688, 0.65] : [1920 / 1200, 0.715]
    const h = Math.max(S, W / aspect)
    room.ummel.style.setProperty("--horizon", `${(S - h) / 2 + line * h}px`)
    // the Mood title sits low, but never on its own paragraph (longer pt and es copy, short screens)
    const words = $(".mood .words")
    room.mood.style.setProperty("--words-top", `${words.offsetTop}px`)
    videos.forEach((v) => v.dataset.file && source(v))
    render()
  }

  const top = () => track.getBoundingClientRect().top + window.scrollY

  // One door per piece, each opened by the scroll position itself.
  function render() {
    frame = 0
    const t = Math.max(0, (window.scrollY - top()) / S)
    const p = [1, 2, 3].map((i) => {
      const v = clamp((t - (STEP * (i - 1) + 0.28)) / (STEP - 0.38))
      return calm.matches ? +(v > 0.5) : v
    })
    const [oval, doors, roof] = p
    for (let i = 1; i < 4; i++) if (t > STEP * (i - 1) + 0.12) bring(i)

    const rx = oval * 0.74 * W
    const ry = Math.pow(oval, 1.5) * 0.74 * S
    room.nuwo.style.clipPath = oval < 1 ? `ellipse(${rx}px ${ry}px at 50% 46%)` : "none"
    ring.style.visibility = oval > 0 && oval < 1 ? "visible" : "hidden"
    ring.style.clipPath = `ellipse(${rx * 1.035 + 8}px ${ry * 1.05 + 8}px at 50% 46%)`

    const shut = 1 - Math.pow(1 - doors, 2)
    room.mood.style.clipPath = doors > 0 && roof < 1 ? "none" : "inset(50%)"
    doorL.style.transform = `translateY(${(shut - 1) * 100}%)`
    doorR.style.transform = `translateY(${(1 - shut) * 100}%)`
    moodText.forEach((e) => (e.style.opacity = String(clamp((doors - 0.72) / 0.25))))

    // while Mood's doors slide in, the corners change ink as the photographs reach them
    const mid = doors > 0 && doors < 1
    corner.first.forEach((e) => (e.style.color = mid ? (shut > 0.07 ? "#141313" : "#fff") : ""))
    corner.last.forEach((e) => (e.style.color = mid ? (shut > 0.94 ? "#141313" : "#fff") : ""))

    room.mood.style.transform = roof ? `translateY(${-roof * 122}%) rotate(${Math.sin((roof * Math.PI) / 2) * 5}deg)` : "none"
    $(".edge").style.opacity = roof > 0 ? "1" : "0"
    room.kloser.style.clipPath = roof > 0 ? "none" : "inset(50%)"

    const n = roof > 0.55 ? 3 : doors > 0.6 ? 2 : oval > 0.6 ? 1 : 0
    if (n !== now) {
      now = n
      stage.dataset.now = names[n]
      $$("[data-go]").forEach((a, i) => (i === n ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")))
      play()
    }
  }
  const go = (i: number, instant = false) => {
    bring(i)
    window.scrollTo({ top: top() + STEP * i * S, behavior: instant || calm.matches ? "instant" : "smooth" })
  }
  on(window, "scroll", () => (frame ||= requestAnimationFrame(render)), { passive: true })
  const sizes = new ResizeObserver(layout)
  sizes.observe(stage)
  sizes.observe($(".mood .words"))
  on(narrow, "change", layout)
  $$("[data-go]").forEach((a) =>
    on(a, "click", (e) => {
      e.preventDefault()
      go(Number((a as HTMLElement).dataset.go))
    })
  )
  on($("[data-top]"), "click", (e) => {
    e.preventDefault()
    go(0)
  })
  // tabbing into a piece that is still behind a door opens it
  $$(".room").forEach((r) => on(r, "focusin", () => Number(r.dataset.i) !== now && go(Number(r.dataset.i), true)))
  on(window, "keydown", (ev) => {
    const e = ev as KeyboardEvent
    const el = e.target as HTMLElement
    if (el.matches("input, select, textarea") || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
    const d = ({ ArrowRight: 1, ArrowDown: 1, PageDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 } as Record<string, number>)[e.key]
    if (d && now >= 0) {
      e.preventDefault()
      go(Math.min(3, Math.max(0, now + d)))
    }
  })

  // Ummel: the day plays by itself until someone takes hold of the sun
  const sky = $<HTMLVideoElement>(".ummel video")
  const sun = $<HTMLInputElement>(".day input")
  const night = $(".night")
  const hours = pieces.ummel.hours[language]
  let held = false
  let dusk = 0
  const hour = (v: number) => hours[v < 0.12 ? 0 : v < 0.38 ? 1 : v < 0.62 ? 2 : v < 0.86 ? 3 : 4]
  // the sea's and the sky's colour through the day (medians of the bottom third and the top 8% of the
  // phone recording, halved): on phones the shade under the words and the one under the header follow
  // them, green in the morning, brown at sunset
  const seas = [[11, 20, 16], [14, 28, 16], [8, 27, 16], [6, 30, 20], [13, 24, 16], [16, 17, 16], [16, 16, 10], [18, 16, 6], [22, 16, 3], [18, 10, 1]]
  const skies = [[7, 14, 14], [3, 17, 17], [17, 32, 17], [17, 33, 22], [17, 32, 17], [19, 25, 17], [32, 24, 15], [32, 18, 10], [18, 14, 7], [22, 10, 3]]
  const tint = (v: number) => {
    const x = Math.min(1, Math.max(0, v)) * (seas.length - 1)
    const i = Math.floor(x)
    const j = Math.ceil(x)
    const mix = (t: number[][]) => t[i].map((c, k) => Math.round(c + (t[j][k] - c) * (x - i))).join(" ")
    room.ummel.style.setProperty("--sea", mix(seas))
    room.ummel.style.setProperty("--sky", mix(skies))
  }
  on(sky, "loadedmetadata", () => (sky.playbackRate = 0.55))
  on(sun, "input", () => {
    held = true
    night.style.opacity = "0"
    cancel(dusk)
    sky.pause()
    if (sky.duration) sky.currentTime = (Number(sun.value) / 1000) * (sky.duration - 0.05)
    sun.setAttribute("aria-valuetext", hour(Number(sun.value) / 1000))
    tint(Number(sun.value) / 1000)
  })
  on(sky, "timeupdate", () => {
    if (held || !sky.duration) return
    const v = sky.currentTime / sky.duration
    sun.value = String(v * 1000)
    sun.setAttribute("aria-valuetext", hour(v))
    tint(v)
  })
  on(sky, "ended", () => {
    if (held) return
    dusk = later(() => {
      night.style.transition = "opacity 1.4s"
      night.style.opacity = "1"
      dusk = later(() => {
        sky.currentTime = 0
        night.style.opacity = "0"
        play()
      }, 1500)
    }, 2200)
  })

  // Kloser: four recorded jobs of 34 frames, each starting where the one before it ends.
  // Picked out of that order, the last frame shown dissolves into the start of the new job.
  const site = $<HTMLVideoElement>(".kloser video")
  const fade = $<HTMLCanvasElement>(".kloser .fade")
  const SEG = 34 / 24
  const tabs = $$<HTMLButtonElement>(".services button")
  let seg = 3
  let chosen = false
  let rest = 0
  let ticking = 0
  const mark = () => tabs.forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.s) === seg)))
  function dissolve() {
    if (!site.videoWidth || calm.matches) return
    fade.width = site.videoWidth
    fade.height = site.videoHeight
    fade.getContext("2d")?.drawImage(site, 0, 0)
    fade.style.transition = "none"
    fade.style.opacity = "1"
    on(site, "seeked", () => requestAnimationFrame(() => {
      fade.style.transition = "opacity .35s ease-out"
      fade.style.opacity = "0"
    }), { once: true })
  }
  function job(s: number) {
    const follows = s === (seg + 1) % 4 && site.paused && site.currentTime >= (seg + 1) * SEG - 0.1
    seg = s
    mark()
    cancel(rest)
    if (!follows) dissolve()
    if (calm.matches || paused) {
      site.currentTime = (s + 1) * SEG - 0.06
      return
    }
    // the roof's last frame is the first frame of waterproofing, so wrapping round needs a seek but no dissolve
    if (!follows || s === 0) site.currentTime = s * SEG + 0.01
    site.play().catch(() => {})
    watch()
  }
  tabs.forEach((b) => on(b, "click", () => {
    chosen = true
    job(Number(b.dataset.s))
  }))
  function watch() {
    cancelAnimationFrame(ticking)
    const tick = () => {
      if (!site.paused && site.currentTime >= (seg + 1) * SEG - 0.07) {
        site.pause()
        if (!chosen && !paused && now === 3) rest = later(() => job((seg + 1) % 4), 1700)
        return
      }
      if (!site.paused) ticking = requestAnimationFrame(tick)
    }
    ticking = requestAnimationFrame(tick)
  }
  on(site, "loadedmetadata", () => {
    if (site.currentTime < 0.01) site.currentTime = (seg + 1) * SEG - 0.06
  })

  const spin = $<HTMLVideoElement>(".nuwo video")
  function play() {
    const go = (v: HTMLVideoElement, yes: boolean) => (yes && !paused ? v.play().catch(() => {}) : v.pause())
    go(sky, now === 0 && !held)
    go(spin, now === 1)
    cancel(rest)
    if (now === 3 && !chosen && !paused) rest = later(() => job((seg + 1) % 4), 900)
    if (now !== 3 || paused) site.pause()
  }
  const pause = $(".pause")
  const verb = $(".verb")
  const label = () => {
    verb.textContent = paused ? creativeCopy.play[language] : creativeCopy.pause[language]
    pause.setAttribute("aria-pressed", String(paused))
  }
  on(pause, "click", () => {
    paused = !paused
    if (!paused) {
      held = false
      chosen = false
    }
    label()
    play()
  })
  on(calm, "change", () => {
    paused = calm.matches
    label()
    render()
    play()
  })

  // Mood: the door under the pointer opens wider
  const wide = (side?: 0 | 1) => {
    doorL.style.width = side === 0 ? "58%" : side === 1 ? "42.05%" : ""
    doorR.style.width = side === 1 ? "58%" : side === 0 ? "42.05%" : ""
  }
  if (matchMedia("(hover: hover)").matches) {
    on(doorL, "pointerenter", () => wide(0))
    on(doorR, "pointerenter", () => wide(1))
    on(room.mood, "pointerleave", () => wide())
  }

  bring(0)
  label()
  layout()
  // a link to /creative#mood opens on that piece
  const start = names.indexOf(location.hash.slice(1) as (typeof names)[number])
  if (start > 0) go(start, true)

  return () => {
    off.abort()
    sizes.disconnect()
    timers.forEach((id) => clearTimeout(id))
    cancelAnimationFrame(frame)
    cancelAnimationFrame(ticking)
  }
}
