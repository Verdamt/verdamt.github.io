import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ATTACK_SURFACE_VECTORS,
  ORIGIN_HUNTER_METHODS,
  PAYLOAD_ENCODERS,
  WAF_FINGERPRINT_VENDORS,
  WAF_HYGIENE_VENDORS,
} from '../data/attackSurface'
import {
  FALLBACK_VS_GO,
  MEMORY_PROFILE,
  MICRO_BENCHMARKS,
  MODE_PERFORMANCE,
  RATE_LIMIT_CURVE,
} from '../data/benchmarks'
import { CLI_FLAGS, type CliFlagDef } from '../data/cliFlags'
import type { ScanModeSpec } from '../data/modes'
import { DOCTOR_CHECKS, SIMULATED_FINDINGS, type DoctorCheckItem } from '../data/tuiDoctor'
import type { Lang } from '../i18n/translations'

const EASE_FLOW: [number, number, number, number] = [0.22, 1, 0.36, 1]

/* ============================================================================
   1. SECTION I — Evidence Gate Flow SVG & Replay Verdict Summary
   ============================================================================ */

export function EvidenceGateFlowGraph({ lang }: { lang: Lang }) {
  const nodes = [
    { x: 18, label: 'PROBE', sub: 'curl_cffi / Go', tone: 'gold' as const },
    { x: 162, label: 'REDACT', sub: 'Rust 16.51×', tone: 'sage' as const },
    { x: 306, label: 'CONTROL', sub: '401/403 Deny', tone: 'gold' as const },
    { x: 450, label: 'SHA-256', sub: 'Body Hash', tone: 'sage' as const },
    { x: 594, label: 'GATE v1', sub: 'verdamt.ev', tone: 'gold' as const },
    { x: 738, label: 'REPLAY', sub: 'Live Verdict', tone: 'sage' as const },
  ]

  const sevCounts = useMemo(() => {
    const map = { High: 0, Medium: 0, Low: 0, Critical: 0 }
    for (const f of SIMULATED_FINDINGS) map[f.severity] += 1
    return map
  }, [])

  const stillCount = SIMULATED_FINDINGS.filter((f) => f.replayVerdict === 'STILL_VULNERABLE').length
  const fixedCount = SIMULATED_FINDINGS.filter((f) => f.replayVerdict === 'REMEDIATED').length
  const total = SIMULATED_FINDINGS.length

  return (
    <div className="space-y-3">
      <div
        className="overflow-hidden rounded-lg border px-3 py-2.5"
        style={{ backgroundColor: 'rgba(15, 3, 4, 0.78)', borderColor: 'var(--border)' }}
      >
        <div className="mb-1.5 flex items-center justify-between font-mono text-[9.5px] tracking-[0.14em] uppercase">
          <span style={{ color: 'var(--gold-bright)' }}>
            {lang === 'id' ? 'Alur Gerbang Bukti Fail-Closed (Phase 4)' : 'Fail-Closed Evidence Gate Flow (Phase 4)'}
          </span>
          <span style={{ color: 'var(--sage-bright)' }}>
            {stillCount}/{total} OPEN · {fixedCount} FIXED
          </span>
        </div>
        <svg viewBox="0 0 880 74" className="block h-auto w-full" role="img" aria-label="Evidence Gate Flow Diagram">
          <defs>
            <linearGradient id="ev-flow-line" gradientUnits="userSpaceOnUse" x1="80" x2="800" y1="36" y2="36">
              <stop offset="0%" stopColor="#c8ae74" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#9bc0a7" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#e6d19e" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          {nodes.map((n, i) => (
            <g key={n.label}>
              {i < nodes.length - 1 && (
                <line
                  x1={n.x + 124}
                  y1="36"
                  x2={nodes[i + 1].x}
                  y2="36"
                  stroke="url(#ev-flow-line)"
                  strokeWidth="1.6"
                  strokeDasharray="3 3"
                  className="flow-dash"
                />
              )}
              <g transform={`translate(${n.x}, 10)`}>
                <rect
                  x="0"
                  y="0"
                  width="124"
                  height="52"
                  rx="8"
                  fill={n.tone === 'sage' ? 'rgba(126, 168, 140, 0.11)' : 'rgba(200, 174, 116, 0.09)'}
                  stroke={n.tone === 'sage' ? 'rgba(155, 192, 167, 0.48)' : 'rgba(200, 174, 116, 0.48)'}
                  strokeWidth="1"
                />
                <text
                  x="12"
                  y="21"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="10"
                  fontWeight="600"
                  fill={n.tone === 'sage' ? '#9bc0a7' : '#e6d19e'}
                >
                  0{i + 1} · {n.label}
                </text>
                <text
                  x="12"
                  y="39"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9.5"
                  fill="#beb5ab"
                >
                  {n.sub}
                </text>
              </g>
            </g>
          ))}
        </svg>
      </div>

      {/* Mini Replay & Severity Split Strip */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div
          className="rounded-lg border px-3 py-2.5"
          style={{ backgroundColor: 'rgba(15, 3, 4, 0.72)', borderColor: 'var(--border)' }}
        >
          <div className="mb-1.5 flex items-center justify-between font-mono text-[9.5px] uppercase" style={{ color: 'var(--muted)' }}>
            <span>{lang === 'id' ? 'Status Replay' : 'Replay Status'}</span>
            <span style={{ color: 'var(--ink)' }}>{total} verified</span>
          </div>
          <div className="flex h-2 overflow-hidden rounded-full" style={{ backgroundColor: 'rgba(200, 174, 116, 0.1)' }}>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, ease: EASE_FLOW }}
              style={{ width: `${(stillCount / total) * 100}%`, backgroundColor: '#d4747a', transformOrigin: 'left' }}
            />
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.12, ease: EASE_FLOW }}
              style={{ width: `${(fixedCount / total) * 100}%`, backgroundColor: '#9bc0a7', transformOrigin: 'left' }}
            />
          </div>
          <div className="mt-1.5 flex items-center justify-between font-mono text-[9.5px]">
            <span style={{ color: '#e79aa0' }}>● {stillCount} STILL_VULNERABLE</span>
            <span style={{ color: 'var(--sage-bright)' }}>● {fixedCount} REMEDIATED</span>
          </div>
        </div>

        <div
          className="rounded-lg border px-3 py-2.5"
          style={{ backgroundColor: 'rgba(15, 3, 4, 0.72)', borderColor: 'var(--border)' }}
        >
          <div className="mb-1.5 flex items-center justify-between font-mono text-[9.5px] uppercase" style={{ color: 'var(--muted)' }}>
            <span>{lang === 'id' ? 'Distribusi Severity' : 'Severity Split'}</span>
            <span style={{ color: 'var(--gold-bright)' }}>avg CVSS 7.1</span>
          </div>
          <div className="flex h-2 overflow-hidden rounded-full" style={{ backgroundColor: 'rgba(200, 174, 116, 0.1)' }}>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, ease: EASE_FLOW }}
              style={{ width: `${(sevCounts.High / total) * 100}%`, backgroundColor: '#c8ae74', transformOrigin: 'left' }}
            />
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.12, ease: EASE_FLOW }}
              style={{ width: `${(sevCounts.Medium / total) * 100}%`, backgroundColor: '#7ea88c', transformOrigin: 'left' }}
            />
          </div>
          <div className="mt-1.5 flex items-center justify-between font-mono text-[9.5px]">
            <span style={{ color: 'var(--gold-bright)' }}>● {sevCounts.High} High (8.1)</span>
            <span style={{ color: 'var(--sage-bright)' }}>● {sevCounts.Medium} Medium (6.1)</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   1b. SECTION II — Playwright Chromium Runtime Hook Flow & Category Split
   ============================================================================ */

