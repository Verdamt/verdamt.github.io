import { type RefObject, useEffect, useRef } from 'react'

export type HeroAmbientTheme = 'verdamt' | 'antares' | 'zerta'

interface HeroBackgroundProps {
  activeTheme: HeroAmbientTheme
  pointerRef: RefObject<{ x: number; y: number; active: boolean }>
}

interface StarParticle {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  baseAlpha: number
  phase: number
  twinkleSpeed: number
  tint: 'gold' | 'champagne' | 'ivory'
  depth: number
  anchor: boolean
}

interface ShootingStreak {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  length: number
}

const TINT_RGB: Record<StarParticle['tint'], string> = {
  gold: '205, 178, 118',
  champagne: '235, 215, 168',
  ivory: '238, 242, 252',
}

function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function HeroBackground({ activeTheme, pointerRef }: HeroBackgroundProps) {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const host = hostRef.current
    const canvas = canvasRef.current
    if (!host || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = host.clientWidth || 1280
    let height = host.clientHeight || 720
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let particles: StarParticle[] = []
    let streaks: ShootingStreak[] = []
    let nextStreakTick = 180
    let rafId = 0
    let isVisible = true
    let smoothPtrX = width * 0.56
    let smoothPtrY = height * 0.44

    const initParticles = () => {
      const rand = mulberry32(20261223)
      const count = width < 640 ? 28 : width < 1024 ? 64 : 104
      particles = Array.from({ length: count }, (_, idx) => {
        const tintRoll = rand()
        const tint: StarParticle['tint'] =
          tintRoll < 0.48 ? 'gold' : tintRoll < 0.82 ? 'champagne' : 'ivory'
        const anchor = idx % 8 === 0
        return {
          x: rand() * width,
          y: rand() * height,
          vx: (rand() - 0.5) * 0.2,
          vy: (rand() - 0.5) * 0.16,
          r: anchor ? 2.4 + rand() * 0.75 : 1.15 + rand() * 1.05,
          baseAlpha: anchor ? 0.65 + rand() * 0.3 : 0.42 + rand() * 0.42,
          phase: rand() * Math.PI * 2,
          twinkleSpeed: 0.012 + rand() * 0.018,
          tint,
          depth: 0.35 + rand() * 0.65,
          anchor,
        }
      })
    }

    const resize = () => {
      width = host.clientWidth || 1280
      height = host.clientHeight || 720
      dpr = width < 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      initParticles()
    }

    const spawnStreak = (tick: number) => {
      const angle = (22 + ((tick * 17) % 18)) * (Math.PI / 180)
      const speed = 7.5
      const startX = width * (0.14 + (((tick * 37) % 58) / 100))
      const startY = height * (0.04 + (((tick * 29) % 24) / 100))
      streaks.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 48,
        length: 96,
      })
    }

    const drawFrame = (tick: number) => {
      ctx.clearRect(0, 0, width, height)

      const ptr = pointerRef.current
      if (ptr.active) {
        smoothPtrX += (ptr.x - smoothPtrX) * 0.12
        smoothPtrY += (ptr.y - smoothPtrY) * 0.12
      }

      const cx = width * 0.5
      const cy = height * 0.5
      const normX = ptr.active ? (smoothPtrX - cx) / Math.max(cx, 1) : 0
      const normY = ptr.active ? (smoothPtrY - cy) / Math.max(cy, 1) : 0

      const rendered = particles.map((p) => {
        if (!reducedMotion) {
          p.x += p.vx
          p.y += p.vy
          if (p.x < -24) p.x = width + 24
          else if (p.x > width + 24) p.x = -24
          if (p.y < -24) p.y = height + 24
          else if (p.y > height + 24) p.y = -24
        }
        const rx = p.x + normX * 14 * p.depth
        const ry = p.y + normY * 10 * p.depth
        return { p, rx, ry }
      })

      // 1) Crisp star-to-star constellation filaments across full Hero width
      const pairMaxDist = width < 640 ? 120 : 172
      const pairMaxSq = pairMaxDist * pairMaxDist
      ctx.lineWidth = 1.15
      for (let i = 0; i < rendered.length; i++) {
        const a = rendered[i]
        for (let j = i + 1; j < rendered.length; j++) {
          const b = rendered[j]
          const dx = a.rx - b.rx
          const dy = a.ry - b.ry
          const distSq = dx * dx + dy * dy
          if (distSq < pairMaxSq) {
            const falloff = 1 - Math.sqrt(distSq) / pairMaxDist
            ctx.strokeStyle = `rgba(210, 184, 124, ${(falloff * 0.3).toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(a.rx, a.ry)
            ctx.lineTo(b.rx, b.ry)
            ctx.stroke()
          }
        }
      }

      // 2) Expanded pointer-reactive constellation web + crisp observatory reticle
      const cursorMaxDist = 265
      const cursorMaxSq = cursorMaxDist * cursorMaxDist
      if (ptr.active && !reducedMotion) {
        const halo = ctx.createRadialGradient(
          smoothPtrX,
          smoothPtrY,
          0,
          smoothPtrX,
          smoothPtrY,
          250,
        )
        halo.addColorStop(0, 'rgba(227, 206, 157, 0.16)')
        halo.addColorStop(0.5, 'rgba(200, 174, 116, 0.055)')
        halo.addColorStop(1, 'rgba(200, 174, 116, 0)')
        ctx.fillStyle = halo
        ctx.beginPath()
        ctx.arc(smoothPtrX, smoothPtrY, 250, 0, Math.PI * 2)
        ctx.fill()

        ctx.lineWidth = 1.45
        for (let i = 0; i < rendered.length; i++) {
          const item = rendered[i]
          const dx = item.rx - smoothPtrX
          const dy = item.ry - smoothPtrY
          const distSq = dx * dx + dy * dy
          if (distSq < cursorMaxSq) {
            const falloff = 1 - Math.sqrt(distSq) / cursorMaxDist
            ctx.strokeStyle = `rgba(240, 222, 176, ${(falloff * 0.72).toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(smoothPtrX, smoothPtrY)
            ctx.lineTo(item.rx, item.ry)
            ctx.stroke()
          }
        }

        // Precision astronomical reticle around cursor
        ctx.strokeStyle = 'rgba(235, 215, 168, 0.45)'
        ctx.lineWidth = 1.25
        ctx.beginPath()
        ctx.arc(smoothPtrX, smoothPtrY, 17, 0, Math.PI * 2)
        ctx.stroke()
      }

      // 3) Rare, stately shooting celestial streak
      if (!reducedMotion) {
        if (tick >= nextStreakTick) {
          spawnStreak(tick)
          nextStreakTick = tick + 340 + ((tick * 13) % 200)
        }
        streaks = streaks.filter((s) => s.life < s.maxLife)
        for (const s of streaks) {
          s.x += s.vx
          s.y += s.vy
          s.life += 1
          const progress = s.life / s.maxLife
          const fade = Math.sin(progress * Math.PI)
          const mag = Math.hypot(s.vx, s.vy) || 1
          const tailX = s.x - (s.vx / mag) * s.length
          const tailY = s.y - (s.vy / mag) * s.length
          const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y)
          grad.addColorStop(0, 'rgba(227, 206, 157, 0)')
          grad.addColorStop(1, `rgba(248, 236, 204, ${(fade * 0.82).toFixed(3)})`)
          ctx.strokeStyle = grad
          ctx.lineWidth = 1.85
          ctx.beginPath()
          ctx.moveTo(tailX, tailY)
          ctx.lineTo(s.x, s.y)
          ctx.stroke()
        }
      }

      // 4) Razor-sharp stars with bright cores & engraved 4-point glints on anchor stars
      for (let i = 0; i < rendered.length; i++) {
        const { p, rx, ry } = rendered[i]
        const twinkle = reducedMotion
          ? 1
          : 0.7 + 0.3 * Math.sin(tick * p.twinkleSpeed + p.phase)
        let boost = 0
        if (ptr.active && !reducedMotion) {
          const dx = rx - smoothPtrX
          const dy = ry - smoothPtrY
          const distSq = dx * dx + dy * dy
          if (distSq < cursorMaxSq) {
            boost = (1 - Math.sqrt(distSq) / cursorMaxDist) * 0.45
          }
        }
        const alpha = Math.min(0.98, p.baseAlpha * twinkle + boost)
        const rgb = TINT_RGB[p.tint]

        // Soft micro-aura on anchor stars
        if (p.anchor) {
          ctx.fillStyle = `rgba(${rgb}, ${(alpha * 0.16).toFixed(3)})`
          ctx.beginPath()
          ctx.arc(rx, ry, p.r * 2.8, 0, Math.PI * 2)
          ctx.fill()
        }

        // Sharp star dot
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(rx, ry, p.r, 0, Math.PI * 2)
        ctx.fill()

        // Crisp bright center pinpoint + engraved 4-point rays on anchor stars
        if (p.anchor) {
          ctx.fillStyle = `rgba(255, 248, 228, ${Math.min(1, alpha * 1.1).toFixed(3)})`
          ctx.beginPath()
          ctx.arc(rx, ry, p.r * 0.48, 0, Math.PI * 2)
          ctx.fill()

          const arm = p.r * 4.6
          ctx.strokeStyle = `rgba(${rgb}, ${(alpha * 0.92).toFixed(3)})`
          ctx.lineWidth = 1.25
          ctx.beginPath()
          ctx.moveTo(rx - arm, ry)
          ctx.lineTo(rx + arm, ry)
          ctx.moveTo(rx, ry - arm)
          ctx.lineTo(rx, ry + arm)
          ctx.stroke()
        }
      }
    }

    let frame = 0
    let lastDraw = 0
    let initialized = false

    const loop = (now: number) => {
      if (!isVisible || document.hidden || reducedMotion) {
        rafId = 0
        return
      }
      const interval = width < 768 ? 50 : 33
      if (now - lastDraw >= interval) {
        lastDraw = now
        frame += 1
        drawFrame(frame)
      }
      rafId = window.requestAnimationFrame(loop)
    }

    const startLoop = () => {
      if (initialized && !reducedMotion && isVisible && !document.hidden && !rafId) {
        rafId = window.requestAnimationFrame(loop)
      }
    }

    let startTimer = 0
    const initTimer = window.setTimeout(() => {
      resize()
      drawFrame(frame)
      initialized = true
      startTimer = window.setTimeout(startLoop, 320)
    }, 60)

    const ro = new ResizeObserver(() => {
      if (!initialized) return
      const nextW = host.clientWidth || 1280
      const nextH = host.clientHeight || 720
      if (nextW === width && nextH === height) return
      resize()
      drawFrame(frame)
    })
    ro.observe(host)

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
        if (isVisible) startLoop()
        else if (rafId) {
          window.cancelAnimationFrame(rafId)
          rafId = 0
        }
      },
      { threshold: 0.02 },
    )
    io.observe(host)

    const onVisChange = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      } else {
        startLoop()
      }
    }
    document.addEventListener('visibilitychange', onVisChange)

    return () => {
      window.clearTimeout(initTimer)
      window.clearTimeout(startTimer)
      if (rafId) window.cancelAnimationFrame(rafId)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisChange)
    }
  }, [pointerRef])

  // 72 sharp degree ticks around the outer azimuth ring
  const degreeTicks = Array.from({ length: 72 }, (_, i) => {
    const angle = (i * 5 * Math.PI) / 180
    const major = i % 6 === 0
    const cardinal = i % 18 === 0
    const rOuter = 446
    const rInner = cardinal ? 416 : major ? 424 : 436
    return {
      i,
      major,
      cardinal,
      x1: 500 + Math.cos(angle) * rInner,
      y1: 500 + Math.sin(angle) * rInner,
      x2: 500 + Math.cos(angle) * rOuter,
      y2: 500 + Math.sin(angle) * rOuter,
    }
  })

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Wide Crest-Synced Ambient Zenith Atmosphere */}
      <div
        className="hero-ambient-layer"
        style={{
          opacity: activeTheme === 'verdamt' ? 1 : 0,
          background:
            'radial-gradient(ellipse 78% 72% at 68% 44%, rgba(24, 50, 102, 0.56) 0%, rgba(13, 25, 52, 0.28) 46%, transparent 82%), radial-gradient(ellipse 48% 48% at 14% 78%, rgba(20, 38, 76, 0.24) 0%, transparent 74%)',
        }}
      />
      <div
        className="hero-ambient-layer"
        style={{
          opacity: activeTheme === 'antares' ? 1 : 0,
          background:
            'radial-gradient(ellipse 78% 72% at 68% 44%, rgba(102, 18, 26, 0.52) 0%, rgba(48, 10, 14, 0.24) 46%, transparent 82%), radial-gradient(ellipse 48% 48% at 14% 78%, rgba(74, 14, 20, 0.2) 0%, transparent 74%)',
        }}
      />
      <div
        className="hero-ambient-layer"
        style={{
          opacity: activeTheme === 'zerta' ? 1 : 0,
          background:
            'radial-gradient(ellipse 78% 72% at 68% 44%, rgba(30, 68, 76, 0.52) 0%, rgba(15, 34, 38, 0.24) 46%, transparent 82%), radial-gradient(ellipse 48% 48% at 14% 78%, rgba(24, 52, 58, 0.2) 0%, transparent 74%)',
        }}
      />

      {/* Warm Antique-Gold Upper Canopy Glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 56% 42% at 22% 14%, rgba(205, 178, 118, 0.095) 0%, transparent 74%), radial-gradient(ellipse 42% 36% at 88% 82%, rgba(205, 178, 118, 0.07) 0%, transparent 72%)',
        }}
      />

      {/* 2. Expanded Crisp Architectural Blueprint Grid */}
      <div className="hero-blueprint-grid" />

      {/* 3. Full-Span Precision Observatory Astrolabe SVG */}
      <div className="hero-astrolabe-wrap">
        <svg
          viewBox="0 0 1000 1000"
          className="h-full w-full select-none"
          fill="none"
          shapeRendering="geometricPrecision"
        >
          {/* Full-Span Meridian Axes & Diagonal Coordinate Sightlines */}
          <line x1="0" y1="500" x2="1000" y2="500" stroke="#C8AE74" strokeOpacity="0.28" strokeWidth="1.4" />
          <line x1="500" y1="0" x2="500" y2="1000" stroke="#C8AE74" strokeOpacity="0.28" strokeWidth="1.4" />
          <line x1="70" y1="70" x2="930" y2="930" stroke="#C8AE74" strokeOpacity="0.16" strokeWidth="1.2" strokeDasharray="4 10" />
          <line x1="930" y1="70" x2="70" y2="930" stroke="#C8AE74" strokeOpacity="0.16" strokeWidth="1.2" strokeDasharray="4 10" />

          {/* Outer Precision Azimuth Degree Ring (Clockwise) */}
          <g className="astrolabe-cw">
            <circle cx="500" cy="500" r="466" stroke="#C8AE74" strokeOpacity="0.26" strokeWidth="1.2" strokeDasharray="2 9" />
            <circle cx="500" cy="500" r="446" stroke="#E3CE9D" strokeOpacity="0.56" strokeWidth="1.9" />
            <circle cx="500" cy="500" r="424" stroke="#C8AE74" strokeOpacity="0.34" strokeWidth="1.35" strokeDasharray="3 7" />
            {degreeTicks.map((t) => (
              <line
                key={t.i}
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke={t.cardinal ? '#F2E3BE' : '#C8AE74'}
                strokeOpacity={t.cardinal ? '0.92' : t.major ? '0.72' : '0.36'}
                strokeWidth={t.cardinal ? '2.2' : t.major ? '1.75' : '1.15'}
              />
            ))}
            {/* 4 Engraved Cardinal Diamond Markers */}
            <polygon points="500,30 507,42 500,54 493,42" fill="#F2E3BE" fillOpacity="0.92" />
            <polygon points="970,500 958,507 946,500 958,493" fill="#F2E3BE" fillOpacity="0.92" />
            <polygon points="500,970 507,958 500,946 493,958" fill="#F2E3BE" fillOpacity="0.92" />
            <polygon points="30,500 42,507 54,500 42,493" fill="#F2E3BE" fillOpacity="0.92" />

            {/* Crisp Engraved Azimuth Coordinate Numerals */}
            <g fill="#E3CE9D" fillOpacity="0.72" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="600" letterSpacing="2" textAnchor="middle">
              <text x="500" y="22">000°</text>
              <text x="500" y="988">180°</text>
              <text x="982" y="504">090°</text>
              <text x="18" y="504">270°</text>
            </g>
          </g>

          {/* Counter-Rotating Ecliptic & Celestial Orbits */}
          <g className="astrolabe-ccw">
            <circle cx="500" cy="500" r="342" stroke="#E3CE9D" strokeOpacity="0.5" strokeWidth="1.75" />
            <circle cx="500" cy="500" r="332" stroke="#C8AE74" strokeOpacity="0.24" strokeWidth="1.05" />
            <ellipse
              cx="500"
              cy="500"
              rx="342"
              ry="154"
              transform="rotate(-24 500 500)"
              stroke="#E3CE9D"
              strokeOpacity="0.5"
              strokeWidth="1.6"
              strokeDasharray="7 6"
            />
            <ellipse
              cx="500"
              cy="500"
              rx="342"
              ry="154"
              transform="rotate(38 500 500)"
              stroke="#C8AE74"
              strokeOpacity="0.38"
              strokeWidth="1.45"
            />
            <ellipse
              cx="500"
              cy="500"
              rx="412"
              ry="118"
              transform="rotate(-11 500 500)"
              stroke="#C8AE74"
              strokeOpacity="0.28"
              strokeWidth="1.25"
              strokeDasharray="4 8"
            />
            {/* Engraved Orbital Nodes */}
            <circle cx="842" cy="500" r="5" fill="#F2E3BE" fillOpacity="0.92" />
            <circle cx="842" cy="500" r="10.5" stroke="#E3CE9D" strokeOpacity="0.52" strokeWidth="1.25" />
            <circle cx="158" cy="500" r="4" fill="#E3CE9D" fillOpacity="0.8" />
            <circle cx="500" cy="158" r="4" fill="#E3CE9D" fillOpacity="0.8" />
            <circle cx="500" cy="842" r="3.6" fill="#C8AE74" fillOpacity="0.72" />
          </g>

          {/* Inner Celestial Reference Ring */}
          <circle cx="500" cy="500" r="228" stroke="#C8AE74" strokeOpacity="0.34" strokeWidth="1.45" />

          {/* Upper-Left & Lower-Left Engraved Constellations */}
          <g stroke="#E3CE9D" strokeOpacity="0.6" strokeWidth="1.45" strokeDasharray="4 4">
            <polyline points="118,225 186,192 248,222 302,178 346,214" />
            <circle cx="118" cy="225" r="3.4" fill="#F2E3BE" fillOpacity="0.9" />
            <circle cx="186" cy="192" r="4" fill="#F2E3BE" fillOpacity="0.95" />
            <circle cx="248" cy="222" r="3" fill="#E3CE9D" fillOpacity="0.82" />
            <circle cx="302" cy="178" r="4.6" fill="#F2E3BE" fillOpacity="0.98" />
            <circle cx="346" cy="214" r="3" fill="#E3CE9D" fillOpacity="0.82" />

            {/* Lower-left mirror constellation arc */}
            <polyline points="168,786 230,814 296,790 356,828" />
            <circle cx="168" cy="786" r="3.2" fill="#E3CE9D" fillOpacity="0.82" />
            <circle cx="230" cy="814" r="3.8" fill="#F2E3BE" fillOpacity="0.9" />
            <circle cx="296" cy="790" r="3" fill="#E3CE9D" fillOpacity="0.8" />
            <circle cx="356" cy="828" r="3.6" fill="#F2E3BE" fillOpacity="0.9" />
          </g>
        </svg>
      </div>

      {/* 3b. Balancing Left-Margin Engraved Horizon Arc SVG (expands astrolabe edge-to-edge!) */}
      <div className="hero-left-arc">
        <svg viewBox="0 0 420 720" className="h-full w-full select-none" fill="none" shapeRendering="geometricPrecision">
          <circle cx="-120" cy="360" r="460" stroke="#E3CE9D" strokeOpacity="0.38" strokeWidth="1.65" />
          <circle cx="-120" cy="360" r="444" stroke="#C8AE74" strokeOpacity="0.24" strokeWidth="1.2" strokeDasharray="4 7" />
          <circle cx="-120" cy="360" r="320" stroke="#C8AE74" strokeOpacity="0.24" strokeWidth="1.35" />
          <line x1="0" y1="360" x2="360" y2="360" stroke="#C8AE74" strokeOpacity="0.22" strokeWidth="1.25" strokeDasharray="5 8" />
          <circle cx="340" cy="360" r="4.2" fill="#F2E3BE" fillOpacity="0.82" />
        </svg>
      </div>

      {/* 4. Interactive Gold-Dust & Constellation Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
      />

      {/* 5. Surgical Readability Cushion behind headline only (leaves surrounding astrolabe & stars sharp) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 40% 52% at 22% 45%, rgba(7, 8, 11, 0.36) 0%, rgba(7, 8, 11, 0.08) 56%, transparent 80%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-20"
        style={{
          background: 'linear-gradient(to top, rgba(7, 8, 11, 0.78), transparent)',
        }}
      />
    </div>
  )
}
