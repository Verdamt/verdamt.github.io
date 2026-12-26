import { useEffect, useRef } from 'react'

interface CardHeroBackgroundProps {
  variant: 'antares' | 'zerta'
}

/* ============================================================================
   Real J2000 IAU Scorpius Star Catalog (Antares Card Hero Backdrop)
   ============================================================================ */
const RA0 = 16.85
const DEC0 = -31.5
const COS_DEC0 = Math.cos((DEC0 * Math.PI) / 180)
const FIELD_DEG = 24.5

interface SkyStar {
  id: string
  ra: number
  dec: number
  mag: number
  tone: 'antares' | 'sage' | 'gold' | 'ivory'
  label?: string
  spikes?: boolean
}

const SCORPIUS_STARS: SkyStar[] = [
  { id: 'nu', ra: 16.2, dec: -19.46, mag: 4.0, tone: 'ivory' },
  { id: 'beta', ra: 16.09, dec: -19.81, mag: 2.62, tone: 'sage', spikes: true },
  { id: 'delta', ra: 16.005, dec: -22.62, mag: 2.32, tone: 'sage', spikes: true },
  { id: 'pi', ra: 15.981, dec: -26.11, mag: 2.89, tone: 'ivory' },
  { id: 'rho', ra: 15.948, dec: -29.21, mag: 3.88, tone: 'ivory' },
  { id: 'sigma', ra: 16.353, dec: -25.59, mag: 2.89, tone: 'gold' },
  { id: 'alpha', ra: 16.49, dec: -26.43, mag: 0.96, tone: 'antares', label: 'α ANTARES', spikes: true },
  { id: 'tau', ra: 16.598, dec: -28.22, mag: 2.82, tone: 'ivory' },
  { id: 'epsilon', ra: 16.836, dec: -34.29, mag: 2.29, tone: 'gold', spikes: true },
  { id: 'mu', ra: 16.865, dec: -38.05, mag: 3.04, tone: 'ivory' },
  { id: 'zeta', ra: 16.91, dec: -42.36, mag: 3.62, tone: 'gold' },
  { id: 'eta', ra: 17.202, dec: -43.24, mag: 3.33, tone: 'ivory' },
  { id: 'theta', ra: 17.622, dec: -42.99, mag: 1.87, tone: 'gold', spikes: true },
  { id: 'iota', ra: 17.793, dec: -40.13, mag: 3.03, tone: 'ivory' },
  { id: 'kappa', ra: 17.708, dec: -39.03, mag: 2.41, tone: 'sage', spikes: true },
  { id: 'lambda', ra: 17.56, dec: -37.1, mag: 1.62, tone: 'sage', label: 'λ SHAULA', spikes: true },
  { id: 'upsilon', ra: 17.513, dec: -37.3, mag: 2.7, tone: 'ivory' },
]

const STAR_IDX: Record<string, number> = Object.fromEntries(
  SCORPIUS_STARS.map((s, i) => [s.id, i]),
)

const PRIMARY_EDGES: Array<[string, string]> = [
  ['nu', 'beta'], ['beta', 'delta'], ['delta', 'sigma'], ['sigma', 'alpha'],
  ['alpha', 'tau'], ['tau', 'epsilon'], ['epsilon', 'mu'], ['mu', 'zeta'],
  ['zeta', 'eta'], ['eta', 'theta'], ['theta', 'iota'], ['iota', 'kappa'],
  ['kappa', 'lambda'], ['lambda', 'upsilon'],
]

const SECONDARY_EDGES: Array<[string, string]> = [
  ['delta', 'pi'], ['pi', 'rho'], ['beta', 'sigma'], ['pi', 'sigma'],
]

