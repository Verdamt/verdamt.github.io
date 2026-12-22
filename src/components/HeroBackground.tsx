import { type RefObject, useEffect, useRef } from 'react'

export type HeroAmbientTheme = 'verdamt' | 'snipe' | 'zerta'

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
}

const TINT_RGB: Record<StarParticle['tint'], string> = {
  gold: '200, 174, 116',
  champagne: '227, 206, 157',
  ivory: '226, 232, 244',
}

// Deterministic pseudo-random generator so initial starfield looks curated every load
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
    let rafId = 0
    let isVisible = true
    let smoothPtrX = width * 0.65
    let smoothPtrY = height * 0.45

    const initParticles = () => {
      const rand = mulberry32(20261223)
      const count = width < 640 ? 36 : width < 1024 ? 56 : 80
      particles = Array.from({ length: count }, (_, idx) => {
        const tintRoll = rand()
        const tint: StarParticle['tint'] =
          tintRoll < 0.52 ? 'gold' : tintRoll < 0.82 ? 'champagne' : 'ivory'
        return {
          x: rand() * width,
          y: rand() * height,
          vx: (rand() - 0.5) * 0.18,
          vy: (rand() - 0.5) * 0.15,
          r: idx % 7 === 0 ? 1.85 + rand() * 0.65 : 0.9 + rand() * 0.95,
          baseAlpha: 0.28 + rand() * 0.44,
          phase: rand() * Math.PI * 2,
          twinkleSpeed: 0.01 + rand() * 0.016,
          tint,
          depth: 0.35 + rand() * 0.65,
        }
      })
    }

    const resize = () => {
      width = host.clientWidth || 1280
      height = host.clientHeight || 720
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      initParticles()
    }

    const drawFrame = (tick: number) => {
      ctx.clearRect(0, 0, width, height)

      const ptr = pointerRef.current
      if (ptr.active) {
        smoothPtrX += (ptr.x - smoothPtrX) * 0.09
        smoothPtrY += (ptr.y - smoothPtrY) * 0.09
      }

      // Compute rendered positions with gentle cursor parallax
      const cx = width * 0.5
      const cy = height * 0.5
      const normX = ptr.active ? (smoothPtrX - cx) / Math.max(cx, 1) : 0
      const normY = ptr.active ? (smoothPtrY - cy) / Math.max(cy, 1) : 0

      const rendered = particles.map((p) => {
        if (!reducedMotion) {
          p.x += p.vx
          p.y += p.vy
          if (p.x < -20) p.x = width + 20
          else if (p.x > width + 20) p.x = -20
          if (p.y < -20) p.y = height + 20
          else if (p.y > height + 20) p.y = -20
        }
        const rx = p.x + normX * 10 * p.depth
        const ry = p.y + normY * 8 * p.depth
        return { p, rx, ry }
      })

      // 1) Faint star-to-star constellation filaments
      const pairMaxDist = width < 640 ? 105 : 138
      const pairMaxSq = pairMaxDist * pairMaxDist
      ctx.lineWidth = 0.7
      for (let i = 0; i < rendered.length; i++) {
        const a = rendered[i]
        for (let j = i + 1; j < rendered.length; j++) {
          const b = rendered[j]
          const dx = a.rx - b.rx
          const dy = a.ry - b.ry
          const distSq = dx * dx + dy * dy
          if (distSq < pairMaxSq) {
            const falloff = 1 - Math.sqrt(distSq) / pairMaxDist
            ctx.strokeStyle = `rgba(200, 174, 116, ${(falloff * 0.16).toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(a.rx, a.ry)
            ctx.lineTo(b.rx, b.ry)
            ctx.stroke()
          }
        }
      }

      // 2) Pointer-reactive constellation web & subtle warm cursor halo
      const cursorMaxDist = 205
      const cursorMaxSq = cursorMaxDist * cursorMaxDist
      if (ptr.active && !reducedMotion) {
        const halo = ctx.createRadialGradient(
          smoothPtrX,
          smoothPtrY,
          0,
          smoothPtrX,
          smoothPtrY,
          195,
        )
        halo.addColorStop(0, 'rgba(200, 174, 116, 0.1)')
        halo.addColorStop(1, 'rgba(200, 174, 116, 0)')
        ctx.fillStyle = halo
        ctx.beginPath()
        ctx.arc(smoothPtrX, smoothPtrY, 195, 0, Math.PI * 2)
        ctx.fill()

        ctx.lineWidth = 0.85
        for (let i = 0; i < rendered.length; i++) {
          const item = rendered[i]
          const dx = item.rx - smoothPtrX
          const dy = item.ry - smoothPtrY
          const distSq = dx * dx + dy * dy
          if (distSq < cursorMaxSq) {
            const falloff = 1 - Math.sqrt(distSq) / cursorMaxDist
            ctx.strokeStyle = `rgba(227, 206, 157, ${(falloff * 0.38).toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(smoothPtrX, smoothPtrY)
            ctx.lineTo(item.rx, item.ry)
            ctx.stroke()
          }
        }
      }

      // 3) Draw individual stars & occasional 4-point engraved sparkles
      for (let i = 0; i < rendered.length; i++) {
        const { p, rx, ry } = rendered[i]
        const twinkle = reducedMotion
          ? 1
          : 0.72 + 0.28 * Math.sin(tick * p.twinkleSpeed + p.phase)
        let boost = 0
        if (ptr.active && !reducedMotion) {
          const dx = rx - smoothPtrX
          const dy = ry - smoothPtrY
          const distSq = dx * dx + dy * dy
          if (distSq < cursorMaxSq) {
            boost = (1 - Math.sqrt(distSq) / cursorMaxDist) * 0.42
          }
        }
        const alpha = Math.min(0.95, p.baseAlpha * twinkle + boost)
        const rgb = TINT_RGB[p.tint]

        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(rx, ry, p.r, 0, Math.PI * 2)
        ctx.fill()

        // Delicate engraved 4-point glint on larger anchor stars
        if (p.r > 1.8) {
          const arm = p.r * 3.8
          ctx.strokeStyle = `rgba(${rgb}, ${(alpha * 0.72).toFixed(3)})`
          ctx.lineWidth = 0.75
          ctx.beginPath()
          ctx.moveTo(rx - arm, ry)
          ctx.lineTo(rx + arm, ry)
          ctx.moveTo(rx, ry - arm)
          ctx.lineTo(rx, ry + arm)
          ctx.stroke()
        }
      }
    }

    resize()
    let frame = 0
    drawFrame(frame)

    const loop = () => {
      if (!isVisible || document.hidden || reducedMotion) {
        rafId = 0
        return
      }
      frame += 1
      drawFrame(frame)
      rafId = window.requestAnimationFrame(loop)
    }

    const startLoop = () => {
      if (!reducedMotion && isVisible && !document.hidden && !rafId) {
        rafId = window.requestAnimationFrame(loop)
      }
    }

    startLoop()

    const ro = new ResizeObserver(() => {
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
      if (rafId) window.cancelAnimationFrame(rafId)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisChange)
    }
  }, [pointerRef])

  // Generate 72 crisp degree tick marks around the outer astrolabe azimuth ring
  const degreeTicks = Array.from({ length: 72 }, (_, i) => {
    const angle = (i * 5 * Math.PI) / 180
    const major = i % 6 === 0
    const rOuter = 432
    const rInner = major ? 414 : 424
    return {
      i,
      major,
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
      {/* 1. Crest-Synced Ambient Zenith Glow (smooth crossfade on plate switch) */}
      <div
        className="hero-ambient-layer"
        style={{
          opacity: activeTheme === 'verdamt' ? 1 : 0,
          background:
            'radial-gradient(ellipse 58% 58% at 72% 44%, rgba(22, 42, 86, 0.5) 0%, rgba(12, 21, 42, 0.22) 48%, transparent 78%)',
        }}
      />
      <div
        className="hero-ambient-layer"
        style={{
          opacity: activeTheme === 'snipe' ? 1 : 0,
          background:
            'radial-gradient(ellipse 58% 58% at 72% 44%, rgba(86, 16, 22, 0.44) 0%, rgba(38, 8, 12, 0.2) 48%, transparent 78%)',
        }}
      />
      <div
        className="hero-ambient-layer"
        style={{
          opacity: activeTheme === 'zerta' ? 1 : 0,
          background:
            'radial-gradient(ellipse 58% 58% at 72% 44%, rgba(26, 56, 62, 0.44) 0%, rgba(14, 28, 32, 0.18) 48%, transparent 78%)',
        }}
      />

      {/* Warm antique-gold zenith whisper behind top-left eyebrow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 46% 38% at 18% 16%, rgba(200, 174, 116, 0.065) 0%, transparent 72%)',
        }}
      />

      {/* 2. Subtle Architectural Coordinate Blueprint Grid */}
      <div className="hero-blueprint-grid" />

      {/* 3. Precision Celestial Observatory Astrolabe SVG */}
      <div className="hero-astrolabe-wrap">
        <svg
          viewBox="0 0 1000 1000"
          className="h-full w-full select-none"
          fill="none"
        >
          {/* Static Equatorial Crosshairs & Horizon Meridian */}
          <line x1="20" y1="500" x2="980" y2="500" stroke="#C8AE74" strokeOpacity="0.16" strokeWidth="0.9" />
          <line x1="500" y1="20" x2="500" y2="980" stroke="#C8AE74" strokeOpacity="0.16" strokeWidth="0.9" />
          <line x1="120" y1="120" x2="880" y2="880" stroke="#C8AE74" strokeOpacity="0.09" strokeWidth="0.8" strokeDasharray="3 9" />
          <line x1="880" y1="120" x2="120" y2="880" stroke="#C8AE74" strokeOpacity="0.09" strokeWidth="0.8" strokeDasharray="3 9" />

          {/* Outer Azimuth Degree Ring (Ultra-slow clockwise orbit) */}
          <g className="astrolabe-cw">
            <circle cx="500" cy="500" r="432" stroke="#C8AE74" strokeOpacity="0.3" strokeWidth="1" />
            <circle cx="500" cy="500" r="414" stroke="#C8AE74" strokeOpacity="0.18" strokeWidth="0.8" strokeDasharray="2 7" />
            {degreeTicks.map((t) => (
              <line
                key={t.i}
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke="#C8AE74"
                strokeOpacity={t.major ? '0.46' : '0.2'}
                strokeWidth={t.major ? '1.15' : '0.75'}
              />
            ))}
            {/* 4 Cardinal Gold Diamond Markers */}
            <polygon points="500,52 505,60 500,68 495,60" fill="#E3CE9D" fillOpacity="0.72" />
            <polygon points="948,500 940,505 932,500 940,495" fill="#E3CE9D" fillOpacity="0.72" />
            <polygon points="500,948 505,940 500,932 495,940" fill="#E3CE9D" fillOpacity="0.72" />
            <polygon points="52,500 60,505 68,500 60,495" fill="#E3CE9D" fillOpacity="0.72" />
          </g>

          {/* Counter-Rotating Ecliptic & Celestial Arcs */}
          <g className="astrolabe-ccw">
            <circle cx="500" cy="500" r="326" stroke="#C8AE74" strokeOpacity="0.26" strokeWidth="0.95" />
            <ellipse
              cx="500"
              cy="500"
              rx="326"
              ry="148"
              transform="rotate(-24 500 500)"
              stroke="#E3CE9D"
              strokeOpacity="0.26"
              strokeWidth="0.9"
              strokeDasharray="5 6"
            />
            <ellipse
              cx="500"
              cy="500"
              rx="326"
              ry="148"
              transform="rotate(38 500 500)"
              stroke="#C8AE74"
              strokeOpacity="0.18"
              strokeWidth="0.85"
            />
            {/* Engraved Orbital Nodes */}
            <circle cx="826" cy="500" r="3.6" fill="#E3CE9D" fillOpacity="0.72" />
            <circle cx="174" cy="500" r="2.8" fill="#C8AE74" fillOpacity="0.56" />
            <circle cx="500" cy="174" r="2.8" fill="#C8AE74" fillOpacity="0.56" />
          </g>

          {/* Inner Celestial Reference Ring & Engraved Constellation Accent */}
          <circle cx="500" cy="500" r="218" stroke="#C8AE74" strokeOpacity="0.18" strokeWidth="0.85" />
          <g stroke="#E3CE9D" strokeOpacity="0.34" strokeWidth="0.85" strokeDasharray="2 4">
            {/* Subtle Antares / Scorpius-inspired upper-left star arc */}
            <polyline points="145,250 208,220 264,246 312,208 352,240" />
            <circle cx="145" cy="250" r="2.4" fill="#E3CE9D" fillOpacity="0.62" />
            <circle cx="208" cy="220" r="3" fill="#E3CE9D" fillOpacity="0.72" />
            <circle cx="264" cy="246" r="2.2" fill="#C8AE74" fillOpacity="0.56" />
            <circle cx="312" cy="208" r="3.4" fill="#E3CE9D" fillOpacity="0.8" />
            <circle cx="352" cy="240" r="2.2" fill="#C8AE74" fillOpacity="0.56" />
          </g>
        </svg>
      </div>

      {/* 4. Interactive Gold-Dust & Constellation Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
      />

      {/* 5. Soft Editorial Readability Cushion (keeps left serif headline WCAG AAA crisp) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 46% 60% at 22% 45%, rgba(7, 8, 11, 0.42) 0%, rgba(7, 8, 11, 0.12) 55%, transparent 82%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-24"
        style={{
          background: 'linear-gradient(to top, rgba(7, 8, 11, 0.85), transparent)',
        }}
      />
    </div>
  )
}
