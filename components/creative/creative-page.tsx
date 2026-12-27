"use client"

import { useEffect, useRef } from "react"
import { creativeCopy, creativePath, pieces, switchLabels } from "@/lib/creative"
import { localePath, type SiteLanguage } from "@/lib/site"
import { CreativeLanguage } from "./creative-language"
import { InvisibleTitle } from "./invisible-title"

const media = (name: string) => `/creative/media/${name}`
// The phone recordings are framed for a tall screen; this query and the
// container query in creative.css pick the same one.
const tall = "(max-aspect-ratio: 9/10)"
const STEP = 1.45 // stage heights of scrolling between two pieces

// first: the piece people see on arrival, its still fetched at once. off: it has a
// second still, shown instead when motion is reduced.
function Still({ name, className, first, off }: { name: string; className?: string; first?: boolean; off?: boolean }) {
  return (
    <picture className={className}>
      {off && <source media={`(prefers-reduced-motion: reduce) and ${tall}`} srcSet={media(`${name}-m-off.webp`)} />}
      {off && <source media="(prefers-reduced-motion: reduce)" srcSet={media(`${name}-d-off.webp`)} />}
      <source media={tall} srcSet={media(`${name}-m.webp`)} />
      <img
        src={media(`${name}-d.webp`)}
        alt=""
        decoding="async"
        loading={first ? "eager" : "lazy"}
        fetchPriority={first ? "high" : undefined}
      />
    </picture>
  )
}

function Scene({ name, loop, first, off }: { name: string; loop?: boolean; first?: boolean; off?: boolean }) {
  return (
    <div className="media" aria-hidden="true">
      <Still name={name} className="still" first={first} off={off} />
      <video muted playsInline loop={loop} preload="none" tabIndex={-1} data-name={name} />
    </div>
  )
}