function projectStar(ra: number, dec: number, cx: number, cy: number, span: number, rotRad: number) {
  const dx = -(ra - RA0) * 15 * COS_DEC0
  const dy = -(dec - DEC0)
  const scale = span / FIELD_DEG
  const lx = dx * scale
  const ly = dy * scale
  const c = Math.cos(rotRad)
  const s = Math.sin(rotRad)
  return { x: cx + lx * c - ly * s, y: cy + lx * s + ly * c }
}

function hash01(seed: number): number {
  const v = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return v - Math.floor(v)
}

/* ============================================================================
   Silicon Die Trace Helpers (ZERTA Card Hero Backdrop)
   ============================================================================ */
interface Pt {
  x: number
  y: number
}

interface BusRoute {
  pts: Pt[]
  segs: number[]
  total: number
  width: number
  alpha: number
}

interface BusPulse {
  routeIdx: number
  progress: number
  speed: number
  tail: number
  reverse: boolean
}

function makeRoute(pts: Pt[], width: number, alpha: number): BusRoute {
  const segs: number[] = []
  let total = 0
  for (let i = 0; i < pts.length - 1; i++) {
    const len = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y)
    segs.push(len)
    total += len
  }
  return { pts, segs, total: Math.max(1, total), width, alpha }
}

function samplePt(route: BusRoute, dist: number): Pt {
  const d = Math.max(0, Math.min(route.total, dist))
  let acc = 0
  for (let i = 0; i < route.segs.length; i++) {
    const len = route.segs[i]
    if (acc + len >= d || i === route.segs.length - 1) {
      const t = len > 0 ? (d - acc) / len : 0
      return {
        x: route.pts[i].x + (route.pts[i + 1].x - route.pts[i].x) * t,
        y: route.pts[i].y + (route.pts[i + 1].y - route.pts[i].y) * t,
      }
    }
    acc += len
  }
  return route.pts[0]
}

function strokeSub(ctx: CanvasRenderingContext2D, route: BusRoute, d0: number, d1: number) {
  const a = Math.max(0, Math.min(d0, d1))
  const b = Math.min(route.total, Math.max(d0, d1))
  if (b - a < 1) return
  const start = samplePt(route, a)
  ctx.beginPath()
  ctx.moveTo(start.x, start.y)
  let acc = 0
  for (let i = 0; i < route.segs.length; i++) {
    const next = acc + route.segs[i]
    if (next > a && next < b) ctx.lineTo(route.pts[i + 1].x, route.pts[i + 1].y)
    acc = next
  }
  const end = samplePt(route, b)
  ctx.lineTo(end.x, end.y)
  ctx.stroke()
}

