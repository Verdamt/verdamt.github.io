import { useState } from 'react'
import { Activity, Gauge, Scale, Zap } from 'lucide-react'
import { ParallaxFloat, RevealInView, StaggerGrid, StaggerItem } from '../components/MotionPrimitives'
import { useApp } from '../context/AppContext'
import {
  FALLBACK_VS_GO,
  HONEST_ENGINEERING_NOTES,
  MEMORY_PROFILE,
  MICRO_BENCHMARKS,
  MODE_PERFORMANCE,
  PROFILE_COMPARISON,
  RATE_LIMIT_CURVE,
} from '../data/benchmarks'
import { pick } from '../i18n/translations'

type BenchDataset = 'v042' | 'hardening'
type TableTab = 'modes' | 'memory' | 'fallback' | 'profiles'

export function BenchmarksPage() {
  const { lang } = useApp()
  const [dataset, setDataset] = useState<BenchDataset>('v042')
  const [tableTab, setTableTab] = useState<TableTab>('modes')
  const [curveIdx, setCurveIdx] = useState(5)

  const rows = MICRO_BENCHMARKS.filter((b) => b.category === dataset)
  const maxSpeedup = Math.max(...rows.map((r) => r.speedup), 10)

  // Wide SVG Line Chart Geometry
  const w = 920
  const h = 250
  const padL = 44
  const padR = 22
  const padT = 22
  const padB = 34
  const plotW = w - padL - padR
  const plotH = h - padT - padB
  const maxRps = 210

  const pts = RATE_LIMIT_CURVE.map((pt, idx) => ({
    ...pt,
    idx,
    x: padL + (idx / (RATE_LIMIT_CURVE.length - 1)) * plotW,
    y: padT + plotH - (pt.rps / maxRps) * plotH,
  }))
  const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
  const areaD = `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${(padT + plotH).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`
  const activePt = pts[curveIdx] ?? pts[5]

  return (
    <div>
      <div className="hero-aura border-b" style={{ borderColor: 'var(--border)' }}>
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-22 lg:px-12">
          <header className="max-w-3xl">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold"
              style={{ backgroundColor: 'var(--sage-soft)', color: 'var(--sage)' }}
            >
              <Gauge className="h-3.5 w-3.5" />
              <span>docs/guides/BENCHMARKS.md</span>
            </span>
            <h1 className="mt-4 text-3xl font-semibold sm:text-5xl lg:text-[54px] lg:leading-[1.08]" style={{ color: 'var(--ink)' }}>
              {lang === 'id' ? 'Performa terukur, tanpa klaim kosong.' : 'Measured performance, zero hype.'}
            </h1>
            <p className="mt-5 text-base leading-relaxed sm:text-lg" style={{ color: 'var(--ink-2)' }}>
              {lang === 'id'
                ? 'Semua angka berasal langsung dari harness benchmark resmi pada Python 3.15.2, Rust snipe-rs v0.4.2, dan Go verdamt-engine Proto v4 — lengkap dengan analisis batas PyO3 yang jujur.'
                : 'Every metric comes verbatim from official harnesses on Python 3.15.2, Rust snipe-rs v0.4.2, and Go verdamt-engine Proto v4 — including candid PyO3 boundary measurements.'}
            </p>
          </header>

          {/* 3 Sculpted Headline Receipt Cards */}
          <StaggerGrid className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Zap,
                tone: 'var(--accent)',
                bg: 'var(--accent-soft)',
                value: '59.9×',
                title: lang === 'id' ? 'Clean 200 KB Secret Scan' : 'Clean 200 KB Secret Scan',
                meta: '13.0 ms → 0.22 ms · SIMD Teddy',
              },
              {
                icon: Activity,
                tone: 'var(--sage)',
                bg: 'var(--sage-soft)',
                value: '37.84×',
                title: 'HTML Surface + 64-bit SimHash',
                meta: '5,640 ms → 149 ms · 100% Parity',
              },
              {
                icon: Scale,
                tone: 'var(--blue)',
                bg: 'var(--blue-soft)',
                value: '591 = 591',
                title: lang === 'id' ? 'Netralitas Budget Mode 3' : 'Mode 3 Budget Neutrality',
                meta: '0 SSRF FPs · +6 Verified IDORs',
              },
            ].map((c) => {
              const Icon = c.icon
              return (
                <StaggerItem key={c.value}>
                  <div className="card-elevated h-full rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-xl"
                        style={{ backgroundColor: c.bg, color: c.tone }}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="tabular font-mono text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
                        {c.value}
                      </span>
                    </div>
                    <div className="mt-4 text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                      {c.title}
                    </div>
                    <div className="mt-1 font-mono text-xs" style={{ color: 'var(--muted)' }}>
                      {c.meta}
                    </div>
                  </div>
                </StaggerItem>
              )
            })}
          </StaggerGrid>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
        {/* Tri-Engine Native Speedup Card */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <h2 className="text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
                {lang === 'id' ? 'Percepatan Tri-Engine vs Pure Python' : 'Tri-Engine Speedup vs Pure Python'}
              </h2>
              <p className="mt-1.5 text-xs sm:text-[13.5px]" style={{ color: 'var(--muted)' }}>
                {lang === 'id' ? 'Output 100% identik teruji dua arah dengan jalur fallback Python.' : '100% parity-verified against pure-Python fallbacks.'}
              </p>
            </div>
            <div className="seg-track inline-flex rounded-full p-1">
              {(
                [
                  { id: 'v042', label: 'v0.4.2 Core' },
                  { id: 'hardening', label: '§14 Hardening' },
                ] as const
              ).map((t) => {
                const active = dataset === t.id
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setDataset(t.id)}
                    className={`rounded-full px-5 py-2 text-xs font-medium transition-all cursor-pointer sm:text-[13px] ${
                      active ? 'seg-active' : ''
                    }`}
                    style={{ color: active ? 'var(--ink)' : 'var(--muted)' }}
                  >
                    {t.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="card-elevated mt-8 divide-y overflow-hidden rounded-[22px]" style={{ borderColor: 'var(--border)' }}>
            {rows.map((r) => {
              const pct = Math.max(5, Math.min(100, (r.speedup / maxSpeedup) * 100))
              const barColor = r.engine === 'Go' ? 'var(--sage)' : r.engine === 'orjson' ? 'var(--blue)' : 'var(--accent)'
              const badgeBg = r.engine === 'Go' ? 'var(--sage-soft)' : r.engine === 'orjson' ? 'var(--blue-soft)' : 'var(--accent-soft)'
              return (
                <div key={r.id} className="p-6 transition-colors hover:bg-[var(--subtle)]/35">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold"
                        style={{ backgroundColor: badgeBg, color: barColor }}
                      >
                        {r.engine}
                      </span>
                      <span className="text-sm font-semibold sm:text-base" style={{ color: 'var(--ink)' }}>
                        {pick(r.name, lang)}
                      </span>
                    </div>
                    <span className="tabular font-mono text-lg font-semibold sm:text-xl" style={{ color: 'var(--ink)' }}>
                      {r.speedupLabel}
                    </span>
                  </div>

                  <div className="mt-3.5 h-2.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--subtle)' }}>
                    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, backgroundColor: barColor }} />
                  </div>

                  <div className="mt-2.5 flex flex-wrap justify-between gap-2 font-mono text-xs" style={{ color: 'var(--muted)' }}>
                    <span>
                      {r.workload} · {r.pythonMs} ms → {r.nativeMs} ms
                    </span>
                    <span>{pick(r.parityNote, lang)}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Adaptive Rate Limiting Wide SVG Curve */}
        <section className="mt-24 border-t pt-16" style={{ borderColor: 'var(--border)' }}>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
                {lang === 'id' ? 'Dinamika Adaptive Rate Limiter (HTTP 429)' : 'Adaptive Rate Limiter Dynamics (HTTP 429)'}
              </h2>
              <p className="mt-1.5 text-xs sm:text-[13.5px]" style={{ color: 'var(--muted)' }}>
                {lang === 'id'
                  ? 'Arahkan kursor atau klik titik waktu untuk melihat transisi ramp-up, backoff 50%, dan recovery bertahap.'
                  : 'Hover or tap any timestamp to inspect ramp-up, 50% backoff, and additive recovery.'}
              </p>
            </div>
            <div
              className="rounded-full border px-4 py-1.5 font-mono text-xs"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
            >
              t={activePt.time} ·{' '}
              <strong style={{ color: activePt.phase === 'hit429' || activePt.phase === 'backoff' ? 'var(--accent)' : 'var(--sage)' }}>
                {activePt.rps} RPS
              </strong>
            </div>
          </div>

          <ParallaxFloat offset={20} scaleIn>
            <div className="card-elevated mt-8 rounded-[22px] p-6 sm:p-9">
            <svg viewBox={`0 0 ${w} ${h}`} className="w-full overflow-visible" role="img" aria-label="Adaptive Rate Limiting Curve">
              {[0, 50, 100, 150, 200].map((v) => {
                const y = padT + plotH - (v / maxRps) * plotH
                return (
                  <g key={v}>
                    <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="var(--border)" strokeWidth="1" />
                    <text x={padL - 10} y={y + 3.5} textAnchor="end" fontSize="10.5" fill="var(--muted)" fontFamily="JetBrains Mono, monospace">
                      {v}
                    </text>
                  </g>
                )
              })}
              <line
                x1={activePt.x}
                y1={padT}
                x2={activePt.x}
                y2={padT + plotH}
                stroke="var(--border-strong)"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <path d={areaD} fill="var(--sage-soft)" />
              <path d={lineD} fill="none" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
              {pts.map((p) => {
                const active = p.idx === activePt.idx
                const dotFill = p.phase === 'hit429' || p.phase === 'backoff' ? 'var(--accent)' : 'var(--sage)'
                return (
                  <g
                    key={p.time}
                    onMouseEnter={() => setCurveIdx(p.idx)}
                    onClick={() => setCurveIdx(p.idx)}
                    className="cursor-pointer"
                  >
                    <circle cx={p.x} cy={p.y} r={active ? 7 : 4.5} fill={dotFill} stroke="var(--surface)" strokeWidth="2.2" />
                    <text
                      x={p.x}
                      y={h - 8}
                      textAnchor="middle"
                      fontSize="10.5"
                      fill={active ? 'var(--ink)' : 'var(--muted)'}
                      fontWeight={active ? 600 : 400}
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {p.time}
                    </text>
                  </g>
                )
              })}
            </svg>

            <div className="mt-6 flex flex-col justify-between gap-4 border-t pt-5 sm:flex-row sm:items-center" style={{ borderColor: 'var(--border)' }}>
              <p className="text-sm font-medium" style={{ color: 'var(--ink-2)' }}>
                {pick(activePt.note, lang)}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {pts.map((p) => {
                  const active = p.idx === activePt.idx
                  return (
                    <button
                      key={p.time}
                      type="button"
                      onClick={() => setCurveIdx(p.idx)}
                      className="rounded-full px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--btn-bg)' : 'var(--subtle)',
                        color: active ? 'var(--btn-fg)' : 'var(--muted)',
                      }}
                    >
                      {p.time}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
          </ParallaxFloat>
        </section>

        {/* Elevated Comparison Table Card */}
        <section className="mt-24 border-t pt-16" style={{ borderColor: 'var(--border)' }}>
          <div className="flex flex-wrap items-center justify-between gap-5">
            <h2 className="text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
              {lang === 'id' ? 'Matriks Perbandingan Operasional' : 'Operational Comparison Tables'}
            </h2>
            <div className="seg-track inline-flex flex-wrap rounded-full p-1">
              {(
                [
                  { id: 'modes', label: lang === 'id' ? '7 Mode' : '7 Modes' },
                  { id: 'memory', label: 'Memory RSS' },
                  { id: 'fallback', label: 'Go vs Python' },
                  { id: 'profiles', label: 'Stealth / Turbo' },
                ] as const
              ).map((t) => {
                const active = tableTab === t.id
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTableTab(t.id)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer sm:text-[13px] ${
                      active ? 'seg-active' : ''
                    }`}
                    style={{ color: active ? 'var(--ink)' : 'var(--muted)' }}
                  >
                    {t.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="card-elevated mt-8 overflow-x-auto rounded-[22px] p-3 sm:p-5">
            {tableTab === 'modes' && (
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
                    <th className="py-3.5 pr-6 pl-3 font-medium">Mode</th>
                    <th className="py-3.5 pr-6 font-medium">Flag</th>
                    <th className="py-3.5 pr-6 font-medium">Duration</th>
                    <th className="py-3.5 pr-6 font-medium">Peak RPS</th>
                    <th className="py-3.5 pr-6 font-medium">Memory</th>
                    <th className="py-3.5 pr-3 font-medium">CPU</th>
                  </tr>
                </thead>
                <tbody className="tabular divide-y" style={{ borderColor: 'var(--border)' }}>
                  {MODE_PERFORMANCE.map((m) => (
                    <tr key={m.flag} className="transition-colors hover:bg-[var(--subtle)]/50">
                      <td className="py-4 pr-6 pl-3 font-medium" style={{ color: 'var(--ink)' }}>{m.mode}</td>
                      <td className="py-4 pr-6 font-mono text-xs" style={{ color: 'var(--muted)' }}>{m.flag}</td>
                      <td className="py-4 pr-6" style={{ color: 'var(--ink-2)' }}>{m.avgTime}</td>
                      <td className="py-4 pr-6 font-mono font-semibold" style={{ color: 'var(--sage)' }}>~{m.peakRps}</td>
                      <td className="py-4 pr-6 font-mono" style={{ color: 'var(--ink-2)' }}>~{m.memoryMb >= 1000 ? `${(m.memoryMb / 1000).toFixed(1)} GB` : `${m.memoryMb} MB`}</td>
                      <td className="py-4 pr-3 font-mono" style={{ color: 'var(--muted)' }}>~{m.cpuPct}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {tableTab === 'memory' && (
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
                    <th className="py-3.5 pr-6 pl-3 font-medium">Component</th>
                    <th className="py-3.5 pr-6 font-medium">Idle</th>
                    <th className="py-3.5 pr-6 font-medium">Active</th>
                    <th className="py-3.5 pr-3 font-medium">Peak</th>
                  </tr>
                </thead>
                <tbody className="tabular divide-y" style={{ borderColor: 'var(--border)' }}>
                  {MEMORY_PROFILE.map((m) => (
                    <tr key={m.component} className="transition-colors hover:bg-[var(--subtle)]/50">
                      <td className="py-4 pr-6 pl-3 font-medium" style={{ color: 'var(--ink)' }}>{m.component}</td>
                      <td className="py-4 pr-6 font-mono" style={{ color: 'var(--muted)' }}>~{m.idleMb} MB</td>
                      <td className="py-4 pr-6 font-mono" style={{ color: 'var(--ink-2)' }}>~{m.activeMb} MB</td>
                      <td className="py-4 pr-3 font-mono font-semibold" style={{ color: 'var(--accent)' }}>~{m.peakMb} MB</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {tableTab === 'fallback' && (
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
                    <th className="py-3.5 pr-6 pl-3 font-medium">Workload</th>
                    <th className="py-3.5 pr-6 font-medium">Python Fallback</th>
                    <th className="py-3.5 pr-6 font-medium">Go Binary</th>
                    <th className="py-3.5 pr-3 font-medium">Speedup</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
                  {FALLBACK_VS_GO.map((f) => (
                    <tr key={f.task} className="transition-colors hover:bg-[var(--subtle)]/50">
                      <td className="py-4 pr-6 pl-3 font-medium" style={{ color: 'var(--ink)' }}>{f.task}</td>
                      <td className="py-4 pr-6 font-mono text-xs" style={{ color: 'var(--muted)' }}>{f.py}</td>
                      <td className="py-4 pr-6 font-mono text-xs" style={{ color: 'var(--ink-2)' }}>{f.go}</td>
                      <td className="py-4 pr-3 font-mono font-semibold" style={{ color: 'var(--sage)' }}>{f.speedup}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {tableTab === 'profiles' && (
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
                    <th className="py-3.5 pr-6 pl-3 font-medium">Aspect</th>
                    <th className="py-3.5 pr-6 font-medium">Normal</th>
                    <th className="py-3.5 pr-6 font-medium">--stealth</th>
                    <th className="py-3.5 pr-3 font-medium">--turbo</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
                  {PROFILE_COMPARISON.map((p) => (
                    <tr key={p.aspect.en} className="transition-colors hover:bg-[var(--subtle)]/50">
                      <td className="py-4 pr-6 pl-3 font-medium" style={{ color: 'var(--ink)' }}>{pick(p.aspect, lang)}</td>
                      <td className="py-4 pr-6" style={{ color: 'var(--ink-2)' }}>{p.normal}</td>
                      <td className="py-4 pr-6 font-semibold" style={{ color: 'var(--sage)' }}>{p.stealth}</td>
                      <td className="py-4 pr-3 font-semibold" style={{ color: 'var(--accent)' }}>{p.turbo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>

        {/* Honest Empirical Engineering Receipts — Elevated Cards */}
        <section className="mt-24 border-t pt-16" style={{ borderColor: 'var(--border)' }}>
          <RevealInView>
            <h2 className="text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
              {lang === 'id' ? 'Catatan Empiris Jujur' : 'Candid Engineering Receipts'}
            </h2>
          </RevealInView>
          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-3">
            {HONEST_ENGINEERING_NOTES.map((n) => (
              <StaggerItem key={n.tag}>
                <div className="card-elevated h-full rounded-[22px] p-7">
                  <span
                    className="inline-flex rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    {n.tag}
                  </span>
                  <h3 className="mt-4 text-base font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                    {pick(n.title, lang)}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed sm:text-[13.5px]" style={{ color: 'var(--ink-2)' }}>
                    {pick(n.body, lang)}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>
      </div>
    </div>
  )
}
