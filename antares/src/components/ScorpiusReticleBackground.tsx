import { useEffect, useRef } from 'react'

/**
 * Astronomical Scorpius (J2000 IAU) Constellation & Astrolabe Radar Hero Canvas
 *
 * Pre-renders static sky washes, blueprint grid, ambient starfield, equatorial
 * graticule, J2000 Scorpius constellation, Messier markers (M4, M6, M7), and
 * star halos onto an offscreen cache canvas on resize so every animation frame
 * only blits the cached sky + lightweight rotating radar sweep and spine pulse.
 *
 * Palette: 70% Deep Oxblood Maroon (#0f0304 / #190506) ·
 *          15% Antique Gold (#c8ae74 / #e6d19e) ·
 *          15% Muted Sage (#7ea88c / #9bc0a7).
 */

type StarTone = 'antares' | 'sage' | 'gold' | 'ivory'

interface SkyStar {
  id: string
  ra: number
  dec: number
  mag: number
  tone: StarTone
  label?: string
  dx?: number
  dy?: number
  align?: CanvasTextAlign
  spikes?: boolean
}

interface DeepSkyObj {
  name: string
  ra: number
  dec: number
  radius: number
  dx: number
  dy: number
}

const RA0 = 16.85
const DEC0 = -31.5
const COS_DEC0 = Math.cos((DEC0 * Math.PI) / 180)
const FIELD_DEG = 24.5

const SCORPIUS_STARS: SkyStar[] = [
  { id: 'nu', ra: 16.200, dec: -19.46, mag: 4.00, tone: 'ivory', label: 'ν', dx: -8, dy: -4, align: 'right' },
  { id: 'beta', ra: 16.090, dec: -19.81, mag: 2.62, tone: 'sage', label: 'β GRAFFIAS', dx: 11, dy: 1, align: 'left', spikes: true },
  { id: 'delta', ra: 16.005, dec: -22.62, mag: 2.32, tone: 'sage', label: 'δ DSCHUBBA', dx: -11, dy: 2, align: 'right', spikes: true },
  { id: 'pi', ra: 15.981, dec: -26.11, mag: 2.89, tone: 'ivory', label: 'π', dx: 8, dy: 4, align: 'left' },
  { id: 'rho', ra: 15.948, dec: -29.21, mag: 3.88, tone: 'ivory', label: 'ρ', dx: 7, dy: 10, align: 'left' },
  { id: 'sigma', ra: 16.353, dec: -25.59, mag: 2.89, tone: 'gold', label: 'σ', dx: -7, dy: -6, align: 'right' },
  { id: 'alpha', ra: 16.490, dec: -26.43, mag: 0.96, tone: 'antares', label: 'α ANTARES', dx: 14, dy: -10, align: 'left', spikes: true },
  { id: 'tau', ra: 16.598, dec: -28.22, mag: 2.82, tone: 'ivory', label: 'τ', dx: 8, dy: 4, align: 'left' },
  { id: 'epsilon', ra: 16.836, dec: -34.29, mag: 2.29, tone: 'gold', label: 'ε', dx: 9, dy: 4, align: 'left', spikes: true },
  { id: 'mu', ra: 16.865, dec: -38.05, mag: 3.04, tone: 'ivory', label: 'μ', dx: 8, dy: 4, align: 'left' },
  { id: 'zeta', ra: 16.910, dec: -42.36, mag: 3.62, tone: 'gold', label: 'ζ', dx: 7, dy: 10, align: 'left' },
  { id: 'eta', ra: 17.202, dec: -43.24, mag: 3.33, tone: 'ivory', label: 'η', dx: 0, dy: 14, align: 'center' },
  { id: 'theta', ra: 17.622, dec: -42.99, mag: 1.87, tone: 'gold', label: 'θ SARGAS', dx: 0, dy: 14, align: 'center', spikes: true },
  { id: 'iota', ra: 17.793, dec: -40.13, mag: 3.03, tone: 'ivory', label: 'ι', dx: -9, dy: 5, align: 'right' },
  { id: 'kappa', ra: 17.708, dec: -39.03, mag: 2.41, tone: 'sage', label: 'κ', dx: -9, dy: -4, align: 'right', spikes: true },
  { id: 'lambda', ra: 17.560, dec: -37.10, mag: 1.62, tone: 'sage', label: 'λ SHAULA', dx: -9, dy: -11, align: 'right', spikes: true },
  { id: 'upsilon', ra: 17.513, dec: -37.30, mag: 2.70, tone: 'ivory', label: 'υ LESATH', dx: 10, dy: -3, align: 'left' },
]

