import { useEffect, useRef } from 'react'

/*
  Vinflaskan som häller när man scrollar (bara startsidan).

  Hand, flaska och glas är tunna guldlinjer. Bara vinet har färg.
  Flaskan står i heron och strålen rinner i vänstermarginalen ner till ett glas i sidfoten.
  SIDE byter sida: hela teckningen speglas, så geometrin nedan är ritad för höger sida.
  Allt ligger i ett lager med dokumentkoordinater, så att strålen följer sidan och inte skärmen.
*/

const SIDE = 'left' // 'left' eller 'right'
const FLIP = SIDE === 'left' ? -1 : 1

// ---------- Flaskan, lokala koordinater: botten vid x=0, mynningen vid x=300, mittaxel y=0 ----------
const GRIP = 70 // där handen håller, flaskan roterar kring den punkten
const LIP = { x: 300, y: 10 } // nedre kanten av mynningen, där vinet lämnar flaskan
const REST = -6 // vinkel innan man scrollat
const POUR = 24 // vinkel när den häller
const TIP_START = 4 // flaskan tippar så fort man börjar scrolla, medan den fortfarande syns

const BOTTLE =
  'M 0,-32 Q 0,-38 6,-38 L 186,-38 C 206,-38 214,-13 234,-12 L 286,-12 L 287,-15 L 300,-15 L 300,15 L 287,15 L 286,12 L 234,12 C 214,13 206,38 186,38 L 6,38 Q 0,38 0,32 Z'
const BOTTLE_INSIDE =
  'M 3,-31 Q 3,-35 8,-35 L 186,-35 C 204,-35 213,-9.5 234,-9.5 L 299,-9.5 L 299,9.5 L 234,9.5 C 213,9.5 204,35 186,35 L 8,35 Q 3,35 3,31 Z'

// Handen: armen kommer snett uppifrån som i heronfotot, med skjortmanschett, och tonar bort mot sidhuvudet.
// Handryggen ligger över flaskan och fingrarna går runt dess framsida.
const ARM_FILL =
  'M 11.2,-63.4 L -1.2,-86.6 L -9.6,-97.8 L -75.2,-198.6 L -116.8,-167.4 L -38.4,-76.2 L -30,-65 L -11.2,-46.6 Z'
const ARM_LINES =
  'M 11.2,-63.4 L -1.2,-86.6 M -11.2,-46.6 L -30,-65 M -1.2,-86.6 L -30,-65 L -38.4,-76.2 L -9.6,-97.8 Z M -7.6,-101.8 L -75.2,-198.6 M -42.8,-75.4 L -116.8,-167.4 M -7.6,-101.8 L -42.8,-75.4'
const HAND_BACK = 'M 11.2,-63.4 C 40,-72 84,-62 114,-40 L 118,-38 L 4,-38 C -4,-40 -9,-43 -11.2,-46.6 Z'
const KNUCKLES = 'M 40,-62 C 62,-60 84,-54 100,-46'
const THUMB = 'M 88,-58 C 110,-55 130,-50 150,-45'
const FINGERS = [
  'M 64,-46 C 62,-30 60,-16 58,-3',
  'M 80,-46 C 79,-28 77,-8 74,8',
  'M 96,-44 C 96,-24 94,-2 90,14',
  'M 112,-40 C 113,-20 111,0 106,11',
]

// ---------- Glaset, lokala koordinater ----------
const GLASS_W = 64
const GLASS_H = 124
const BOWL = 'M 10,1 C 6,14 2,30 4,40 C 7,56 20,63 32,63 C 44,63 57,56 60,40 C 62,30 58,14 54,1'
const BOWL_BOTTOM = 62
const BOWL_FULL = 26 // vinytan när glaset är fullt
const FILL_TIME = 2.6 // sekunder att fylla glaset

// ---------- Hjälpare ----------
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const lerp = (a, b, t) => a + (b - a) * t
const rotate = (x, y, deg) => {
  const a = (deg * Math.PI) / 180
  return { x: x * Math.cos(a) - y * Math.sin(a), y: x * Math.sin(a) + y * Math.cos(a) }
}
// Mynningen relativt handen vid en viss vinkel
const lipAt = (deg) => rotate(LIP.x - GRIP, LIP.y, deg)
const LIP_POUR = lipAt(POUR)
const ARC_DX = 14 // hur långt ut strålen bågar innan den faller rakt
const ARC_DY = 32
const ARM_HEIGHT = 125 // ungefär hur högt över greppet teckningen når, för att räkna ut skalan