export function CreativePage({ language, fonts }: { language: SiteLanguage; fonts: string[] }) {
  const root = useRef<HTMLDivElement>(null)
  const { invisibleMan: im, nuwo, kloser } = pieces
  const t = creativeCopy

  useEffect(() => {
    const track = root.current
    if (!track) return
    return run(track, language, fonts)
  }, [language, fonts])

  return (
    <div className="cr" ref={root}>
      <div className="stage" data-now="invisible-man">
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
          <section className="room im near" id="invisible-man" data-i="0" aria-labelledby="h-im">
            <Scene name="invisible-man" loop first off />
            <div className="words">
              <h2 id="h-im">
                <InvisibleTitle />
                <span className="vh">{im.name}</span>
              </h2>
              <div>
                <p>{im.text[language]}</p>
                <a className="visit" href={im.url} target="_blank" rel="noopener">
                  {im.visit[language]}
                </a>
              </div>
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
            <div className="edge" />
          </section>

          <section className="room kloser" id="kloser" data-i="2" aria-labelledby="h-kloser">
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
          {[im, nuwo, kloser].map((piece, i) => (
            <a key={piece.id} href={`#${piece.id}`} data-go={i} aria-current={i === 0 ? "true" : undefined}>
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
  const room = { im: $(".im"), nuwo: $(".nuwo"), kloser: $(".kloser") }
  const order = [room.im, room.nuwo, room.kloser]
  const names = ["invisible-man", "nuwo", "kloser"] as const
  const ring = $(".ring")
  const calm = matchMedia("(prefers-reduced-motion: reduce)")
  const narrow = matchMedia(tall)
  const corners = [$(".bar h1"), ...$$(".switch a"), $(".lang"), ...$$(".index a"), $(".pause")]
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
    v.closest(".media")?.classList.remove("ready") // the still stays in front until the new file has a picture
    v.src = media(file)
    v.preload = "auto"
    if (at) on(v, "loadedmetadata", () => (v.currentTime = at), { once: true })
  }
  // With motion reduced The Invisible Man stands with his bandages off, as his still does: the
  // video only replaces the still once it has been moved to that moment.
  const OFF = 5.5 // seconds: the middle of the hold with nobody in the clothes
  // A seek asked for before the picture has loaded can land at the start (seen in WebKit), so
  // a missed one is asked for again, a few times at most.
  videos.forEach((v) => {
    on(v, "error", () => source(v, false), { once: true }) // AV1 refused after all: fall back
    let tries = 0
    const show = () => {
      if (v.readyState < 2 || v.seeking) return
      if (calm.matches && v.dataset.name === "invisible-man" && Math.abs(v.currentTime - OFF) > 0.05) {
        if (tries++ < 3) v.currentTime = OFF
        return
      }
      v.closest(".media")?.classList.add("ready")
    }
    on(v, "loadeddata", show)
    on(v, "seeked", show)
  })
  function bring(i: number) {
    if (near.has(i)) return
    near.add(i)
    order[i].classList.add("near")
    const v = order[i].querySelector("video")
    if (v) source(v)
    if (fonts[i]) document.fonts?.load(`16px ${fonts[i]}`).catch(() => {})
  }

  function layout() {
    S = stage.clientHeight
    W = stage.clientWidth
    boxes = []
    videos.forEach((v) => v.dataset.file && source(v))
    render()
  }

  const top = () => track.getBoundingClientRect().top + window.scrollY

  // Each corner word's box on the stage, measured once per layout and change of face,
  // and the ink that reads on The Invisible Man behind it
  type Box = [number, number, number, number]
  let boxes: Box[] = []
  let dark: boolean[] = []
  let mixed: boolean[] = [] // neither ink reads over the whole box: it straddles the coat's edge
  const place = () => {
    const box = stage.getBoundingClientRect()
    const at = (e: Element): Box => {
      const r = e.getBoundingClientRect()
      return [r.left - box.left, r.top - box.top, r.width, r.height]
    }
    boxes = corners.map(at)
    const m = at(room.im.querySelector(".media") as Element)
    const read = boxes.map((b) => darkReads(b, m))
    dark = read.map(([d]) => d)
    mixed = read.map(([, worst]) => worst < 4.5)
  }

  // The Invisible Man is black on the left and yellow on the right, with a black coat in the
  // yellow. Each corner word over him takes the ink that reads best on what lies under it, read
  // off his two stills (bandaged, and with the hat lifted when they are off) where the cover crop
  // puts them. Off the picture is the stage's own black.
  const PAPER = "#f2dcbb"
  const BLACK = "#0e110c"
  const linear = (c: number) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  const lumOf = (r: number, g: number, b: number) => 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b)
  const LP = lumOf(0xf2, 0xdc, 0xbb)
  const LB = lumOf(0x0e, 0x11, 0x0c)
  const contrast = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
  type Pixels = { data: Uint8ClampedArray; w: number; h: number }
  let under: Pixels[] = []
  function darkReads([l, t, w, h]: Box, [ml, mt, mw, mh]: Box): [boolean, number] {
    if (!under.length) return [false, 99]
    const { w: iw, h: ih } = under[0]
    const s = Math.max(mw / iw, mh / ih)
    const ox = ml + (mw - iw * s) / 2
    const oy = mt + (narrow.matches ? 0 : (mh - ih * s) / 2) // the tall cut keeps its top edge
    const lums: number[] = []
    for (let y = t; y <= t + h; y += 2)
      for (let x = l; x <= l + w; x += 2) {
        const u = Math.floor((x - ox) / s)
        const v = Math.floor((y - oy) / s)
        const inside = x >= ml && x < ml + mw && y >= mt && y < mt + mh && u >= 0 && v >= 0 && u < iw && v < ih
        if (!inside) lums.push(LB)
        else for (const p of under) lums.push(lumOf(p.data[(v * iw + u) * 4], p.data[(v * iw + u) * 4 + 1], p.data[(v * iw + u) * 4 + 2]))
      }
    // compare the two inks where each reads worst: the tenth percentile of contrast over the box
    const worst = (ink: number) => lums.map((q) => contrast(ink, q)).sort((a, b) => a - b)[Math.floor(lums.length / 10)]
    const [b, p] = [worst(LB), worst(LP)]
    return [b > p, Math.max(b, p)]
  }
  // a word that crosses two grounds carries its own: light ink with a tight dark outline
  const OUTLINE = "1px 1px 0 #0e110c, -1px 1px 0 #0e110c, 1px -1px 0 #0e110c, -1px -1px 0 #0e110c, 0 0 3px #0e110c, 0 0 8px #0e110c"
  const stills = new Set<string>()
  function sample() {
    const shown = room.im.querySelector<HTMLImageElement>(".still img")?.currentSrc
    if (!shown) return
    const base = shown.replace("-off.webp", ".webp")
    const files = [base, base.replace(".webp", "-off.webp")]
    if (files.every((f) => stills.has(f))) return
    files.forEach((f) => stills.add(f))
    under = []
    files.forEach((file) => {
      const img = new Image()
      img.src = file
      img
        .decode()
        .then(() => {
          // a quarter of the recording's size is plenty to tell black from yellow
          const c = document.createElement("canvas")
          c.width = Math.round(img.naturalWidth / 4)
          c.height = Math.round(img.naturalHeight / 4)
          const g = c.getContext("2d", { willReadFrequently: true })
          if (!g) return
          g.drawImage(img, 0, 0, c.width, c.height)
          under = [...under.filter((p) => p.w === c.width), { data: g.getImageData(0, 0, c.width, c.height).data, w: c.width, h: c.height }]
          boxes = []
          render()
        })
        .catch(() => {})
    })
  }

  // One door per piece, each opened by the scroll position itself.
  function render() {
    frame = 0
    const t = Math.max(0, (window.scrollY - top()) / S)
    const p = [1, 2].map((i) => {
      const v = clamp((t - (STEP * (i - 1) + 0.28)) / (STEP - 0.38))
      return calm.matches ? +(v > 0.5) : v
    })
    const [oval, roof] = p
    for (let i = 1; i < 3; i++) if (t > STEP * (i - 1) + 0.12) bring(i)

    const rx = oval * 0.74 * W
    const ry = Math.pow(oval, 1.5) * 0.74 * S
    room.nuwo.style.clipPath = oval < 1 ? `ellipse(${rx}px ${ry}px at 50% 46%)` : "none"
    ring.style.visibility = oval > 0 && oval < 1 ? "visible" : "hidden"
    ring.style.clipPath = `ellipse(${rx * 1.035 + 8}px ${ry * 1.05 + 8}px at 50% 46%)`

    // NUWO comes off like a roof, tipping up from its bottom right corner, and Kloser is underneath
    const lift = -roof * 1.22 * S
    const tip = (Math.sin((roof * Math.PI) / 2) * 5 * Math.PI) / 180
    room.nuwo.style.transform = roof ? `translateY(${lift}px) rotate(${tip}rad)` : "none"
    $(".edge").style.opacity = roof > 0 ? "1" : "0"
    room.kloser.style.clipPath = roof > 0 ? "none" : "inset(50%)"

    // meanwhile each corner word takes the ink of the piece under it. Over The Invisible Man:
    // the ink read off his stills, or NUWO's white once the oval has reached the word. During the
    // roof: white while the dark roof still covers it, Kloser's black once the roof has cleared it.
    // A halo in the other colour carries the word over the edges as it crosses
    const mid = roof > 0 && roof < 1
    const first = !mid && oval < 1 && under.length > 0
    if ((mid || first) && !boxes.length) place()
    corners.forEach((e, k) => {
      if (!mid && !first) return (e.style.color = e.style.textShadow = "")
      const cx = boxes[k][0] + boxes[k][2] / 2
      const cy = boxes[k][1] + boxes[k][3] / 2
      if (first) {
        // how many of the word's four corners the oval has reached
        const [l, t, w, h] = boxes[k]
        const inOval = (x: number, y: number) => oval > 0 && ((x - W / 2) / rx) ** 2 + ((y - 0.46 * S) / ry) ** 2 <= 1
        const reached = [inOval(l, t), inOval(l + w, t), inOval(l, t + h), inOval(l + w, t + h)].filter(Boolean).length
        if (reached === 4) {
          e.style.color = "#fff"
          e.style.textShadow = ""
        } else if (reached || mixed[k]) {
          e.style.color = reached ? "#fff" : PAPER
          e.style.textShadow = OUTLINE
        } else {
          e.style.color = dark[k] ? BLACK : PAPER
          e.style.textShadow = dark[k] ? "0 0 1px #f6d030, 0 0 4px #f6d030" : "0 0 1px #0e110c, 0 0 4px #0e110c, 0 0 10px #0e110c"
        }
        return
      }
      // the word's middle, carried back through NUWO's transform onto the roof as it was
      const dx = cx - W
      const dy = cy - S - lift
      const across = Math.cos(tip) * dx + Math.sin(tip) * dy
      const down = Math.cos(tip) * dy - Math.sin(tip) * dx
      const roofed = down <= 0 && across >= -W
      e.style.color = roofed ? "#fff" : "#171717"
      e.style.textShadow = roofed ? "0 0 1px #141414, 0 0 4px #141414, 0 0 10px #141414" : "0 0 1px #f3f3f3, 0 0 4px #f3f3f3, 0 0 10px #f3f3f3"
    })

    const n = roof > 0.55 ? 2 : oval > 0.6 ? 1 : 0
    if (n !== now) {
      now = n
      stage.dataset.now = names[n]
      boxes = [] // the header and index change face with the piece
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
      go(Math.min(2, Math.max(0, now + d)))
    }
  })

  // The Invisible Man: the bandages come off and wind back on by themselves, on a loop.
  // With motion reduced he stands with them off, as the still under him does.
  const film = $<HTMLVideoElement>(".im video")
  const unwrapped = () => {
    if (calm.matches && film.readyState >= 1) film.currentTime = OFF
  }
  on(film, "loadedmetadata", unwrapped)
  on(room.im.querySelector(".still img") as HTMLImageElement, "load", sample)
  document.fonts?.ready.then(() => {
    boxes = []
    render()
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
        if (!chosen && !paused && now === 2) rest = later(() => job((seg + 1) % 4), 1700)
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
    go(film, now === 0)
    go(spin, now === 1)
    cancel(rest)
    if (now === 2 && !chosen && !paused) rest = later(() => job((seg + 1) % 4), 900)
    if (now !== 2 || paused) site.pause()
  }
  const pause = $(".pause")
  const verb = $(".verb")
  const label = () => {
    verb.textContent = paused ? creativeCopy.play[language] : creativeCopy.pause[language]
    pause.setAttribute("aria-pressed", String(paused))
  }
  on(pause, "click", () => {
    paused = !paused
    if (!paused) chosen = false
    label()
    play()
  })
  on(calm, "change", () => {
    paused = calm.matches
    unwrapped()
    stills.clear()
    sample()
    label()
    render()
    play()
  })

  bring(0)
  label()
  layout()
  sample()
  // a link to /creative#kloser opens on that piece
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