const DEEP_SKY_OBJECTS: DeepSkyObj[] = [
  { name: 'M4', ra: 16.393, dec: -26.53, radius: 5.5, dx: -11, dy: 13 },
  { name: 'M6', ra: 17.669, dec: -32.22, radius: 5, dx: -8, dy: -8 },
  { name: 'M7', ra: 17.898, dec: -34.79, radius: 6.5, dx: 12, dy: 10 },
]

const STAR_INDEX: Record<string, number> = Object.fromEntries(
  SCORPIUS_STARS.map((s, idx) => [s.id, idx])
)

const PRIMARY_EDGES: Array<[string, string]> = [
  ['nu', 'beta'],
  ['beta', 'delta'],
  ['delta', 'sigma'],
  ['sigma', 'alpha'],
  ['alpha', 'tau'],
  ['tau', 'epsilon'],
  ['epsilon', 'mu'],
  ['mu', 'zeta'],
  ['zeta', 'eta'],
  ['eta', 'theta'],
  ['theta', 'iota'],
  ['iota', 'kappa'],
  ['kappa', 'lambda'],
  ['lambda', 'upsilon'],
]

const SECONDARY_EDGES: Array<[string, string]> = [
  ['delta', 'pi'],
  ['pi', 'rho'],
  ['beta', 'sigma'],
  ['pi', 'sigma'],
]

function projectRaDec(
  ra: number,
  dec: number,
  cx: number,
  cy: number,
  span: number,
  rotRad: number
): { x: number; y: number } {
  const degX = -(ra - RA0) * 15 * COS_DEC0
  const degY = -(dec - DEC0)
  const scale = span / FIELD_DEG
  const lx = degX * scale
  const ly = degY * scale
  const c = Math.cos(rotRad)
  const s = Math.sin(rotRad)
  return {
    x: cx + lx * c - ly * s,
    y: cy + lx * s + ly * c,
  }
}

function hash01(seed: number): number {
  const v = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return v - Math.floor(v)
}