function Tube({ d, w = 15 }) {
  // Ett finger: guldkontur med mörk fyllning, ritad som två streck på varandra
  return (
    <>
      <path d={d} className="pour__tube" style={{ stroke: 'var(--gold)', strokeWidth: w }} />
      <path d={d} className="pour__tube" style={{ stroke: 'var(--ink)', strokeWidth: w - 2.6 }} />
    </>
  )
}

export default function WinePour() {
  const rootRef = useRef(null)
  const bottleRef = useRef(null)
  const tiltRefs = useRef([])
  const bottleWineRef = useRef(null)
  const bottleSurfaceRef = useRef(null)
  const arcRef = useRef(null)
  const streamRef = useRef(null)
  const glassRef = useRef(null)
  const glassWineRef = useRef(null)
  const glassSurfaceRef = useRef(null)
  const rippleRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let L = null

    const s = {
      tip: 0,
      tipTarget: 0,
      head: 0,
      fill: 0,
      done: false,
      gone: false,
      tail: 0,
      tailV: 0,
      vel: 0,
      lastY: window.scrollY,
      lastT: 0,
      raf: 0,
      hitting: false,
    }

    if (reduce) {
      // Ingen rörelse: flaskan står still och glaset är redan fyllt
      s.fill = 1
      s.done = true
      s.gone = true
    }

    const surfaceY = () => L.glassTop + BOWL_BOTTOM - s.fill * (BOWL_BOTTOM - BOWL_FULL)

    function measure() {
      const vw = document.documentElement.clientWidth
      const vh = window.innerHeight
      const gutter = clamp(vw * 0.04, 20, 56)
      const margin = Math.max((vw - 1320) / 2, gutter)
      const inset = Math.max(38, margin / 2)
      const streamX = SIDE === 'left' ? inset : vw - inset

      // Flaskan ska rymmas mellan sidhuvudet och heroraden "Vinbar & restaurang", så den skalas efter utrymmet
      const eyebrow = document.querySelector('.hero__eyebrow')
      const eyebrowTop = eyebrow ? eyebrow.getBoundingClientRect().top + window.scrollY : vh * 0.3
      const headerBottom = 118
      const band = eyebrowTop - headerBottom
      const scale = clamp((band - 16) / (ARM_HEIGHT + LIP_POUR.y + 20), 0.5, 0.9)

      const gripX = streamX - FLIP * scale * (LIP_POUR.x + ARC_DX)
      const gripY = eyebrowTop - 24 - scale * (LIP_POUR.y + 14)

      const ornament = document.querySelector('.site-footer__ornament')
      const r = ornament?.getBoundingClientRect()
      const base = r ? r.top + window.scrollY + r.height / 2 : document.documentElement.scrollHeight - 120

      return {
        enabled: vw >= 1100,
        vh,
        scale,
        streamX,
        gripX,
        gripY,
        streamTop: gripY + scale * (LIP_POUR.y + ARC_DY),
        glassTop: base - GLASS_H,
        maxScroll: document.documentElement.scrollHeight - vh,
      }
    }

    function layout() {
      L = measure()
      bottleRef.current.style.transform = `translate(${L.gripX}px, ${L.gripY}px) scale(${FLIP * L.scale}, ${L.scale})`
      glassRef.current.style.transform = `translate(${L.streamX - GLASS_W / 2}px, ${L.glassTop}px)`
      streamRef.current.style.left = `${L.streamX}px`

      const m = LIP_POUR
      const dir = rotate(1, 0, POUR)
      arcRef.current.setAttribute(
        'd',
        `M ${m.x},${m.y} C ${m.x + dir.x * 12},${m.y + dir.y * 12} ${m.x + ARC_DX},${m.y + 12} ${m.x + ARC_DX},${m.y + ARC_DY + 1}`,
      )

      if (!s.head) s.head = L.streamTop
      s.head = clamp(s.head, L.streamTop, surfaceY())
    }

    function render() {
      const angle = lerp(REST, POUR, s.tip)
      const tf = `rotate(${angle.toFixed(3)}) translate(${-GRIP} 0)`
      tiltRefs.current.forEach((el) => el?.setAttribute('transform', tf))

      // Vinet i flaskan sjunker i takt med hur mycket som hällts
      const span = L.glassTop + BOWL_BOTTOM - L.streamTop
      const poured = clamp((s.head - L.streamTop) / span, 0, 1) * 0.7 + s.fill * 0.3
      const level = lerp(lerp(-4, 32, poured), lerp(-18, 86, poured), s.tip)
      bottleWineRef.current.setAttribute('y', level.toFixed(2))
      bottleSurfaceRef.current.setAttribute('y', (level - 0.6).toFixed(2))

      // Strålen
      const top = s.done ? s.tail : L.streamTop
      const height = s.gone ? 0 : Math.max(0, s.head - top)
      const st = streamRef.current.style
      st.top = `${top}px`
      st.height = `${height}px`
      st.opacity = height > 1 ? 1 : 0

      const pouring = !s.done && s.tip > 0.92
      arcRef.current.style.opacity = pouring ? 1 : 0

      const w = 2.2 + clamp(s.vel / 16, 0, 1) * 3.2
      root.style.setProperty('--pour-w', `${w.toFixed(2)}px`)

      // Glaset
      const surface = surfaceY() - L.glassTop
      glassWineRef.current.setAttribute('y', surface.toFixed(2))
      glassWineRef.current.setAttribute('height', (GLASS_H - surface).toFixed(2))
      glassSurfaceRef.current.setAttribute('y', (surface - 0.5).toFixed(2))
      glassSurfaceRef.current.style.opacity = s.fill > 0.02 ? 1 : 0
      rippleRef.current.setAttribute('transform', `translate(32 ${surface.toFixed(2)})`)
      rippleRef.current.classList.toggle('is-on', s.hitting)
    }

    function frame(t) {
      s.raf = 0
      if (!L.enabled) return
      const dt = s.lastT ? Math.min(0.05, (t - s.lastT) / 1000) : 1 / 60
      s.lastT = t

      const y = window.scrollY
      s.vel = lerp(s.vel, Math.abs(y - s.lastY), 0.1)
      s.lastY = y

      // Flaskan tippar när man börjar scrolla, och reser sig igen när glaset är fullt
      if (y > TIP_START) s.tipTarget = 1
      if (s.done) s.tipTarget = 0
      s.tip = lerp(s.tip, s.tipTarget, 0.09)
      if (Math.abs(s.tip - s.tipTarget) < 0.001) s.tip = s.tipTarget

      const pouring = !s.done && s.tip > 0.92
      let behind = 0
      s.hitting = false

      if (pouring) {
        // Strålens främre kant ligger strax ovanför skärmens nederkant och går aldrig tillbaka uppåt
        const surface = surfaceY()
        const atBottom = y >= L.maxScroll - 80
        const target = atBottom ? surface : Math.min(surface, y + L.vh * 0.88)
        behind = target - s.head
        if (behind > 0) s.head += behind * 0.12 + Math.min(2, behind)
        s.head = Math.min(s.head, surface)

        if (s.head >= surface - 1) {
          s.hitting = true
          s.fill = Math.min(1, s.fill + dt / FILL_TIME)
          s.head = surfaceY()
          if (s.fill >= 1) {
            s.done = true
            s.hitting = false
            s.tail = L.streamTop
            s.tailV = 0
          }
        }
      }

      // När glaset är fullt släpper strålen från flaskan och sista biten faller ner
      if (s.done && !s.gone) {
        s.tailV += 2600 * dt
        s.tail += s.tailV * dt
        if (s.tail >= s.head) s.gone = true
      }

      render()

      const busy =
        s.vel > 0.05 ||
        s.tip !== s.tipTarget ||
        s.hitting ||
        behind > 0.5 ||
        (s.done && !s.gone)
      if (busy) s.raf = requestAnimationFrame(frame)
      else s.lastT = 0
    }

    const wake = () => {
      if (!s.raf && !reduce) s.raf = requestAnimationFrame(frame)
    }

    const relayout = () => {
      layout()
      render()
      wake()
    }

    relayout()
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', relayout)
    // Sidans höjd ändras när typsnitt och bilder laddas, då måste glaset flyttas
    const ro = new ResizeObserver(relayout)
    ro.observe(document.body)

    return () => {
      cancelAnimationFrame(s.raf)
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', relayout)
      ro.disconnect()
    }
  }, [])

  const tilt = (i) => (el) => {
    tiltRefs.current[i] = el
  }

  return (
    <div className="pour" ref={rootRef} aria-hidden="true">
      {/* ---------- Hand och flaska. SVG:ns origo är handens grepp ---------- */}
      <svg className="pour__bottle" ref={bottleRef} width="1" height="1">
        <defs>
          <clipPath id="pour-bottle-inside">
            <path ref={tilt(0)} d={BOTTLE_INSIDE} />
          </clipPath>
          <linearGradient id="pour-arm-fade" gradientUnits="userSpaceOnUse" x1="-18" y1="-79" x2="-84" y2="-167">
            <stop offset="0" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id="pour-arm-mask" maskUnits="userSpaceOnUse" x="-160" y="-230" width="200" height="210">
            <rect x="-160" y="-230" width="200" height="210" fill="url(#pour-arm-fade)" />
          </mask>
        </defs>

        {/* Flaskans glas */}
        <g ref={tilt(1)}>
          <path d={BOTTLE} fill="rgba(14, 11, 9, 0.82)" />
        </g>

        {/* Vinet i flaskan: ytan är alltid vågrät, oavsett hur flaskan lutar */}
        <g clipPath="url(#pour-bottle-inside)">
          <rect ref={bottleWineRef} className="pour__bottle-wine" x="-400" y="0" width="800" height="600" />
          <rect ref={bottleSurfaceRef} className="pour__bottle-surface" x="-400" y="0" width="800" height="1.2" />
        </g>

        {/* Strålen bågar ut ur mynningen */}
        <path ref={arcRef} className="pour__arc" d="" vectorEffect="non-scaling-stroke" />

        {/* Konturer, etikett och hand */}
        <g ref={tilt(2)} className="pour__lines">
          <path d={BOTTLE} />
          <path d="M 14,-30 L 182,-30" className="pour__shine" />
          <path d="M 0,-20 Q 9,0 0,20" />
          <path d="M 250,-12 L 250,12 M 254,-12 L 254,12" />
          <rect x="132" y="-25" width="48" height="50" />
          <rect x="135" y="-22" width="42" height="44" className="pour__shine" />
          <path d="M 156,-6 L 162,0 L 156,6 L 150,0 Z" />

          <g mask="url(#pour-arm-mask)">
            <path d={ARM_FILL} fill="var(--ink)" stroke="none" />
            <path d={ARM_LINES} />
          </g>
          <Tube d={THUMB} w={14} />
          {FINGERS.map((d) => (
            <Tube key={d} d={d} w={13} />
          ))}
          <path d={HAND_BACK} fill="var(--ink)" />
          <path d={KNUCKLES} className="pour__shine" />
        </g>
      </svg>

      {/* ---------- Strålen ---------- */}
      <div className="pour__stream" ref={streamRef} />

      {/* ---------- Glaset i sidfoten ---------- */}
      <svg
        className="pour__glass"
        ref={glassRef}
        width={GLASS_W}
        height={GLASS_H}
        viewBox={`0 0 ${GLASS_W} ${GLASS_H}`}
      >
        <defs>
          <clipPath id="pour-bowl">
            <path d={`${BOWL} Z`} />
          </clipPath>
        </defs>
        <g clipPath="url(#pour-bowl)">
          <path d={`${BOWL} Z`} fill="rgba(14, 11, 9, 0.6)" />
          <rect ref={glassWineRef} className="pour__glass-wine" x="0" y={BOWL_BOTTOM} width={GLASS_W} height="0" />
          <rect ref={glassSurfaceRef} className="pour__bottle-surface" x="0" y={BOWL_BOTTOM} width={GLASS_W} height="1" />
        </g>
        <g ref={rippleRef} className="pour__ripple">
          <ellipse rx="7" ry="1.6" />
        </g>
        <g className="pour__lines">
          <path d={BOWL} />
          <ellipse cx="32" cy="1" rx="22" ry="2.4" />
          <path d="M 12,14 C 9,24 8,34 10,42" className="pour__shine" />
          <path d="M 32,63 L 32,119" />
          <ellipse cx="32" cy="120.5" rx="21" ry="3" />
        </g>
      </svg>
    </div>
  )
}