export function CardHeroBackground({ variant }: CardHeroBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let routes: BusRoute[] = []
    let pulses: BusPulse[] = []

    const buildZertaBus = () => {
      routes = []
      pulses = []
      const cx = w * 0.78
      const cy = h * 0.22
      const half = Math.min(w, h) * 0.14

      // West-radiating 45-deg parallel bus lanes
      for (let i = 0; i < 6; i++) {
        const t = (i / 5) * 2 - 1
        const sy = cy + t * half
        const stepX = 34 + (i % 3) * 28
        const ey = sy + t * 110 + 18
        const diag = Math.abs(ey - sy) * 0.85
        routes.push(
          makeRoute(
            [
              { x: cx - half, y: sy },
              { x: cx - half - stepX, y: sy },
              { x: cx - half - stepX - diag, y: ey },
              { x: 14, y: ey },
            ],
            i % 2 === 0 ? 1.25 : 0.9,
            i % 2 === 0 ? 0.28 : 0.16,
          ),
        )
      }

      // South-radiating clock trunks framing right side of card
      for (let i = 0; i < 5; i++) {
        const off = (i - 2) * 28
        const sx = cx + off
        const bendX = sx + (off < 0 ? -36 : 24)
        routes.push(
          makeRoute(
            [
              { x: sx, y: cy + half },
              { x: sx, y: cy + half + 46 + (i % 2) * 26 },
              { x: bendX, y: h * 0.72 },
              { x: bendX, y: h - 6 },
            ],
            i % 2 === 0 ? 1.2 : 0.85,
            i % 2 === 0 ? 0.24 : 0.14,
          ),
        )
      }

      // Lower-left diagonal memory traces
      for (let i = 0; i < 3; i++) {
        const y0 = h * (0.64 + i * 0.11)
        routes.push(
          makeRoute(
            [
              { x: 0, y: y0 },
              { x: w * 0.24, y: y0 },
              { x: w * 0.24 + 48, y: y0 + 48 },
              { x: w * 0.62, y: y0 + 48 },
            ],
            i === 1 ? 1.15 : 0.85,
            i === 1 ? 0.2 : 0.12,
          ),
        )
      }

      for (let i = 0; i < routes.length; i++) {
        pulses.push({
          routeIdx: i,
          progress: hash01(i * 3.7 + 1),
          speed: 0.11 + hash01(i * 9.1 + 4) * 0.16,
          tail: 0.14 + hash01(i * 5.3 + 2) * 0.12,
          reverse: i % 3 === 0,
        })
      }
    }

    const resize = () => {
      const rect = container.getBoundingClientRect()
      w = Math.max(240, Math.floor(rect.width))
      h = Math.max(300, Math.floor(rect.height))
      const dpr = window.innerWidth < 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (variant === 'zerta') buildZertaBus()
    }

    const drawAntares = (tSec: number) => {
      ctx.clearRect(0, 0, w, h)

      // Subtle antique-gold observatory hairline grid
      const pitch = 56
      ctx.strokeStyle = 'rgba(200, 174, 116, 0.055)'
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let x = 0; x <= w; x += pitch) {
        ctx.moveTo(x + 0.5, 0)
        ctx.lineTo(x + 0.5, h)
      }
      for (let y = 0; y <= h; y += pitch) {
        ctx.moveTo(0, y + 0.5)
        ctx.lineTo(w, y + 0.5)
      }
      ctx.stroke()

      // Upper-right Astrolabe Reticle & Sage Radar Sweep
      const rx = w * 0.8
      const ry = h * 0.24
      const R = Math.min(w, h) * 0.34
      ctx.save()
      ctx.translate(rx, ry)

      if (!reducedMotion) {
        const sweep = ctx.createRadialGradient(0, 0, R * 0.1, 0, 0, R * 1.15)
        sweep.addColorStop(0, 'rgba(126, 168, 140, 0.02)')
        sweep.addColorStop(0.8, 'rgba(126, 168, 140, 0.14)')
        sweep.addColorStop(1, 'rgba(200, 174, 116, 0.16)')
        ctx.save()
        ctx.rotate(tSec * 0.32)
        ctx.fillStyle = sweep
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.arc(0, 0, R * 1.15, -0.38, 0)
        ctx.closePath()
        ctx.fill()
        ctx.strokeStyle = 'rgba(155, 192, 167, 0.42)'
        ctx.lineWidth = 1.1
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.lineTo(R * 1.15, 0)
        ctx.stroke()
        ctx.restore()
      }

      for (const [mult, alpha] of [[1.15, 0.22], [0.92, 0.3], [0.64, 0.15]] as const) {
        ctx.strokeStyle = `rgba(200, 174, 116, ${alpha})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(0, 0, R * mult, 0, Math.PI * 2)
        ctx.stroke()
      }

      // Rotating degree ticks
      ctx.save()
      ctx.rotate(reducedMotion ? 0 : tSec * 0.04)
      for (let i = 0; i < 48; i++) {
        const a = (i * Math.PI * 2) / 48
        const major = i % 4 === 0
        ctx.strokeStyle = major ? 'rgba(230, 209, 158, 0.42)' : 'rgba(200, 174, 116, 0.18)'
        ctx.lineWidth = major ? 1.1 : 0.7
        ctx.beginPath()
        ctx.moveTo(Math.cos(a) * R * (major ? 0.96 : 1.02), Math.sin(a) * R * (major ? 0.96 : 1.02))
        ctx.lineTo(Math.cos(a) * R * 1.12, Math.sin(a) * R * 1.12)
        ctx.stroke()
      }
      ctx.restore()

      // Counter-rotating dashed sage ring
      ctx.save()
      ctx.rotate(reducedMotion ? 0 : -tSec * 0.05)
      ctx.strokeStyle = 'rgba(155, 192, 167, 0.36)'
      ctx.lineWidth = 1.1
      ctx.setLineDash([4, 9])
      ctx.beginPath()
      ctx.arc(0, 0, R * 0.78, 0, Math.PI * 2)
      ctx.stroke()
      ctx.setLineDash([])
      ctx.restore()
      ctx.restore()

      // Real J2000 Scorpius Constellation across upper-right & mid-card backdrop
      const scCx = w * 0.66
      const scCy = h * 0.34
      const scSpan = Math.min(w * 0.58, h * 0.52)
      const scRot = (-10 * Math.PI) / 180
      const proj = SCORPIUS_STARS.map((st) => ({
        ...st,
        ...projectStar(st.ra, st.dec, scCx, scCy, scSpan, scRot),
      }))

      // Ambient twinkling starfield
      for (let i = 0; i < 42; i++) {
        const sx = hash01(i * 3.3 + 7) * w
        const sy = hash01(i * 7.1 + 13) * h
        const isSage = i % 4 === 0
        const tw = reducedMotion ? 0.7 : 0.55 + 0.45 * Math.sin(tSec * (0.6 + (i % 5) * 0.18) + i * 1.3)
        ctx.fillStyle = isSage ? `rgba(155, 192, 167, ${0.42 * tw})` : `rgba(230, 209, 158, ${0.34 * tw})`
        ctx.beginPath()
        ctx.arc(sx, sy, i % 6 === 0 ? 1.5 : 0.9, 0, Math.PI * 2)
        ctx.fill()
      }

      // Soft glow under Scorpius spine
      ctx.strokeStyle = 'rgba(200, 174, 116, 0.14)'
      ctx.lineWidth = 3.5
      ctx.lineJoin = 'round'
      ctx.lineCap = 'round'
      ctx.beginPath()
      for (const [a, b] of PRIMARY_EDGES) {
        const pa = proj[STAR_IDX[a]]
        const pb = proj[STAR_IDX[b]]
        ctx.moveTo(pa.x, pa.y)
        ctx.lineTo(pb.x, pb.y)
      }
      ctx.stroke()

      ctx.strokeStyle = 'rgba(230, 209, 158, 0.5)'
      ctx.lineWidth = 1.15
      ctx.beginPath()
      for (const [a, b] of PRIMARY_EDGES) {
        const pa = proj[STAR_IDX[a]]
        const pb = proj[STAR_IDX[b]]
        ctx.moveTo(pa.x, pa.y)
        ctx.lineTo(pb.x, pb.y)
      }
      ctx.stroke()

      ctx.strokeStyle = 'rgba(200, 174, 116, 0.3)'
      ctx.lineWidth = 0.85
      ctx.beginPath()
      for (const [a, b] of SECONDARY_EDGES) {
        const pa = proj[STAR_IDX[a]]
        const pb = proj[STAR_IDX[b]]
        ctx.moveTo(pa.x, pa.y)
        ctx.lineTo(pb.x, pb.y)
      }
      ctx.stroke()

      // Gliding spine pulse
      if (!reducedMotion) {
        const n = PRIMARY_EDGES.length
        const pos = (((tSec * 0.45) % n) + n) % n
        const idx = Math.floor(pos) % n
        const frac = pos - Math.floor(pos)
        const [ea, eb] = PRIMARY_EDGES[idx]
        const pa = proj[STAR_IDX[ea]]
        const pb = proj[STAR_IDX[eb]]
        const px = pa.x + (pb.x - pa.x) * frac
        const py = pa.y + (pb.y - pa.y) * frac
        const g = ctx.createRadialGradient(px, py, 0, px, py, 13)
        g.addColorStop(0, 'rgba(255, 246, 220, 0.9)')
        g.addColorStop(0.4, 'rgba(200, 174, 116, 0.38)')
        g.addColorStop(1, 'rgba(200, 174, 116, 0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(px, py, 13, 0, Math.PI * 2)
        ctx.fill()
      }

      // Magnitude-weighted stars
      for (const st of proj) {
        const isAnt = st.tone === 'antares'
        const halo = isAnt ? 22 : st.spikes ? 11 : 6
        const g = ctx.createRadialGradient(st.x, st.y, 0, st.x, st.y, halo)
        if (isAnt) {
          g.addColorStop(0, 'rgba(255, 244, 218, 0.95)')
          g.addColorStop(0.28, 'rgba(218, 96, 80, 0.65)')
          g.addColorStop(1, 'rgba(140, 30, 34, 0)')
        } else if (st.tone === 'sage') {
          g.addColorStop(0, 'rgba(220, 246, 228, 0.9)')
          g.addColorStop(0.4, 'rgba(155, 192, 167, 0.45)')
          g.addColorStop(1, 'rgba(126, 168, 140, 0)')
        } else {
          g.addColorStop(0, 'rgba(250, 236, 200, 0.85)')
          g.addColorStop(1, 'rgba(200, 174, 116, 0)')
        }
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(st.x, st.y, halo, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = isAnt ? '#fff6e4' : st.tone === 'sage' ? '#e7f5eb' : '#fbf4e4'
        ctx.beginPath()
        ctx.arc(st.x, st.y, isAnt ? 2.8 : st.spikes ? 1.8 : 1.2, 0, Math.PI * 2)
        ctx.fill()

        if (st.spikes) {
          const sp = isAnt ? 18 : 8
          ctx.strokeStyle = isAnt ? 'rgba(255, 230, 192, 0.68)' : st.tone === 'sage' ? 'rgba(182, 220, 196, 0.45)' : 'rgba(230, 209, 158, 0.42)'
          ctx.lineWidth = isAnt ? 0.9 : 0.7
          ctx.beginPath()
          ctx.moveTo(st.x - sp, st.y)
          ctx.lineTo(st.x + sp, st.y)
          ctx.moveTo(st.x, st.y - sp)
          ctx.lineTo(st.x, st.y + sp)
          ctx.stroke()
        }

        if (st.label && w >= 420) {
          ctx.font = '600 8px "JetBrains Mono", monospace'
          ctx.fillStyle = isAnt ? 'rgba(255, 224, 182, 0.72)' : 'rgba(182, 220, 196, 0.62)'
          ctx.textAlign = 'left'
          ctx.fillText(st.label, st.x + (isAnt ? 10 : 7), st.y - 5)
        }
      }
    }

    const drawZerta = (tSec: number, dt: number) => {
      ctx.clearRect(0, 0, w, h)

      // 1. Etched 40px Silicon Wafer Micro-Grid
      const pitch = 40
      ctx.strokeStyle = 'rgba(200, 174, 116, 0.055)'
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let x = 0; x <= w; x += pitch) {
        ctx.moveTo(x + 0.5, 0)
        ctx.lineTo(x + 0.5, h)
      }
      for (let y = 0; y <= h; y += pitch) {
        ctx.moveTo(0, y + 0.5)
        ctx.lineTo(w, y + 0.5)
      }
      ctx.stroke()

      // Die fiducial crosshairs
      ctx.strokeStyle = 'rgba(200, 174, 116, 0.16)'
      ctx.beginPath()
      for (let x = pitch * 2; x < w; x += pitch * 3) {
        for (let y = pitch * 2; y < h; y += pitch * 3) {
          ctx.moveTo(x - 4, y + 0.5)
          ctx.lineTo(x + 4, y + 0.5)
          ctx.moveTo(x + 0.5, y - 4)
          ctx.lineTo(x + 0.5, y + 4)
        }
      }
      ctx.stroke()

      // 2. Concentric Processor-Clock Calibration Rings (upper-right die center)
      const cx = w * 0.78
      const cy = h * 0.22
      const rOuter = Math.min(w, h) * 0.34
      const rMid = rOuter * 0.78

      ctx.save()
      ctx.strokeStyle = 'rgba(200, 174, 116, 0.2)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.arc(cx, cy, rOuter, 0, Math.PI * 2)
      ctx.stroke()

      ctx.setLineDash([3, 7])
      ctx.strokeStyle = 'rgba(200, 174, 116, 0.22)'
      ctx.beginPath()
      ctx.arc(cx, cy, rMid, 0, Math.PI * 2)
      ctx.stroke()
      ctx.setLineDash([])

      const rot = reducedMotion ? 0 : tSec * 0.05
      ctx.strokeStyle = 'rgba(230, 209, 158, 0.32)'
      ctx.beginPath()
      for (let i = 0; i < 40; i++) {
        const a = rot + (i * Math.PI * 2) / 40
        const major = i % 5 === 0
        const r0 = rOuter - (major ? 9 : 4.5)
        ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0)
        ctx.lineTo(cx + Math.cos(a) * rOuter, cy + Math.sin(a) * rOuter)
      }
      ctx.stroke()
      ctx.restore()

      // 3. Carved Obsidian Shadow + Antique-Gold 45° Bus Traces & Vias
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      for (const route of routes) {
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.8)'
        ctx.lineWidth = route.width + 1.4
        ctx.beginPath()
        ctx.moveTo(route.pts[0].x, route.pts[0].y + 1)
        for (let i = 1; i < route.pts.length; i++) ctx.lineTo(route.pts[i].x, route.pts[i].y + 1)
        ctx.stroke()

        ctx.strokeStyle = `rgba(200, 174, 116, ${route.alpha})`
        ctx.lineWidth = route.width
        ctx.beginPath()
        ctx.moveTo(route.pts[0].x, route.pts[0].y)
        for (let i = 1; i < route.pts.length; i++) ctx.lineTo(route.pts[i].x, route.pts[i].y)
        ctx.stroke()

        for (const via of [route.pts[0], route.pts[route.pts.length - 1]]) {
          if (via.x <= 6 || via.x >= w - 6 || via.y <= 6 || via.y >= h - 6) continue
          ctx.fillStyle = '#050507'
          ctx.strokeStyle = `rgba(200, 174, 116, ${Math.min(0.65, route.alpha * 2.2)})`
          ctx.lineWidth = 1.1
          ctx.beginPath()
          ctx.arc(via.x, via.y, 2.5, 0, Math.PI * 2)
          ctx.fill()
          ctx.stroke()
        }
      }

      // 4. Traveling Champagne-Gold Signal Packets
      if (!reducedMotion) {
        for (const pulse of pulses) {
          const route = routes[pulse.routeIdx]
          if (!route) continue
          pulse.progress = (pulse.progress + pulse.speed * dt) % 1
          const headFrac = pulse.reverse ? 1 - pulse.progress : pulse.progress
          const tailFrac = pulse.reverse
            ? Math.min(1, headFrac + pulse.tail)
            : Math.max(0, headFrac - pulse.tail)
          const hDist = headFrac * route.total
          const tDist = tailFrac * route.total

          ctx.strokeStyle = 'rgba(200, 174, 116, 0.28)'
          ctx.lineWidth = route.width + 2.4
          strokeSub(ctx, route, tDist, hDist)

          ctx.strokeStyle = 'rgba(236, 214, 160, 0.88)'
          ctx.lineWidth = route.width + 0.5
          strokeSub(ctx, route, tDist + (hDist - tDist) * 0.35, hDist)

          const pt = samplePt(route, hDist)
          ctx.fillStyle = '#e3ce9d'
          ctx.beginPath()
          ctx.arc(pt.x, pt.y, 1.9, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    let initialized = false
    const ensureInit = () => {
      if (initialized) return
      initialized = true
      resize()
      if (variant === 'antares') drawAntares(0)
      else drawZerta(0, 0)
    }

    const ro = new ResizeObserver(() => {
      if (!initialized) return
      resize()
      if (variant === 'antares') drawAntares(0)
      else drawZerta(0, 0)
    })
    ro.observe(container)

    let rafId = 0
    let lastTime = performance.now()
    let lastRender = 0
    let inView = false

    const loop = (now: number) => {
      if (document.hidden || !inView || reducedMotion) {
        rafId = 0
        return
      }
      const interval = window.innerWidth < 768 ? 50 : 33
      if (now - lastRender >= interval) {
        const dt = Math.min(0.08, (now - lastTime) / 1000)
        lastTime = now
        lastRender = now
        if (variant === 'antares') drawAntares(now / 1000)
        else drawZerta(now / 1000, dt)
      }
      rafId = window.requestAnimationFrame(loop)
    }

    const startLoop = () => {
      if (!inView || document.hidden) return
      ensureInit()
      if (!reducedMotion && !rafId) {
        lastTime = performance.now()
        rafId = window.requestAnimationFrame(loop)
      }
    }

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              inView = Boolean(entry?.isIntersecting)
              if (inView) startLoop()
              else stopLoop()
            },
            { rootMargin: '220px 0px' },
          )
        : null
    if (io) {
      io.observe(container)
    } else {
      inView = true
      startLoop()
    }

    const onVisChange = () => {
      if (document.hidden) stopLoop()
      else startLoop()
    }
    document.addEventListener('visibilitychange', onVisChange)

    return () => {
      io?.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVisChange)
      stopLoop()
    }
  }, [variant])

  const isAntares = variant === 'antares'

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] select-none"
    >
      {/* Per-Project Authentic Hero Base Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: isAntares
            ? [
                'radial-gradient(ellipse 68% 58% at 78% 26%, rgba(124, 24, 30, 0.56) 0%, rgba(62, 12, 17, 0.36) 46%, transparent 80%)',
                'radial-gradient(ellipse 52% 46% at 14% 18%, rgba(126, 168, 140, 0.14) 0%, transparent 72%)',
                'radial-gradient(ellipse 46% 42% at 86% 86%, rgba(200, 174, 116, 0.08) 0%, transparent 74%)',
                'linear-gradient(165deg, #160406 0%, #190506 45%, #0e0304 100%)',
              ].join(', ')
            : [
                'radial-gradient(ellipse 60% 56% at 78% 22%, rgba(200, 174, 116, 0.18) 0%, rgba(124, 102, 58, 0.06) 48%, transparent 80%)',
                'radial-gradient(ellipse 50% 42% at 18% 82%, rgba(200, 174, 116, 0.055) 0%, transparent 72%)',
                'linear-gradient(165deg, #060608 0%, #070709 50%, #040406 100%)',
              ].join(', '),
        }}
      />

      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-65 sm:opacity-100" />

      {/* Subtle Legibility Cradle keeping typography & controls razor crisp */}
      <div
        className="absolute inset-0"
        style={{
          background: isAntares
            ? 'linear-gradient(180deg, rgba(15, 3, 4, 0.28) 0%, rgba(15, 3, 4, 0.14) 45%, rgba(15, 3, 4, 0.42) 100%)'
            : 'linear-gradient(180deg, rgba(5, 5, 7, 0.28) 0%, rgba(5, 5, 7, 0.16) 45%, rgba(5, 5, 7, 0.44) 100%)',
        }}
      />
    </div>
  )
}