export function PlaywrightHookFlowGraph({ lang }: { lang: Lang }) {
  const steps = [
    { x: 16, num: '01', title: 'ISOLATED CONTEXT', sub: 'SharedPool · 0 State Leak', tone: 'gold' as const },
    { x: 234, num: '02', title: 'INIT SCRIPT HOOKS', sub: 'eval · innerHTML · postMsg', tone: 'sage' as const },
    { x: 452, num: '03', title: '10 LIVE MODULES', sub: 'DOM · SPA · Auth · CORS · WS', tone: 'gold' as const },
    { x: 670, num: '04', title: 'POC COLLECTOR', sub: 'Runtime Proof → Gate v1', tone: 'sage' as const },
  ]
  const cats = [
    { label: 'DOM & Client', count: 4, color: '#e6d19e' },
    { label: 'SPA & Recon', count: 2, color: '#9bc0a7' },
    { label: 'Auth & Origin', count: 3, color: '#c8ae74' },
    { label: 'WebSocket', count: 1, color: '#7ea88c' },
  ]

  return (
    <div className="mb-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div
        className="overflow-x-auto rounded-xl border p-4 lg:col-span-8 no-scrollbar"
        style={{ backgroundColor: 'rgba(15, 3, 4, 0.8)', borderColor: 'var(--border)' }}
      >
        <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[9.5px] tracking-[0.14em] uppercase">
          <span style={{ color: 'var(--gold-bright)' }}>
            {lang === 'id' ? 'Alur Instrumentasi Runtime Chromium' : 'Chromium Runtime Instrumentation Flow'}
          </span>
          <span className="flex items-center gap-1.5" style={{ color: 'var(--sage-bright)' }}>
            <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ backgroundColor: '#9bc0a7' }} />
            <span>LIVE HOOKS</span>
          </span>
        </div>
        <svg viewBox="0 0 880 78" className="block h-auto min-w-[600px] w-full" role="img" aria-label="Playwright Chromium runtime hook pipeline">
          {steps.map((s, i) => (
            <g key={s.num}>
              {i < steps.length - 1 && (
                <line
                  x1={s.x + 194}
                  y1="39"
                  x2={steps[i + 1].x}
                  y2="39"
                  stroke={s.tone === 'sage' ? '#9bc0a7' : '#e6d19e'}
                  strokeWidth="1.6"
                  strokeDasharray="4 4"
                  className="flow-dash"
                />
              )}
              <g transform={`translate(${s.x}, 10)`}>
                <rect
                  width="194"
                  height="58"
                  rx="9"
                  fill={s.tone === 'sage' ? 'rgba(126,168,140,0.1)' : 'rgba(200,174,116,0.08)'}
                  stroke={s.tone === 'sage' ? 'rgba(155,192,167,0.45)' : 'rgba(200,174,116,0.45)'}
                />
                <text x="14" y="23" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700" fill={s.tone === 'sage' ? '#9bc0a7' : '#e6d19e'}>
                  {s.num} · {s.title}
                </text>
                <text x="14" y="43" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#beb5ab">
                  {s.sub}
                </text>
              </g>
            </g>
          ))}
        </svg>
      </div>

      <div
        className="flex flex-col justify-center rounded-xl border p-4 lg:col-span-4"
        style={{ backgroundColor: 'rgba(15, 3, 4, 0.8)', borderColor: 'var(--border)' }}
      >
        <div className="mb-2.5 flex items-center justify-between font-mono text-[9.5px] tracking-[0.14em] uppercase">
          <span style={{ color: 'var(--sage-bright)' }}>
            {lang === 'id' ? 'Komposisi 10 Modul' : '10-Module Mix'}
          </span>
          <span style={{ color: 'var(--gold-bright)' }}>PW SUITE</span>
        </div>
        <div className="mb-3 flex h-2.5 overflow-hidden rounded-full" style={{ backgroundColor: 'rgba(200,174,116,0.1)' }}>
          {cats.map((c, idx) => (
            <motion.div
              key={c.label}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_FLOW }}
              style={{ width: `${c.count * 10}%`, backgroundColor: c.color, transformOrigin: 'left' }}
            />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 font-mono text-[10px]">
          {cats.map((c) => (
            <div key={c.label} className="flex items-center justify-between gap-1">
              <span className="flex items-center gap-1.5 truncate" style={{ color: 'var(--ink-2)' }}>
                <span className="h-2 w-2 shrink-0 rounded-sm" style={{ backgroundColor: c.color }} />
                <span className="truncate">{c.label}</span>
              </span>
              <span className="tabular font-semibold" style={{ color: c.color }}>{c.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   2. SECTION II — Attack Surface CVSS Donut & Category Bars (Interactive)
   ============================================================================ */

export function AttackSurfaceAnalytics({
  lang,
  activeCat,
  onSelectCat,
}: {
  lang: Lang
  activeCat: 'All' | 'Server-Side' | 'Client-Side' | 'API & Auth' | 'Infra & Recon'
  onSelectCat: (cat: 'All' | 'Server-Side' | 'Client-Side' | 'API & Auth' | 'Infra & Recon') => void
}) {
  const { sevData, catData, maxCat } = useMemo(() => {
    const s = { Critical: 0, High: 0, Medium: 0 }
    const c: Record<'Server-Side' | 'Client-Side' | 'API & Auth' | 'Infra & Recon', number> = {
      'Server-Side': 0,
      'Client-Side': 0,
      'API & Auth': 0,
      'Infra & Recon': 0,
    }
    for (const v of ATTACK_SURFACE_VECTORS) {
      s[v.severity] += 1
      c[v.category] += 1
    }
    return {
      sevData: [
        { label: 'Critical', count: s.Critical, color: '#d4747a', range: 'CVSS 9.8' },
        { label: 'High', count: s.High, color: '#e6d19e', range: 'CVSS 7.2–9.1' },
        { label: 'Medium', count: s.Medium, color: '#9bc0a7', range: 'CVSS 5.3–6.5' },
      ],
      catData: (Object.entries(c) as Array<['Server-Side' | 'Client-Side' | 'API & Auth' | 'Infra & Recon', number]>).map(
        ([label, count]) => ({ label, count })
      ),
      maxCat: Math.max(...Object.values(c)),
    }
  }, [])

  const total = ATTACK_SURFACE_VECTORS.length
  const r = 40
  const circ = 2 * Math.PI * r
  let offsetAcc = 0

  return (
    <div className="mb-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Donut: Severity Distribution */}
      <div
        className="flex flex-wrap items-center justify-center gap-5 rounded-xl border p-4 sm:flex-nowrap sm:justify-start lg:col-span-5"
        style={{ backgroundColor: 'rgba(15, 3, 4, 0.78)', borderColor: 'var(--border)' }}
      >
        <svg viewBox="0 0 112 112" className="h-[108px] w-[108px] shrink-0" role="img" aria-label="CVSS severity distribution donut chart">
          <circle cx="56" cy="56" r={r} fill="none" stroke="rgba(200,174,116,0.12)" strokeWidth="14" />
          {sevData.map((d, idx) => {
            const seg = (d.count / total) * circ
            const dashOffset = -offsetAcc
            offsetAcc += seg
            return (
              <motion.circle
                key={d.label}
                cx="56"
                cy="56"
                r={r}
                fill="none"
                stroke={d.color}
                strokeWidth="14"
                strokeDashoffset={dashOffset}
                transform="rotate(-90 56 56)"
                initial={{ strokeDasharray: `0 ${circ}` }}
                animate={{ strokeDasharray: `${Math.max(0, seg - 2)} ${circ}` }}
                transition={{ duration: 0.7, delay: idx * 0.1, ease: EASE_FLOW }}
              />
            )
          })}
          <text x="56" y="53" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="18" fontWeight="700" fill="#f4efe8">
            {total}
          </text>
          <text x="56" y="67" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#beb5ab">
            VECTORS
          </text>
        </svg>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="font-mono text-[9.5px] tracking-[0.15em] uppercase" style={{ color: 'var(--gold-bright)' }}>
            {lang === 'id' ? 'Sebaran Severity (CVSS v3.1)' : 'Severity Split (CVSS v3.1)'}
          </div>
          {sevData.map((d) => (
            <div key={d.label} className="flex items-center justify-between gap-3 font-mono text-[11px]">
              <span className="flex items-center gap-2" style={{ color: 'var(--ink)' }}>
                <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: d.color }} />
                <span>{d.label}</span>
              </span>
              <span style={{ color: 'var(--muted)' }}>
                {d.range} · <strong style={{ color: d.color }}>{d.count}</strong>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Clickable Category Bar Chart */}
      <div
        className="rounded-xl border p-4 lg:col-span-7"
        style={{ backgroundColor: 'rgba(15, 3, 4, 0.78)', borderColor: 'var(--border)' }}
      >
        <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[9.5px] tracking-[0.15em] uppercase">
          <span style={{ color: 'var(--sage-bright)' }}>
            {lang === 'id' ? 'Klik Batang untuk Filter Kategori' : 'Click Any Bar to Filter Category'}
          </span>
          {activeCat !== 'All' && (
            <button
              type="button"
              onClick={() => onSelectCat('All')}
              className="rounded border px-2 py-0.5 cursor-pointer"
              style={{ borderColor: 'var(--gold-ring)', color: 'var(--gold-bright)' }}
            >
              Reset ({total})
            </button>
          )}
        </div>

        <div className="space-y-2.5">
          {catData.map((c) => {
            const active = activeCat === c.label
            const pct = Math.round((c.count / maxCat) * 100)
            return (
              <button
                key={c.label}
                type="button"
                onClick={() => onSelectCat(active ? 'All' : c.label)}
                className="group block w-full text-left cursor-pointer"
              >
                <div className="mb-1 flex items-center justify-between font-mono text-[10.5px]">
                  <span style={{ color: active ? 'var(--gold-bright)' : 'var(--ink)' }}>
                    {c.label}
                  </span>
                  <span className="tabular" style={{ color: active ? 'var(--sage-bright)' : 'var(--muted)' }}>
                    {c.count} vectors ({Math.round((c.count / total) * 100)}%)
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full" style={{ backgroundColor: 'rgba(200, 174, 116, 0.1)' }}>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.55, ease: EASE_FLOW }}
                    className="h-full rounded-full"
                    style={{
                      width: `${pct}%`,
                      transformOrigin: 'left',
                      background: active
                        ? 'linear-gradient(90deg, #e6d19e, #9bc0a7)'
                        : 'linear-gradient(90deg, rgba(200, 174, 116, 0.65), rgba(126, 168, 140, 0.72))',
                    }}
                  />
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   3. SECTION II — WAF / Origin / Encoder Coverage Radar + Technique Bars
   ============================================================================ */

export function WafDefenseRadarChart({ lang }: { lang: Lang }) {
  const encoderNums = PAYLOAD_ENCODERS.map((e) => ({
    name: e.name.replace(' Encoder', ''),
    val: parseInt(e.count, 10) || 0,
    detail: e.count,
  }))
  const totalEnc = encoderNums.reduce((acc, x) => acc + x.val, 0)
  const maxEnc = Math.max(...encoderNums.map((x) => x.val))

  const axes = [
    { label: 'WAF Fingerprints', value: WAF_FINGERPRINT_VENDORS.length, max: 20, color: '#e6d19e' },
    { label: 'Hygiene Cleaners', value: WAF_HYGIENE_VENDORS.length, max: 20, color: '#9bc0a7' },
    { label: 'Origin OSINT', value: ORIGIN_HUNTER_METHODS.length, max: 20, color: '#e6d19e' },
    { label: 'Encoder Techs', value: totalEnc, max: 50, color: '#9bc0a7' },
  ]

  const cx = 130
  const cy = 108
  const maxR = 60
  const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI]
  const pts = axes.map((a, i) => {
    const r = (a.value / a.max) * maxR
    return {
      x: cx + Math.cos(angles[i]) * r,
      y: cy + Math.sin(angles[i]) * r,
      lx: cx + Math.cos(angles[i]) * (maxR + 18),
      ly: cy + Math.sin(angles[i]) * (maxR + 18),
      ...a,
    }
  })

  return (
    <div className="mb-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div
        className="flex flex-col items-center justify-center rounded-xl border p-4 lg:col-span-5"
        style={{ backgroundColor: 'rgba(15, 3, 4, 0.78)', borderColor: 'var(--border)' }}
      >
        <div className="mb-1 w-full font-mono text-[9.5px] tracking-[0.15em] uppercase" style={{ color: 'var(--gold-bright)' }}>
          {lang === 'id' ? 'Radar Cakupan Evasion & Recon' : 'Evasion & Recon Coverage Radar'}
        </div>
        <svg viewBox="0 0 260 218" className="h-auto w-full max-w-[300px]" role="img" aria-label="WAF evasion and origin hunting radar chart">
          <defs>
            <linearGradient id="waf-sweep-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9bc0a7" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#9bc0a7" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Rotating radar sweep centered strictly on (cx, cy) via invisible full circle bbox */}
          <g className="radar-sweep-group">
            <circle cx={cx} cy={cy} r={maxR} fill="none" stroke="none" />
            <path
              d={`M ${cx} ${cy} L ${cx} ${cy - maxR} A ${maxR} ${maxR} 0 0 1 ${cx + maxR * 0.7} ${cy - maxR * 0.71} Z`}
              fill="url(#waf-sweep-grad)"
            />
            <line x1={cx} y1={cy} x2={cx} y2={cy - maxR} stroke="rgba(155,192,167,0.45)" strokeWidth="1" />
          </g>
          {[0.33, 0.66, 1].map((lv) => (
            <polygon
              key={lv}
              points={angles
                .map((ang) => `${cx + Math.cos(ang) * maxR * lv},${cy + Math.sin(ang) * maxR * lv}`)
                .join(' ')}
              fill="none"
              stroke="rgba(200,174,116,0.16)"
              strokeDasharray={lv < 1 ? '2 3' : undefined}
            />
          ))}
          {angles.map((ang, i) => (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={cx + Math.cos(ang) * maxR}
              y2={cy + Math.sin(ang) * maxR}
              stroke="rgba(200,174,116,0.18)"
            />
          ))}
          <motion.polygon
            points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
            fill="rgba(155, 192, 167, 0.22)"
            stroke="#e6d19e"
            strokeWidth="1.6"
            initial={{ opacity: 0, scale: 0.45 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: EASE_FLOW }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          />
          {pts.map((p, i) => (
            <g key={p.label}>
              <circle cx={p.x} cy={p.y} r="4" fill={p.color} />
              <text
                x={p.lx}
                y={p.ly + (i === 0 ? -4 : i === 2 ? 4 : 3)}
                textAnchor={i === 1 ? 'start' : i === 3 ? 'end' : 'middle'}
                fontFamily="JetBrains Mono, monospace"
                fontSize="8.5"
                fill="#beb5ab"
              >
                {p.value}
              </text>
              <text
                x={p.lx}
                y={p.ly + (i === 0 ? -14 : i === 2 ? 14 : 13)}
                textAnchor={i === 1 ? 'start' : i === 3 ? 'end' : 'middle'}
                fontFamily="JetBrains Mono, monospace"
                fontSize="7.2"
                fill={p.color}
              >
                {p.label.split(' ')[0]}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div
        className="flex flex-col justify-center rounded-xl border p-4 lg:col-span-7"
        style={{ backgroundColor: 'rgba(15, 3, 4, 0.78)', borderColor: 'var(--border)' }}
      >
        <div className="mb-3 flex items-center justify-between font-mono text-[9.5px] tracking-[0.15em] uppercase">
          <span style={{ color: 'var(--sage-bright)' }}>
            {lang === 'id' ? 'Distribusi Teknik Payload Encoder' : 'Payload Encoder Technique Distribution'}
          </span>
          <span style={{ color: 'var(--gold-bright)' }}>{totalEnc} TOTAL</span>
        </div>
        <div className="space-y-2.5">
          {encoderNums.map((e, idx) => (
            <div key={e.name}>
              <div className="mb-1 flex items-center justify-between font-mono text-[10.5px]">
                <span style={{ color: 'var(--ink)' }}>{e.name}</span>
                <span style={{ color: 'var(--gold-bright)' }}>{e.detail}</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full" style={{ backgroundColor: 'rgba(200, 174, 116, 0.1)' }}>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: idx * 0.06, ease: EASE_FLOW }}
                  className="h-full rounded-full"
                  style={{
                    width: `${Math.round((e.val / maxEnc) * 100)}%`,
                    transformOrigin: 'left',
                    background: 'linear-gradient(90deg, #c8ae74 0%, #9bc0a7 100%)',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   4. SECTION II — External Go Tools vs Python Fallback Paired Bar Graph
   ============================================================================ */

function parseSec(text: string): number {
  const m = text.match(/~?(\d+(?:\.\d+)?)s/)
  return m ? parseFloat(m[1]) : 0
}

export function GoToolsSpeedupChart({ lang }: { lang: Lang }) {
  const rows = FALLBACK_VS_GO.map((r) => ({
    ...r,
    pySec: parseSec(r.py),
    goSec: parseSec(r.go),
  }))
  const maxSec = Math.max(...rows.map((r) => r.pySec))

  return (
    <div
      className="mb-5 rounded-xl border p-4"
      style={{ backgroundColor: 'rgba(15, 3, 4, 0.78)', borderColor: 'var(--border)' }}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] tracking-[0.15em] uppercase">
        <span style={{ color: 'var(--gold-bright)' }}>
          {lang === 'id' ? 'Perbandingan Durasi: Python Fallback vs Go Binary' : 'Wall-Time Comparison: Python Fallback vs Go Binary'}
        </span>
        <span className="flex items-center gap-3 text-[9.5px]">
          <span style={{ color: 'var(--muted)' }}>■ Python</span>
          <span style={{ color: 'var(--sage-bright)' }}>■ Go Binary</span>
        </span>
      </div>

      <div className="space-y-3">
        {rows.map((r) => (
          <div key={r.task} className="grid grid-cols-1 items-center gap-2 sm:grid-cols-12">
            <div className="font-mono text-[11px] sm:col-span-3" style={{ color: 'var(--ink)' }}>
              {r.task}
            </div>
            <div className="space-y-1 sm:col-span-7">
              <div className="flex items-center gap-2">
                <div className="h-2 flex-1 overflow-hidden rounded-full" style={{ backgroundColor: 'rgba(200,174,116,0.08)' }}>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.55, ease: EASE_FLOW }}
                    className="h-full rounded-full"
                    style={{ width: `${(r.pySec / maxSec) * 100}%`, transformOrigin: 'left', backgroundColor: 'rgba(200, 174, 116, 0.45)' }}
                  />
                </div>
                <span className="w-10 text-right font-mono text-[9.5px] tabular" style={{ color: 'var(--muted)' }}>
                  {r.pySec}s
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 flex-1 overflow-hidden rounded-full" style={{ backgroundColor: 'rgba(126,168,140,0.08)' }}>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.65, delay: 0.1, ease: EASE_FLOW }}
                    className="h-full rounded-full"
                    style={{ width: `${(r.goSec / maxSec) * 100}%`, transformOrigin: 'left', backgroundColor: '#9bc0a7' }}
                  />
                </div>
                <span className="w-10 text-right font-mono text-[9.5px] tabular" style={{ color: 'var(--sage-bright)' }}>
                  {r.goSec}s
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between font-mono text-[10.5px] sm:col-span-2 sm:justify-end sm:gap-2">
              <span className="font-semibold" style={{ color: 'var(--gold-bright)' }}>{r.speedup}</span>
              <span className="text-[9.5px] sm:hidden" style={{ color: 'var(--muted)' }}>{r.coverage}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================================
   5. SECTION III — Interactive 15-Benchmark Speedup Lollipop/Bar Chart
   ============================================================================ */

export function BenchmarkSpeedupChart({ lang }: { lang: Lang }) {
  const [filter, setFilter] = useState<'all' | 'v044' | 'hardening'>('all')
  const [selectedId, setSelectedId] = useState<string>(MICRO_BENCHMARKS[0].id)

  const items = useMemo(
    () =>
      (filter === 'all'
        ? MICRO_BENCHMARKS
        : MICRO_BENCHMARKS.filter((b) => b.category === filter)
      )
        .slice()
        .sort((a, b) => b.speedup - a.speedup),
    [filter]
  )

  const active = items.find((x) => x.id === selectedId) ?? items[0]
  const maxVal = Math.max(...items.map((i) => i.speedup))

  return (
    <div className="crest-frame overflow-hidden rounded-xl p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b pb-3" style={{ borderColor: 'var(--border)' }}>
        <div>
          <div className="font-mono text-[10px] tracking-[0.15em] uppercase" style={{ color: 'var(--gold-bright)' }}>
            {lang === 'id' ? 'Grafik Speedup Native (Python → Rust / Go / orjson)' : 'Native Speedup Chart (Python → Rust / Go / orjson)'}
          </div>
          <div className="mt-0.5 font-mono text-[10px]" style={{ color: 'var(--muted)' }}>
            {lang === 'id' ? 'Klik/sorot batang untuk inspeksi latensi & paritas eksak' : 'Click or hover any bar to inspect exact latency & parity'}
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all' as const, label: `All (${MICRO_BENCHMARKS.length})` },
              { id: 'v044' as const, label: 'v0.4.4 Core (9)' },
              { id: 'hardening' as const, label: 'Hardening (6)' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className="rounded border px-2.5 py-1 font-mono text-[10px] cursor-pointer"
              style={{
                backgroundColor: filter === f.id ? 'var(--gold-soft)' : 'transparent',
                borderColor: filter === f.id ? 'var(--gold-ring)' : 'var(--border)',
                color: filter === f.id ? 'var(--gold-bright)' : 'var(--muted)',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Detail Callout Strip */}
      {active && (
        <div
          className="mb-4 grid grid-cols-2 gap-3 rounded-lg border p-3 sm:grid-cols-4"
          style={{ backgroundColor: 'rgba(15, 3, 4, 0.85)', borderColor: 'var(--gold-ring)' }}
        >
          <div className="col-span-2 sm:col-span-2">
            <div className="font-mono text-[9.5px] uppercase" style={{ color: active.engine === 'Rust' ? 'var(--gold-bright)' : 'var(--sage-bright)' }}>
              {active.engine} · {active.workload}
            </div>
            <div className="mt-0.5 text-[13px] font-semibold" style={{ color: 'var(--ink)' }}>
              {active.name[lang]}
            </div>
            <div className="mt-0.5 font-mono text-[10px]" style={{ color: 'var(--ink-2)' }}>
              {active.parityNote[lang]}
            </div>
          </div>
          <div>
            <div className="font-mono text-[9px] uppercase" style={{ color: 'var(--muted)' }}>PYTHON → NATIVE</div>
            <div className="mt-1 font-mono text-[12.5px] tabular" style={{ color: 'var(--ink)' }}>
              {active.pythonMs.toFixed(1)}ms → <span style={{ color: 'var(--sage-bright)' }}>{active.nativeMs.toFixed(2)}ms</span>
            </div>
          </div>
          <div className="text-right sm:text-right">
            <div className="font-mono text-[9px] uppercase" style={{ color: 'var(--muted)' }}>SPEEDUP</div>
            <div className="mt-0.5 font-mono text-[20px] font-bold tabular" style={{ color: 'var(--gold-bright)' }}>
              {active.speedupLabel}
            </div>
          </div>
        </div>
      )}

      {/* Horizontal Sorted Bar Graph */}
      <div className="space-y-2">
        {items.map((b, idx) => {
          const isSel = b.id === active?.id
          const pct = Math.max(4, (b.speedup / maxVal) * 100)
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedId(b.id)}
              onMouseEnter={() => setSelectedId(b.id)}
              className="grid w-full grid-cols-12 items-center gap-2 rounded-md px-2 py-1 text-left transition-colors cursor-pointer"
              style={{ backgroundColor: isSel ? 'rgba(200, 174, 116, 0.09)' : 'transparent' }}
            >
              <span className="col-span-5 truncate font-mono text-[10.5px] sm:col-span-4" style={{ color: isSel ? 'var(--ink)' : 'var(--ink-2)' }}>
                {b.name[lang].replace(/\s*\(.*?\)\s*/g, '')}
              </span>
              <div className="col-span-5 sm:col-span-6">
                <div className="h-3 overflow-hidden rounded-full" style={{ backgroundColor: 'rgba(200, 174, 116, 0.08)' }}>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.52, delay: Math.min(idx * 0.03, 0.35), ease: EASE_FLOW }}
                    className="h-full rounded-full"
                    style={{
                      width: `${pct}%`,
                      transformOrigin: 'left',
                      background:
                        b.engine === 'Rust'
                          ? 'linear-gradient(90deg, rgba(200,174,116,0.75) 0%, #e6d19e 100%)'
                          : 'linear-gradient(90deg, rgba(126,168,140,0.75) 0%, #9bc0a7 100%)',
                    }}
                  />
                </div>
              </div>
              <span
                className="col-span-2 text-right font-mono text-[10.5px] font-semibold tabular"
                style={{ color: b.engine === 'Rust' ? 'var(--gold-bright)' : 'var(--sage-bright)' }}
              >
                {b.speedup.toFixed(1)}×
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

/* ============================================================================
   6. SECTION III — Adaptive 429 Rate-Limit Recovery Area Graph
   ============================================================================ */

export function RateLimitRecoveryChart({ lang }: { lang: Lang }) {
  const [hoverIdx, setHoverIdx] = useState<number>(5) // default highlight HTTP 429 point
  const W = 540
  const H = 200
  const padL = 38
  const padR = 16
  const padT = 18
  const padB = 28
  const maxRps = 200

  const pts = RATE_LIMIT_CURVE.map((d, i) => ({
    ...d,
    x: padL + (i / (RATE_LIMIT_CURVE.length - 1)) * (W - padL - padR),
    y: padT + (1 - d.rps / maxRps) * (H - padT - padB),
  }))

  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
  const areaPath = `${linePath} L ${pts[pts.length - 1].x} ${H - padB} L ${pts[0].x} ${H - padB} Z`
  const activePt = pts[hoverIdx]

  return (
    <div className="crest-frame rounded-xl p-4 sm:p-5">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] uppercase">
        <span style={{ color: 'var(--gold-bright)' }}>
          {lang === 'id' ? 'Kurva Pemulihan HTTP 429 Adaptif' : 'Adaptive HTTP 429 Recovery Curve'}
        </span>
        <span style={{ color: '#e79aa0' }}>● 50% CUT + JITTER</span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="Adaptive HTTP 429 rate-limit recovery chart">
        <defs>
          <linearGradient id="rl-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#9bc0a7" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#0f0304" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines */}
        {[0, 50, 100, 150, 200].map((v) => {
          const y = padT + (1 - v / maxRps) * (H - padT - padB)
          return (
            <g key={v}>
              <line x1={padL} y1={y} x2={W - padR} y2={y} stroke="rgba(200,174,116,0.12)" strokeDasharray={v === 0 ? undefined : '2 4'} />
              <text x={padL - 6} y={y + 3} textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#8a7f75">
                {v}
              </text>
            </g>
          )
        })}

        {/* Shaded Backoff Window (50s -> 70s) */}
        <rect
          x={pts[5].x}
          y={padT}
          width={pts[7].x - pts[5].x}
          height={H - padT - padB}
          fill="rgba(212, 116, 122, 0.1)"
        />
        <line x1={pts[5].x} y1={padT} x2={pts[5].x} y2={H - padB} stroke="rgba(212, 116, 122, 0.55)" strokeDasharray="3 3" />
        <text x={pts[5].x + 4} y={padT + 10} fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#e79aa0">
          HTTP 429
        </text>

        <motion.path
          d={areaPath}
          fill="url(#rl-area)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.2 }}
        />
        <motion.path
          d={linePath}
          fill="none"
          stroke="#9bc0a7"
          strokeWidth="2.2"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.05, ease: EASE_FLOW }}
        />

        {pts.map((p, i) => {
          const isSel = i === hoverIdx
          const dotColor = p.phase === 'hit429' ? '#d4747a' : p.phase === 'backoff' ? '#e6d19e' : '#9bc0a7'
          return (
            <g
              key={p.time}
              className="cursor-pointer"
              onMouseEnter={() => setHoverIdx(i)}
              onClick={() => setHoverIdx(i)}
            >
              <circle cx={p.x} cy={p.y} r="10" fill="transparent" />
              {p.phase === 'hit429' && (
                <circle cx={p.x} cy={p.y} r="8" fill="#d4747a" className="beacon-ring" />
              )}
              {isSel && <circle cx={p.x} cy={p.y} r="7" fill="none" stroke={dotColor} strokeWidth="1.2" opacity="0.7" />}
              <circle cx={p.x} cy={p.y} r={isSel ? 4.2 : 3} fill={dotColor} />
              <text x={p.x} y={H - 10} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill={isSel ? '#e6d19e' : '#8a7f75'}>
                {p.time}
              </text>
            </g>
          )
        })}
      </svg>

      <div
        className="mt-2 flex items-center justify-between gap-2 rounded-md border px-3 py-2 font-mono text-[10.5px]"
        style={{ backgroundColor: 'rgba(15, 3, 4, 0.78)', borderColor: 'var(--border)' }}
      >
        <span style={{ color: 'var(--ink-2)' }}>
          <strong style={{ color: 'var(--gold-bright)' }}>{activePt.time}</strong> · {activePt.note[lang]}
        </span>
        <span className="shrink-0 font-semibold tabular" style={{ color: 'var(--sage-bright)' }}>
          {activePt.rps} RPS
        </span>
      </div>
    </div>
  )
}

/* ============================================================================
   7. SECTION III — Mode 1–7 Throughput / RAM / CPU Chart
   ============================================================================ */

export function ModePerfDualChart({ lang }: { lang: Lang }) {
  const [metric, setMetric] = useState<'rps' | 'mem' | 'cpu'>('rps')
  const maxVal =
    metric === 'rps'
      ? Math.max(...MODE_PERFORMANCE.map((m) => m.peakRps))
      : metric === 'mem'
        ? Math.max(...MODE_PERFORMANCE.map((m) => m.memoryMb))
        : 100

  return (
    <div className="crest-frame rounded-xl p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: 'var(--gold-bright)' }}>
          {lang === 'id' ? 'Profil Mode 1–7 (RPS / RAM / CPU)' : 'Mode 1–7 Profile (RPS / RAM / CPU)'}
        </span>
        <div className="flex gap-1">
          {(
            [
              { id: 'rps' as const, label: 'RPS' },
              { id: 'mem' as const, label: 'RAM MB' },
              { id: 'cpu' as const, label: 'CPU %' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMetric(tab.id)}
              className="rounded border px-2 py-0.5 font-mono text-[9.5px] cursor-pointer"
              style={{
                backgroundColor: metric === tab.id ? 'var(--sage-soft)' : 'transparent',
                borderColor: metric === tab.id ? 'var(--sage-ring)' : 'var(--border)',
                color: metric === tab.id ? 'var(--sage-bright)' : 'var(--muted)',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        {MODE_PERFORMANCE.map((mp) => {
          const val = metric === 'rps' ? mp.peakRps : metric === 'mem' ? mp.memoryMb : mp.cpuPct
          const avgVal = metric === 'rps' ? mp.avgRps : 0
          return (
            <div key={mp.flag} className="grid grid-cols-12 items-center gap-2 font-mono text-[10.5px]">
              <span className="col-span-4 truncate" style={{ color: 'var(--ink)' }}>
                {mp.mode}
              </span>
              <div className="col-span-5">
                <div className="relative h-2.5 overflow-hidden rounded-full" style={{ backgroundColor: 'rgba(200, 174, 116, 0.09)' }}>
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${(val / maxVal) * 100}%`,
                      background:
                        metric === 'mem'
                          ? 'linear-gradient(90deg, rgba(200,174,116,0.7), #e6d19e)'
                          : metric === 'cpu'
                            ? 'linear-gradient(90deg, #7ea88c, #d4747a)'
                            : 'rgba(200, 174, 116, 0.42)',
                    }}
                  />
                  {metric === 'rps' && (
                    <div
                      className="absolute inset-y-0 left-0 rounded-full transition-all duration-300"
                      style={{ width: `${(avgVal / maxVal) * 100}%`, backgroundColor: '#9bc0a7' }}
                    />
                  )}
                </div>
              </div>
              <span className="col-span-3 text-right tabular text-[10px]" style={{ color: 'var(--sage-bright)' }}>
                {metric === 'rps' ? `${mp.avgRps}/${mp.peakRps}` : metric === 'mem' ? `${mp.memoryMb} MB` : `${mp.cpuPct}%`}
              </span>
            </div>
          )
        })}
      </div>

      <div className="mt-3 flex items-center justify-between font-mono text-[9.5px]" style={{ color: 'var(--muted)' }}>
        <span>
          {metric === 'rps' ? (
            <>
              <span style={{ color: '#9bc0a7' }}>■</span> Avg RPS{' '}
              <span className="ml-2" style={{ color: 'rgba(200, 174, 116, 0.7)' }}>■</span> Peak RPS
            </>
          ) : metric === 'mem' ? (
            'Estimated RSS peak per mode'
          ) : (
            'Estimated peak CPU allocation'
          )}
        </span>
        <span>7 profiles</span>
      </div>
    </div>
  )
}

/* ============================================================================
   8. SECTION III — Memory Footprint Dumbbell Range Graph
   ============================================================================ */

export function MemoryDumbbellChart({ lang }: { lang: Lang }) {
  const maxMb = 420
  return (
    <div className="crest-frame rounded-xl p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] uppercase">
        <span style={{ color: 'var(--sage-bright)' }}>
          {lang === 'id' ? 'Footprint Memori per Subsistem (Idle → Active → Peak)' : 'Subsystem Memory Range (Idle → Active → Peak)'}
        </span>
        <span style={{ color: 'var(--muted)' }}>0 – 420 MB</span>
      </div>

      <div className="space-y-3">
        {MEMORY_PROFILE.map((m) => {
          const leftPct = (m.idleMb / maxMb) * 100
          const midPct = (m.activeMb / maxMb) * 100
          const rightPct = (m.peakMb / maxMb) * 100
          return (
            <div key={m.component} className="grid grid-cols-12 items-center gap-2 font-mono text-[10.5px]">
              <span className="col-span-5 truncate sm:col-span-4" style={{ color: 'var(--ink)' }}>
                {m.component}
              </span>
              <div className="relative col-span-5 h-5 sm:col-span-6">
                <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2" style={{ backgroundColor: 'rgba(200,174,116,0.16)' }} />
                <div
                  className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full"
                  style={{
                    left: `${leftPct}%`,
                    width: `${Math.max(1.5, rightPct - leftPct)}%`,
                    background: 'linear-gradient(90deg, rgba(155,192,167,0.45), rgba(230,209,158,0.85))',
                  }}
                />
                <span
                  className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
                  style={{ left: `${leftPct}%`, backgroundColor: '#190506', borderColor: '#8a7f75' }}
                />
                <span
                  className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{ left: `${midPct}%`, backgroundColor: '#9bc0a7' }}
                />
                <span
                  className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{ left: `${rightPct}%`, backgroundColor: '#e6d19e' }}
                />
              </div>
              <span className="col-span-2 text-right tabular text-[10px]" style={{ color: 'var(--gold-bright)' }}>
                {m.peakMb}M
              </span>
            </div>
          )
        })}
      </div>

      <div className="mt-3 flex flex-wrap gap-4 font-mono text-[9.5px]" style={{ color: 'var(--muted)' }}>
        <span>○ Idle</span>
        <span style={{ color: 'var(--sage-bright)' }}>● Active</span>
        <span style={{ color: 'var(--gold-bright)' }}>● Peak</span>
      </div>
    </div>
  )
}

/* ============================================================================
   9. SECTION III — Dynamic Scan Mode Pipeline DAG Graph
   ============================================================================ */

export function PipelineDagGraph({ mode, lang }: { mode: ScanModeSpec; lang: Lang }) {
  const [selectedStage, setSelectedStage] = useState(0)
  const stages = mode.stages
  const safeIdx = Math.min(selectedStage, stages.length - 1)
  const active = stages[safeIdx]

  const count = stages.length
  const W = 860
  const nodeW = Math.min(148, (W - 40 - (count - 1) * 26) / count)
  const gap = (W - 40 - count * nodeW) / Math.max(1, count - 1)

  return (
    <div className="space-y-3">
      <div
        className="overflow-x-auto rounded-xl border p-3 sm:p-4 no-scrollbar"
        style={{ backgroundColor: 'rgba(15, 3, 4, 0.82)', borderColor: 'var(--border)' }}
      >
        <div className="mb-2 flex items-center justify-between font-mono text-[9.5px] tracking-[0.14em] uppercase">
          <span style={{ color: 'var(--gold-bright)' }}>
            {lang === 'id' ? 'Grafik Pipeline Eksekusi (Klik Node)' : 'Execution Pipeline DAG (Click Any Node)'}
          </span>
          <span className="flex items-center gap-3 text-[9px]">
            <span style={{ color: 'var(--sage-bright)' }}>■ PARALLEL ∥</span>
            <span style={{ color: 'var(--gold-bright)' }}>┄ CONDITIONAL</span>
          </span>
        </div>

        <svg viewBox={`0 0 ${W} 118`} className="block h-auto min-w-[640px] w-full" role="img" aria-label={`${mode.name.en} pipeline DAG`}>
          <defs>
            <marker id="dag-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#c8ae74" opacity="0.8" />
            </marker>
          </defs>
          {stages.map((st, i) => {
            const x = 20 + i * (nodeW + gap)
            const nextX = x + nodeW + gap
            const isSel = i === safeIdx
            const borderCol = st.parallel ? '#9bc0a7' : st.conditional ? '#e6d19e' : '#c8ae74'
            return (
              <g key={st.name}>
                {i < count - 1 && (
                  <line
                    x1={x + nodeW}
                    y1={56}
                    x2={nextX - 4}
                    y2={56}
                    stroke="#c8ae74"
                    strokeOpacity="0.72"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    className="flow-dash"
                    markerEnd="url(#dag-arrow)"
                  />
                )}
                <g
                  className="cursor-pointer"
                  onClick={() => setSelectedStage(i)}
                >
                  <rect
                    x={x}
                    y={16}
                    width={nodeW}
                    height={80}
                    rx="10"
                    fill={
                      isSel
                        ? 'rgba(200, 174, 116, 0.16)'
                        : st.parallel
                          ? 'rgba(126, 168, 140, 0.08)'
                          : 'rgba(24, 6, 8, 0.92)'
                    }
                    stroke={borderCol}
                    strokeWidth={isSel ? '1.8' : '1'}
                    strokeDasharray={st.conditional ? '5 3' : undefined}
                  />
                  <text
                    x={x + 12}
                    y={36}
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="9.5"
                    fontWeight="700"
                    fill={borderCol}
                  >
                    0{i + 1} {st.parallel ? '∥ PARALLEL' : st.conditional ? `IF ${st.conditional.toUpperCase()}` : 'STAGE'}
                  </text>
                  <text
                    x={x + 12}
                    y={58}
                    fontFamily="Inter, sans-serif"
                    fontSize="11"
                    fontWeight="600"
                    fill="#f4efe8"
                  >
                    {st.name.length > 18 ? `${st.name.slice(0, 17)}…` : st.name}
                  </text>
                  <text
                    x={x + 12}
                    y={78}
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="8.5"
                    fill="#beb5ab"
                  >
                    {st.detail[lang].slice(0, 22)}…
                  </text>
                </g>
              </g>
            )
          })}
        </svg>
      </div>

      {/* Focused Detail Readout */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${mode.id}-${safeIdx}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease: EASE_FLOW }}
          className="rounded-xl border p-4"
          style={{ backgroundColor: 'rgba(23, 6, 8, 0.88)', borderColor: 'var(--gold-ring)' }}
        >
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px]">
            <span style={{ color: 'var(--gold-bright)' }}>STAGE 0{safeIdx + 1}</span>
            <span style={{ color: 'var(--ink)' }} className="font-semibold">{active.name}</span>
            {active.parallel && (
              <span className="rounded border px-1.5 py-0.5 text-[9px] uppercase" style={{ borderColor: 'var(--sage-ring)', color: 'var(--sage-bright)' }}>
                PARALLEL
              </span>
            )}
            {active.conditional && (
              <span className="rounded border px-1.5 py-0.5 text-[9px] uppercase" style={{ borderColor: 'var(--gold-ring)', color: 'var(--gold-bright)' }}>
                IF {active.conditional}
              </span>
            )}
          </div>
          <p className="mt-2 text-[13px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>
            {active.detail[lang]}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/* ============================================================================
   10. SECTION III — Tri-Engine Architecture Topology SVG
   ============================================================================ */

export function TriEngineArchGraph({ lang }: { lang: Lang }) {
  return (
    <div className="crest-frame mb-5 overflow-x-auto rounded-xl p-4 sm:p-5 no-scrollbar">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] uppercase">
        <span style={{ color: 'var(--gold-bright)' }}>
          {lang === 'id' ? 'Topologi Komunikasi Tri-Engine Native' : 'Tri-Engine Native Communication Topology'}
        </span>
        <span style={{ color: 'var(--sage-bright)' }}>100% Pure-Python Parity Fallback</span>
      </div>

      <svg viewBox="0 0 880 180" className="block h-auto min-w-[660px] w-full" role="img" aria-label="Tri-Engine architecture topology diagram">
        <defs>
          <marker id="te-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#9bc0a7" />
          </marker>
        </defs>

        {/* Connectors with live traveling dashes */}
        <line x1="230" y1="86" x2="360" y2="50" stroke="#e6d19e" strokeWidth="1.4" strokeDasharray="4 4" className="flow-dash" markerEnd="url(#te-arrow)" />
        <line x1="230" y1="94" x2="360" y2="132" stroke="#9bc0a7" strokeWidth="1.4" strokeDasharray="4 4" className="flow-dash" markerEnd="url(#te-arrow)" />
        <line x1="598" y1="50" x2="648" y2="50" stroke="#e6d19e" strokeWidth="1.2" strokeDasharray="4 4" className="flow-dash-slow" markerEnd="url(#te-arrow)" />
        <line x1="598" y1="132" x2="648" y2="132" stroke="#9bc0a7" strokeWidth="1.2" strokeDasharray="4 4" className="flow-dash-slow" markerEnd="url(#te-arrow)" />

        {/* Connector Pill Labels (zero arrow collision) */}
        <g transform="translate(242, 42)">
          <rect width="106" height="19" rx="5" fill="#120406" stroke="rgba(230,209,158,0.4)" strokeWidth="0.9" />
          <text x="53" y="13" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#e6d19e">
            PyO3 FFI (41 fns)
          </text>
        </g>
        <g transform="translate(242, 120)">
          <rect width="106" height="19" rx="5" fill="#120406" stroke="rgba(155,192,167,0.4)" strokeWidth="0.9" />
          <text x="53" y="13" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#9bc0a7">
            UDS / TCP Proto v5
          </text>
        </g>

        {/* Center Brain: Python 3.15+ */}
        <g transform="translate(18, 42)">
          <rect width="212" height="96" rx="12" fill="rgba(200,174,116,0.12)" stroke="#e6d19e" strokeWidth="1.4" />
          <text x="14" y="25" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#e6d19e">BRAIN · ORCHESTRATOR</text>
          <text x="14" y="48" fontFamily="Instrument Serif, serif" fontSize="20" fill="#f4efe8">Python 3.15+ AsyncIO</text>
          <text x="14" y="68" fontFamily="JetBrains Mono, monospace" fontSize="8.3" fill="#beb5ab">PEP 810 · 814 · 784 · 750 · 734 · 799</text>
          <text x="14" y="83" fontFamily="JetBrains Mono, monospace" fontSize="8.3" fill="#9bc0a7">ScopeGuard · ScanPolicy · TUI</text>
        </g>

        {/* Rust snipe-rs */}
        <g transform="translate(366, 16)">
          <rect width="232" height="68" rx="10" fill="rgba(24,6,8,0.92)" stroke="#c8ae74" strokeWidth="1.2" />
          <text x="14" y="22" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#e6d19e">MUSCLE · RUST ABI3</text>
          <text x="14" y="42" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="700" fill="#f4efe8">snipe-rs (12 features)</text>
          <text x="14" y="57" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#beb5ab">73.6× Taint · 59.9× SIMD · 37.8× SimHash</text>
        </g>

        {/* Go verdamt-engine */}
        <g transform="translate(366, 98)">
          <rect width="232" height="68" rx="10" fill="rgba(24,6,8,0.92)" stroke="#9bc0a7" strokeWidth="1.2" />
          <text x="14" y="22" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#9bc0a7">TRANSPORT · GO DAEMON</text>
          <text x="14" y="42" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="700" fill="#f4efe8">verdamt-engine (0 dep)</text>
          <text x="14" y="57" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#beb5ab">60→2 TCP Pooled (−96.7%) · 429 Breaker</text>
        </g>

        {/* Right Targets: WAL Graph + Chromium */}
        <g transform="translate(654, 16)">
          <rect width="208" height="68" rx="10" fill="rgba(15,3,4,0.85)" stroke="rgba(200,174,116,0.4)" />
          <text x="14" y="22" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#e6d19e">STATE &amp; EVIDENCE</text>
          <text x="14" y="42" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="700" fill="#f4efe8">SQLite WAL v3 + Zstd</text>
          <text x="14" y="57" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#beb5ab">7 Rules · SARIF v2.1.0 · PDF</text>
        </g>

        <g transform="translate(654, 98)">
          <rect width="208" height="68" rx="10" fill="rgba(15,3,4,0.85)" stroke="rgba(155,192,167,0.4)" />
          <text x="14" y="22" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#9bc0a7">RUNTIME &amp; BINARIES</text>
          <text x="14" y="42" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="700" fill="#f4efe8">Chromium + 10 Go Tools</text>
          <text x="14" y="57" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#beb5ab">Nuclei · Katana · Naabu · ffuf</text>
        </g>
      </svg>
    </div>
  )
}

/* ============================================================================
   11. SECTION IV — Doctor 21/21 Health Ring & Category Breakdown
   ============================================================================ */

export function DoctorHealthChart({
  lang,
  activeCat,
  onSelectCat,
}: {
  lang: Lang
  activeCat: 'All' | DoctorCheckItem['category']
  onSelectCat: (cat: 'All' | DoctorCheckItem['category']) => void
}) {
  const cats = useMemo(() => {
    const map = new Map<DoctorCheckItem['category'], number>()
    for (const c of DOCTOR_CHECKS) map.set(c.category, (map.get(c.category) ?? 0) + 1)
    return Array.from(map.entries()).map(([name, count]) => ({ name, count }))
  }, [])

  const total = DOCTOR_CHECKS.length
  const maxC = Math.max(...cats.map((c) => c.count))

  return (
    <div
      className="grid grid-cols-1 gap-4 rounded-xl border p-4 lg:grid-cols-12"
      style={{ backgroundColor: 'rgba(15, 3, 4, 0.78)', borderColor: 'var(--border)' }}
    >
      <div className="flex items-center gap-4 lg:col-span-4">
        <svg viewBox="0 0 96 96" className="h-[88px] w-[88px] shrink-0" role="img" aria-label="Doctor readiness 21 of 21 pass">
          <circle cx="48" cy="48" r="36" fill="none" stroke="rgba(155,192,167,0.18)" strokeWidth="9" />
          <motion.circle
            cx="48"
            cy="48"
            r="36"
            fill="none"
            stroke="#9bc0a7"
            strokeWidth="9"
            strokeLinecap="round"
            transform="rotate(-90 48 48)"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.95, ease: EASE_FLOW }}
          />
          <text x="48" y="46" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="15" fontWeight="700" fill="#f4efe8">
            {total}/{total}
          </text>
          <text x="48" y="60" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#9bc0a7">
            READY
          </text>
        </svg>
        <div>
          <div className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: 'var(--sage-bright)' }}>
            antares --doctor
          </div>
          <div className="mt-1 text-[13px] font-medium" style={{ color: 'var(--ink)' }}>
            {lang === 'id' ? 'Zero-Network Pre-Flight' : 'Zero-Network Pre-Flight'}
          </div>
          <div className="mt-0.5 font-mono text-[10px]" style={{ color: 'var(--muted)' }}>
            {lang === 'id' ? 'Klik batang kategori untuk filter' : 'Click a bar to filter checks'}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-8">
        {cats.map((c) => {
          const isSel = activeCat === c.name
          return (
            <button
              key={c.name}
              type="button"
              onClick={() => onSelectCat(isSel ? 'All' : c.name)}
              className="rounded-md px-2 py-1 text-left transition-colors cursor-pointer"
              style={{ backgroundColor: isSel ? 'rgba(155,192,167,0.1)' : 'transparent' }}
            >
              <div className="mb-1 flex items-center justify-between font-mono text-[10px]">
                <span style={{ color: isSel ? 'var(--sage-bright)' : 'var(--ink-2)' }}>{c.name}</span>
                <span className="tabular" style={{ color: 'var(--gold-bright)' }}>{c.count}/{c.count}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full" style={{ backgroundColor: 'rgba(200,174,116,0.1)' }}>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: EASE_FLOW }}
                  className="h-full rounded-full"
                  style={{ width: `${(c.count / maxC) * 100}%`, transformOrigin: 'left', backgroundColor: isSel ? '#e6d19e' : '#9bc0a7' }}
                />
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

/* ============================================================================
   12. SECTION IV — CLI Flags Category Bar Graph (Interactive Filter)
   ============================================================================ */

export function FlagCategoryChart({
  activeCat,
  onSelectCat,
  lang,
}: {
  activeCat: 'All' | CliFlagDef['category']
  onSelectCat: (cat: 'All' | CliFlagDef['category']) => void
  lang: Lang
}) {
  const counts = useMemo(() => {
    const map = new Map<CliFlagDef['category'], number>()
    for (const f of CLI_FLAGS) map.set(f.category, (map.get(f.category) ?? 0) + 1)
    return Array.from(map.entries()).map(([cat, count]) => ({ cat, count }))
  }, [])
  const maxC = Math.max(...counts.map((c) => c.count))

  return (
    <div
      className="border-b px-4 py-3.5 sm:px-6"
      style={{ backgroundColor: 'rgba(15, 3, 4, 0.72)', borderColor: 'var(--border)' }}
    >
      <div className="mb-2.5 flex items-center justify-between font-mono text-[9.5px] tracking-[0.14em] uppercase">
        <span style={{ color: 'var(--muted)' }}>
          {lang === 'id' ? 'Distribusi Flag per Kategori (Klik untuk Filter)' : 'Flags by Category (Click to Filter)'}
        </span>
        {activeCat !== 'All' && (
          <button
            type="button"
            onClick={() => onSelectCat('All')}
            className="rounded border px-2 py-0.5 cursor-pointer"
            style={{ borderColor: 'var(--gold-ring)', color: 'var(--gold-bright)' }}
          >
            All ({CLI_FLAGS.length})
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {counts.map((item) => {
          const active = activeCat === item.cat
          return (
            <button
              key={item.cat}
              type="button"
              onClick={() => onSelectCat(active ? 'All' : item.cat)}
              className="rounded-md border px-2.5 py-2 text-left transition-colors cursor-pointer"
              style={{
                backgroundColor: active ? 'var(--sage-soft)' : 'rgba(22, 5, 7, 0.7)',
                borderColor: active ? 'var(--sage-ring)' : 'var(--border-subtle)',
              }}
            >
              <div className="mb-1 flex items-center justify-between gap-2 font-mono text-[10px]">
                <span className="truncate" style={{ color: active ? 'var(--sage-bright)' : 'var(--ink-2)' }}>
                  {item.cat}
                </span>
                <span className="shrink-0 font-semibold tabular" style={{ color: 'var(--gold-bright)' }}>
                  {item.count}
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full" style={{ backgroundColor: 'rgba(200,174,116,0.1)' }}>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: EASE_FLOW }}
                  className="h-full rounded-full"
                  style={{
                    width: `${(item.count / maxC) * 100}%`,
                    transformOrigin: 'left',
                    background: active ? '#e6d19e' : 'linear-gradient(90deg, #c8ae74, #9bc0a7)',
                  }}
                />
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