export function ScorpiusReticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const staticCanvas = document.createElement('canvas')
    const sCtx = staticCanvas.getContext('2d')

    let width = 0
    let height = 0
    let dpr = 1
    let isDesktop = false
    let rx = 0
    let ry = 0
    let R = 0
    let projected: Array<SkyStar & { x: number; y: number }> = []
    let cachedSweepGrad: CanvasGradient | null = null
    let raf = 0
    let isVisible = true
    let lastDraw = 0

    const renderStaticLayer = () => {
      if (!sCtx) return
      sCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
      sCtx.clearRect(0, 0, width, height)

      const maxDim = Math.max(width, height)
      const scCx = isDesktop ? width * 0.435 : width * 0.51
      const scCy = isDesktop ? height * 0.415 : Math.min(height * 0.25, 310)
      const scSpan = isDesktop
        ? Math.min(width * 0.305, height * 0.56)
        : Math.min(width * 0.8, 310)
      const scRot = isDesktop ? (-8 * Math.PI) / 180 : (-5 * Math.PI) / 180

      // 1. Deep Oxblood-Maroon & Crimson-Gold atmospheric nebula washes (baked once)
      const coreNebula = sCtx.createRadialGradient(rx, ry, 18, rx, ry, maxDim * 0.6)
      coreNebula.addColorStop(0, 'rgba(104, 22, 28, 0.46)')
      coreNebula.addColorStop(0.24, 'rgba(64, 13, 18, 0.36)')
      coreNebula.addColorStop(0.54, 'rgba(30, 7, 10, 0.22)')
      coreNebula.addColorStop(1, 'rgba(15, 3, 4, 0)')
      sCtx.fillStyle = coreNebula
      sCtx.fillRect(0, 0, width, height)

      const goldAura = sCtx.createRadialGradient(rx, ry, 36, rx, ry, maxDim * 0.28)
      goldAura.addColorStop(0, 'rgba(200, 174, 116, 0.13)')
      goldAura.addColorStop(0.5, 'rgba(200, 174, 116, 0.04)')
      goldAura.addColorStop(1, 'rgba(200, 174, 116, 0)')
      sCtx.fillStyle = goldAura
      sCtx.fillRect(0, 0, width, height)

      const sageGrad = sCtx.createRadialGradient(
        width * 0.12,
        height * 0.22,
        10,
        width * 0.12,
        height * 0.22,
        width * 0.45
      )
      sageGrad.addColorStop(0, 'rgba(126, 168, 140, 0.12)')
      sageGrad.addColorStop(0.55, 'rgba(126, 168, 140, 0.03)')
      sageGrad.addColorStop(1, 'rgba(126, 168, 140, 0)')
      sCtx.fillStyle = sageGrad
      sCtx.fillRect(0, 0, width, height)

      const antP = projectRaDec(16.49, -26.43, scCx, scCy, scSpan, scRot)
      const antCloud = sCtx.createRadialGradient(antP.x, antP.y, 4, antP.x, antP.y, scSpan * 0.28)
      antCloud.addColorStop(0, 'rgba(182, 72, 62, 0.18)')
      antCloud.addColorStop(0.42, 'rgba(200, 174, 116, 0.06)')
      antCloud.addColorStop(1, 'rgba(15, 3, 4, 0)')
      sCtx.fillStyle = antCloud
      sCtx.fillRect(0, 0, width, height)

      const mwA = projectRaDec(16.65, -45.5, scCx, scCy, scSpan, scRot)
      const mwB = projectRaDec(18.05, -26.0, scCx, scCy, scSpan, scRot)
      sCtx.save()
      sCtx.strokeStyle = 'rgba(200, 174, 116, 0.032)'
      sCtx.lineWidth = scSpan * 0.34
      sCtx.lineCap = 'round'
      sCtx.beginPath()
      sCtx.moveTo(mwA.x, mwA.y)
      sCtx.lineTo(mwB.x, mwB.y)
      sCtx.stroke()
      sCtx.strokeStyle = 'rgba(155, 192, 167, 0.022)'
      sCtx.lineWidth = scSpan * 0.16
      sCtx.beginPath()
      sCtx.moveTo(mwA.x, mwA.y)
      sCtx.lineTo(mwB.x, mwB.y)
      sCtx.stroke()
      sCtx.restore()

      // 2. Architectural observatory hairline grid + micro intersection pluses
      const step = width >= 768 ? 88 : 60
      sCtx.strokeStyle = 'rgba(200, 174, 116, 0.045)'
      sCtx.lineWidth = 1
      sCtx.beginPath()
      for (let x = 0; x <= width; x += step) {
        sCtx.moveTo(x + 0.5, 0)
        sCtx.lineTo(x + 0.5, height)
      }
      for (let y = 0; y <= height; y += step) {
        sCtx.moveTo(0, y + 0.5)
        sCtx.lineTo(width, y + 0.5)
      }
      sCtx.stroke()

      sCtx.strokeStyle = 'rgba(200, 174, 116, 0.13)'
      sCtx.beginPath()
      for (let x = step; x < width; x += step * 2) {
        for (let y = step; y < height; y += step * 2) {
          sCtx.moveTo(x - 3, y + 0.5)
          sCtx.lineTo(x + 4, y + 0.5)
          sCtx.moveTo(x + 0.5, y - 3)
          sCtx.lineTo(x + 0.5, y + 4)
        }
      }
      sCtx.stroke()

      // 3. Ambient starfield + Milky Way micro-cluster dust (baked once)
      const count = isDesktop
        ? Math.min(165, Math.max(85, Math.floor((width * height) / 8200)))
        : 76
      for (let i = 0; i < count; i++) {
        const sx = hash01(i + 1) * width
        const sy = hash01(i * 3.17 + 41) * height
        const magRoll = hash01(i * 7.91 + 19)
        const isSage = i % 5 === 0
        const r = magRoll > 0.94 ? 2.0 : magRoll > 0.78 ? 1.35 : 0.85
        const a = (magRoll > 0.92 ? 0.54 : isSage ? 0.32 : 0.16 + magRoll * 0.22) * 0.9
        sCtx.fillStyle = isSage ? `rgba(155, 192, 167, ${a})` : `rgba(230, 209, 158, ${a})`
        sCtx.beginPath()
        sCtx.arc(sx, sy, r, 0, Math.PI * 2)
        sCtx.fill()
        if (magRoll > 0.955) {
          sCtx.strokeStyle = `rgba(200, 174, 116, ${a * 0.48})`
          sCtx.lineWidth = 0.7
          sCtx.beginPath()
          sCtx.moveTo(sx - 5.5, sy)
          sCtx.lineTo(sx + 5.5, sy)
          sCtx.moveTo(sx, sy - 5.5)
          sCtx.lineTo(sx, sy + 5.5)
          sCtx.stroke()
        }
      }

      const mwCount = isDesktop ? 64 : 34
      for (let i = 0; i < mwCount; i++) {
        const u = hash01(i * 5.3 + 901)
        const spread = (hash01(i * 9.7 + 313) - 0.5) * (hash01(i * 2.3 + 57) * 1.0 + 0.3)
        const ra = 16.55 + u * 1.65 + spread * 0.32
        const dec = -45.5 + u * 23.0 + spread * 4.2
        const mp = projectRaDec(ra, dec, scCx, scCy, scSpan, scRot)
        if (mp.x < -10 || mp.x > width + 10 || mp.y < -10 || mp.y > height + 10) continue
        const r = 0.55 + hash01(i * 4.1 + 77) * 0.85
        const a = 0.12 + hash01(i * 8.3 + 12) * 0.26
        sCtx.fillStyle = i % 4 === 0 ? `rgba(155, 192, 167, ${a})` : `rgba(244, 232, 202, ${a})`
        sCtx.beginPath()
        sCtx.arc(mp.x, mp.y, r, 0, Math.PI * 2)
        sCtx.fill()
      }

      // 4. Static Astrolabe crosshair arms, concentric rings & compass labels
      sCtx.save()
      sCtx.translate(rx, ry)
      sCtx.strokeStyle = 'rgba(200, 174, 116, 0.15)'
      sCtx.lineWidth = 1
      sCtx.beginPath()
      sCtx.moveTo(-R * 1.55, 0)
      sCtx.lineTo(-R * 0.85, 0)
      sCtx.moveTo(R * 0.85, 0)
      sCtx.lineTo(R * 1.55, 0)
      sCtx.moveTo(0, -R * 1.44)
      sCtx.lineTo(0, -R * 0.85)
      sCtx.moveTo(0, R * 0.85)
      sCtx.lineTo(0, R * 1.44)
      sCtx.stroke()

      for (const [mult, alpha, lw] of [
        [1.36, 0.065, 0.9],
        [1.18, 0.13, 1.0],
        [0.98, 0.22, 1.1],
        [0.72, 0.11, 0.9],
      ] as const) {
        sCtx.strokeStyle = `rgba(200, 174, 116, ${alpha})`
        sCtx.lineWidth = lw
        sCtx.beginPath()
        sCtx.arc(0, 0, R * mult, 0, Math.PI * 2)
        sCtx.stroke()
      }

      // Outer 72-tick compass graduation ring (baked statically for zero per-frame loop cost)
      for (let i = 0; i < 72; i++) {
        const ang = (i * Math.PI * 2) / 72
        const major = i % 6 === 0
        const inner = R * (major ? 1.01 : 1.06)
        const outer = R * (major ? 1.15 : 1.11)
        sCtx.strokeStyle = major
          ? 'rgba(230, 209, 158, 0.34)'
          : 'rgba(200, 174, 116, 0.13)'
        sCtx.lineWidth = major ? 1.3 : 0.8
        sCtx.beginPath()
        sCtx.moveTo(Math.cos(ang) * inner, Math.sin(ang) * inner)
        sCtx.lineTo(Math.cos(ang) * outer, Math.sin(ang) * outer)
        sCtx.stroke()
      }

      if (isDesktop) {
        sCtx.font = '500 9.5px "JetBrains Mono", monospace'
        sCtx.fillStyle = 'rgba(230, 209, 158, 0.4)'
        sCtx.textAlign = 'center'
        sCtx.fillText('000° N', 0, -R * 1.25)
        sCtx.fillText('180° S', 0, R * 1.29)
        sCtx.textAlign = 'left'
        sCtx.fillText('090° E', R * 1.23, 3)
        sCtx.textAlign = 'right'
        sCtx.fillText('270° W', -R * 1.23, 3)
      }
      sCtx.restore()

      // 5. Real J2000 Equatorial Graticule around Scorpius (desktop)
      if (isDesktop) {
        sCtx.save()
        sCtx.strokeStyle = 'rgba(200, 174, 116, 0.085)'
        sCtx.lineWidth = 0.75
        sCtx.setLineDash([2, 6])
        sCtx.font = '500 8.5px "JetBrains Mono", monospace'
        sCtx.fillStyle = 'rgba(200, 174, 116, 0.26)'

        for (const dec of [-20, -30, -40]) {
          const a = projectRaDec(15.72, dec, scCx, scCy, scSpan, scRot)
          const b = projectRaDec(18.02, dec, scCx, scCy, scSpan, scRot)
          sCtx.beginPath()
          sCtx.moveTo(a.x, a.y)
          sCtx.lineTo(b.x, b.y)
          sCtx.stroke()
          sCtx.textAlign = 'left'
          sCtx.fillText(`${dec}°`, a.x + 4, a.y - 3)
        }
        for (const ra of [16, 17, 18]) {
          const a = projectRaDec(ra, -18.4, scCx, scCy, scSpan, scRot)
          const b = projectRaDec(ra, -44.6, scCx, scCy, scSpan, scRot)
          sCtx.beginPath()
          sCtx.moveTo(a.x, a.y)
          sCtx.lineTo(b.x, b.y)
          sCtx.stroke()
          sCtx.textAlign = 'center'
          sCtx.fillText(`${ra}h`, a.x, a.y - 5)
        }
        sCtx.setLineDash([])
        sCtx.restore()
      }

      // 6. Real Astronomical Scorpius Constellation (all 17 stars + M4/M6/M7)
      projected = SCORPIUS_STARS.map((star) => ({
        ...star,
        ...projectRaDec(star.ra, star.dec, scCx, scCy, scSpan, scRot),
      }))

      const lineOpacityBoost = isDesktop ? 1.0 : 0.56

      if (isDesktop) {
        const antPt = projected[STAR_INDEX.alpha]
        sCtx.save()
        sCtx.strokeStyle = 'rgba(200, 174, 116, 0.19)'
        sCtx.lineWidth = 0.9
        sCtx.setLineDash([4, 7])
        sCtx.beginPath()
        sCtx.moveTo(antPt.x + 12, antPt.y)
        sCtx.lineTo(rx - R * 0.98, antPt.y)
        sCtx.stroke()
        sCtx.setLineDash([])
        sCtx.restore()
      }

      sCtx.strokeStyle = `rgba(200, 174, 116, ${0.14 * lineOpacityBoost})`
      sCtx.lineWidth = isDesktop ? 4.2 : 3.2
      sCtx.lineJoin = 'round'
      sCtx.lineCap = 'round'
      sCtx.beginPath()
      for (const [aId, bId] of PRIMARY_EDGES) {
        const a = projected[STAR_INDEX[aId]]
        const b = projected[STAR_INDEX[bId]]
        sCtx.moveTo(a.x, a.y)
        sCtx.lineTo(b.x, b.y)
      }
      sCtx.stroke()

      sCtx.strokeStyle = `rgba(230, 209, 158, ${0.62 * lineOpacityBoost})`
      sCtx.lineWidth = isDesktop ? 1.35 : 1.05
      sCtx.beginPath()
      for (const [aId, bId] of PRIMARY_EDGES) {
        const a = projected[STAR_INDEX[aId]]
        const b = projected[STAR_INDEX[bId]]
        sCtx.moveTo(a.x, a.y)
        sCtx.lineTo(b.x, b.y)
      }
      sCtx.stroke()

      sCtx.strokeStyle = `rgba(200, 174, 116, ${0.34 * lineOpacityBoost})`
      sCtx.lineWidth = isDesktop ? 0.95 : 0.8
      sCtx.beginPath()
      for (const [aId, bId] of SECONDARY_EDGES) {
        const a = projected[STAR_INDEX[aId]]
        const b = projected[STAR_INDEX[bId]]
        sCtx.moveTo(a.x, a.y)
        sCtx.lineTo(b.x, b.y)
      }
      sCtx.stroke()

      if (isDesktop) {
        sCtx.font = '500 8px "JetBrains Mono", monospace'
        for (const dso of DEEP_SKY_OBJECTS) {
          const dp = projectRaDec(dso.ra, dso.dec, scCx, scCy, scSpan, scRot)
          sCtx.save()
          sCtx.strokeStyle = 'rgba(155, 192, 167, 0.34)'
          sCtx.lineWidth = 0.85
          sCtx.setLineDash([2, 2.5])
          sCtx.beginPath()
          sCtx.arc(dp.x, dp.y, dso.radius, 0, Math.PI * 2)
          sCtx.stroke()
          sCtx.setLineDash([])
          sCtx.fillStyle = 'rgba(155, 192, 167, 0.38)'
          sCtx.textAlign = 'center'
          sCtx.fillText(dso.name, dp.x + dso.dx, dp.y + dso.dy)
          sCtx.restore()
        }
      }

      projected.forEach((st) => {
        const magScale = Math.min(3.5, Math.max(1.2, 3.6 - st.mag * 0.56))
        const isAntares = st.tone === 'antares'
        const haloR = (isAntares ? 26 : st.spikes ? 15 : 8.5) * (isDesktop ? 1 : 0.78)
        const g = sCtx.createRadialGradient(st.x, st.y, 0, st.x, st.y, haloR)

        if (isAntares) {
          g.addColorStop(0, 'rgba(255, 246, 224, 0.94)')
          g.addColorStop(0.18, 'rgba(244, 178, 128, 0.78)')
          g.addColorStop(0.46, 'rgba(196, 78, 66, 0.42)')
          g.addColorStop(0.76, 'rgba(140, 34, 38, 0.16)')
          g.addColorStop(1, 'rgba(140, 34, 38, 0)')
        } else if (st.tone === 'sage') {
          g.addColorStop(0, 'rgba(232, 248, 236, 0.92)')
          g.addColorStop(0.3, 'rgba(155, 192, 167, 0.5)')
          g.addColorStop(1, 'rgba(126, 168, 140, 0)')
        } else if (st.tone === 'gold') {
          g.addColorStop(0, 'rgba(255, 244, 212, 0.92)')
          g.addColorStop(0.34, 'rgba(222, 192, 124, 0.42)')
          g.addColorStop(1, 'rgba(200, 174, 116, 0)')
        } else {
          g.addColorStop(0, 'rgba(246, 238, 222, 0.82)')
          g.addColorStop(0.45, 'rgba(200, 174, 116, 0.22)')
          g.addColorStop(1, 'rgba(200, 174, 116, 0)')
        }

        sCtx.fillStyle = g
        sCtx.save()
        sCtx.globalAlpha = isDesktop ? 1 : 0.68
        sCtx.beginPath()
        sCtx.arc(st.x, st.y, haloR, 0, Math.PI * 2)
        sCtx.fill()
        sCtx.restore()

        sCtx.fillStyle = isAntares
          ? '#fff6e4'
          : st.tone === 'sage'
            ? '#e7f5eb'
            : '#fbf4e4'
        sCtx.beginPath()
        sCtx.arc(st.x, st.y, magScale * (isDesktop ? 0.92 : 0.72), 0, Math.PI * 2)
        sCtx.fill()

        if (st.spikes) {
          const sp = (isAntares ? 26 : st.mag < 2.0 ? 15 : 10) * (isDesktop ? 1 : 0.72)
          sCtx.strokeStyle = isAntares
            ? 'rgba(255, 232, 196, 0.72)'
            : st.tone === 'sage'
              ? 'rgba(182, 220, 196, 0.56)'
              : 'rgba(238, 216, 168, 0.54)'
          sCtx.lineWidth = isAntares ? 1.0 : 0.8
          sCtx.beginPath()
          sCtx.moveTo(st.x - sp, st.y)
          sCtx.lineTo(st.x + sp, st.y)
          sCtx.moveTo(st.x, st.y - sp)
          sCtx.lineTo(st.x, st.y + sp)
          sCtx.stroke()

          if (isAntares || st.id === 'lambda') {
            const dsp = sp * 0.44
            sCtx.strokeStyle = isAntares
              ? 'rgba(230, 180, 134, 0.4)'
              : 'rgba(155, 192, 167, 0.34)'
            sCtx.lineWidth = 0.7
            sCtx.beginPath()
            sCtx.moveTo(st.x - dsp, st.y - dsp)
            sCtx.lineTo(st.x + dsp, st.y + dsp)
            sCtx.moveTo(st.x - dsp, st.y + dsp)
            sCtx.lineTo(st.x + dsp, st.y - dsp)
            sCtx.stroke()
          }
        }

        if (isAntares) {
          sCtx.strokeStyle = 'rgba(230, 209, 158, 0.32)'
          sCtx.lineWidth = 0.85
          sCtx.beginPath()
          sCtx.arc(st.x, st.y, isDesktop ? 11 : 8, 0, Math.PI * 2)
          sCtx.stroke()
        }

        if (st.label && isDesktop) {
          const isNamed = st.label.length > 2
          sCtx.font = isNamed
            ? '600 9px "JetBrains Mono", monospace'
            : '500 9.5px "JetBrains Mono", monospace'
          sCtx.fillStyle = isAntares
            ? 'rgba(255, 224, 182, 0.85)'
            : st.tone === 'sage' && isNamed
              ? 'rgba(182, 220, 196, 0.72)'
              : isNamed
                ? 'rgba(230, 209, 158, 0.68)'
                : 'rgba(206, 194, 178, 0.46)'
          sCtx.textAlign = st.align ?? 'left'
          sCtx.fillText(st.label, st.x + (st.dx ?? 6), st.y + (st.dy ?? -4))
        }
      })
    }

    const resize = () => {
      width = canvas.clientWidth || window.innerWidth
      height = canvas.clientHeight || window.innerHeight
      isDesktop = width >= 960
      dpr = width < 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      staticCanvas.width = canvas.width
      staticCanvas.height = canvas.height
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      rx = isDesktop ? width * 0.72 : width * 0.5
      ry = isDesktop ? height * 0.46 : height * 0.68
      R = Math.min(width, height) * (isDesktop ? 0.325 : 0.44)

      cachedSweepGrad = ctx.createRadialGradient(0, 0, R * 0.12, 0, 0, R * 1.18)
      cachedSweepGrad.addColorStop(0, 'rgba(126, 168, 140, 0.02)')
      cachedSweepGrad.addColorStop(0.76, 'rgba(126, 168, 140, 0.075)')
      cachedSweepGrad.addColorStop(1, 'rgba(200, 174, 116, 0.1)')

      renderStaticLayer()
    }

    const draw = (tSec: number) => {
      ctx.clearRect(0, 0, width, height)
      // 1. Instant cached sky + Scorpius + grid blit
      ctx.drawImage(staticCanvas, 0, 0, width, height)

      // 2. Dynamic rotating astrolabe radar sweep & telemetry arcs
      ctx.save()
      ctx.translate(rx, ry)

      if (cachedSweepGrad) {
        ctx.save()
        ctx.rotate(tSec * 0.26)
        ctx.fillStyle = cachedSweepGrad
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.arc(0, 0, R * 1.18, -0.32, 0)
        ctx.closePath()
        ctx.fill()
        ctx.strokeStyle = 'rgba(155, 192, 167, 0.3)'
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.lineTo(R * 1.18, 0)
        ctx.stroke()
        ctx.restore()
      }

      ctx.save()
      ctx.rotate(-tSec * 0.04)
      ctx.strokeStyle = 'rgba(155, 192, 167, 0.28)'
      ctx.lineWidth = 1.2
      ctx.setLineDash([5, 12])
      ctx.beginPath()
      ctx.arc(0, 0, R * 0.86, 0, Math.PI * 2)
      ctx.stroke()
      ctx.setLineDash([])
      ctx.restore()

      ctx.save()
      ctx.rotate(tSec * 0.055)
      ctx.strokeStyle = 'rgba(230, 209, 158, 0.44)'
      ctx.lineWidth = 1.7
      ctx.beginPath()
      ctx.arc(0, 0, R * 1.18, -0.45, 0.25)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(0, 0, R * 1.18, Math.PI - 0.35, Math.PI + 0.35)
      ctx.stroke()
      ctx.restore()
      ctx.restore()

      // 3. Luminous gliding signal pulse tracing Scorpius spine + α Antares pulse
      if (projected.length > 0) {
        const edgeCount = PRIMARY_EDGES.length
        const pulsePos = (((tSec * 0.42) % edgeCount) + edgeCount) % edgeCount
        const edgeIdx = Math.floor(pulsePos) % edgeCount
        const edgeT = pulsePos - Math.floor(pulsePos)
        const [paId, pbId] = PRIMARY_EDGES[edgeIdx]
        const pa = projected[STAR_INDEX[paId]]
        const pb = projected[STAR_INDEX[pbId]]
        const px = pa.x + (pb.x - pa.x) * edgeT
        const py = pa.y + (pb.y - pa.y) * edgeT

        ctx.fillStyle = 'rgba(200, 174, 116, 0.26)'
        ctx.beginPath()
        ctx.arc(px, py, 9, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = 'rgba(255, 246, 218, 0.92)'
        ctx.beginPath()
        ctx.arc(px, py, 2.6, 0, Math.PI * 2)
        ctx.fill()

        const ant = projected[STAR_INDEX.alpha]
        const pulseR = (isDesktop ? 11 : 8) + 3.5 * Math.sin(tSec * 1.6)
        ctx.strokeStyle = `rgba(244, 178, 128, ${(0.22 + 0.16 * Math.sin(tSec * 1.6)).toFixed(3)})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(ant.x, ant.y, Math.max(4, pulseR), 0, Math.PI * 2)
        ctx.stroke()
      }
    }

    let initialized = false
    const start = performance.now()
    const loop = (now: number) => {
      if (!isVisible || document.hidden || reduceMotion) {
        raf = 0
        return
      }
      const interval = width < 768 ? 50 : 33
      if (now - lastDraw >= interval) {
        lastDraw = now
        draw(Math.max(0, (now - start) / 1000))
      }
      raf = window.requestAnimationFrame(loop)
    }

    const startLoop = () => {
      if (initialized && !reduceMotion && isVisible && !document.hidden && !raf) {
        raf = window.requestAnimationFrame(loop)
      }
    }

    const stopLoop = () => {
      if (raf) {
        window.cancelAnimationFrame(raf)
        raf = 0
      }
    }

    let startTimer = 0
    const initTimer = window.setTimeout(() => {
      resize()
      draw(0)
      initialized = true
      startTimer = window.setTimeout(startLoop, 360)
    }, 60)

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = Boolean(entry?.isIntersecting)
              if (isVisible) startLoop()
              else stopLoop()
            },
            { threshold: 0.02 }
          )
        : null
    io?.observe(canvas)

    const onVisChange = () => {
      if (document.hidden) stopLoop()
      else startLoop()
    }
    document.addEventListener('visibilitychange', onVisChange)

    const onResize = () => {
      if (!initialized) return
      resize()
      draw(reduceMotion ? 0 : Math.max(0, (performance.now() - start) / 1000))
    }
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      window.clearTimeout(initTimer)
      window.clearTimeout(startTimer)
      stopLoop()
      io?.disconnect()
      document.removeEventListener('visibilitychange', onVisChange)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
