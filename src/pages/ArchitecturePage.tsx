import { useState } from 'react'
import { Check, ChevronDown, Copy, Cpu, Globe, Lock, ShieldCheck } from 'lucide-react'
import { RevealInView, StaggerGrid, StaggerItem } from '../components/MotionPrimitives'
import { useApp } from '../context/AppContext'
import {
  ORIGIN_HUNTER_METHODS,
  PAYLOAD_ENCODERS,
  PLAYWRIGHT_MODULES,
  WAF_FINGERPRINT_VENDORS,
  WAF_HYGIENE_VENDORS,
} from '../data/attackSurface'
import { EIGHT_PILLARS, ENGINE_SPECS } from '../data/triEngine'
import { SAMPLE_EVIDENCE_JSON } from '../data/tuiDoctor'
import { pick } from '../i18n/translations'

type SubDeepDive = 'playwright' | 'waf' | 'opsec'

const OPSEC_GATES = [
  { name: 'ScopeGuard', file: 'core/policy/scope.py', noteId: 'Validasi host/domain, IPv6, & blokir CGNAT/IP internal tanpa --authorize-internal.', noteEn: 'Enforces host/domain boundaries, IPv6, & blocks internal/CGNAT ranges without --authorize-internal.' },
  { name: 'ScanPolicy Budget', file: 'core/policy/policy.py', noteId: 'Hard cap --max-requests (30K), refund akurat error/429 & cadangan verifikasi.', noteEn: 'Enforces --max-requests (30K), refunds errors/429s, and reserves Phase 4 slots.' },
  { name: 'HostRateLimiter & 429 Breaker', file: 'core/policy/host_ratelimit.py', noteId: 'Backoff eksponensial (2s→60s) khusus HTTP 429 — tidak pernah tertipu HTTP 403.', noteEn: 'Exponential backoff (2s→60s) strictly on HTTP 429 — never tripped by HTTP 403.' },
  { name: 'Fail-Closed Proxy, Tor & DoH', file: 'core/security/opsec/proxy_manager.py', noteId: 'Proxy mati langsung _FailClosedProxyClient (0 IP leak); --strict-doh melarang DNS OS.', noteEn: 'Broken proxy binds _FailClosedProxyClient (zero IP leak); --strict-doh bans OS DNS.' },
  { name: 'AuditLogger & Evidence Gate', file: 'core/verifier/_evidence_gate.py', noteId: 'Log JSONL 0600 teredaksi + bukti wajib verdamt.evidence/v1 sebelum status confirmed.', noteEn: 'Redacted 0600 JSONL logs + mandatory verdamt.evidence/v1 proof before confirmed status.' },
]

export function ArchitecturePage() {
  const { lang } = useApp()
  const [engineId, setEngineId] = useState<'python' | 'rust' | 'go'>('rust')
  const [openPillar, setOpenPillar] = useState<number>(1)
  const [deepTab, setDeepTab] = useState<SubDeepDive>('playwright')
  const [copiedBlock, setCopiedBlock] = useState<'engine' | 'evidence' | null>(null)

  const engine = ENGINE_SPECS.find((e) => e.id === engineId) ?? ENGINE_SPECS[0]

  const copySnippet = (id: 'engine' | 'evidence', text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {})
    setCopiedBlock(id)
    setTimeout(() => setCopiedBlock(null), 1600)
  }

  return (
    <div>
      {/* Soft Tinted Header */}
      <div className="hero-aura border-b" style={{ borderColor: 'var(--border)' }}>
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-22 lg:px-12">
          <header className="max-w-3xl">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              <Cpu className="h-3.5 w-3.5" />
              <span>{lang === 'id' ? 'Arsitektur Sistem' : 'System Architecture'}</span>
            </span>
            <h1 className="mt-4 text-3xl font-semibold sm:text-5xl lg:text-[54px] lg:leading-[1.08]" style={{ color: 'var(--ink)' }}>
              {lang === 'id' ? 'Tri-Engine Native & 8 Pilar Modular.' : 'Tri-Engine Native & 8 Modular Pillars.'}
            </h1>
            <p className="mt-5 text-base leading-relaxed sm:text-lg" style={{ color: 'var(--ink-2)' }}>
              {lang === 'id'
                ? 'Offload selektif berbasis data benchmark. Setiap akselerator Rust dan Go memiliki fallback pure-Python 1:1 yang identik dan terkunci di versi rilis v0.4.2.'
                : 'Benchmark-driven selective offloading. Every Rust and Go accelerator ships with an identical pure-Python fallback locked to release v0.4.2.'}
            </p>
          </header>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
        {/* Tri-Engine Selector — Spacious 2-Column Elevated Cards */}
        <section>
          <div className="seg-track inline-flex flex-wrap rounded-full p-1">
            {ENGINE_SPECS.map((item) => {
              const active = item.id === engineId
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setEngineId(item.id)}
                  className={`rounded-full px-5 py-2 text-xs font-medium transition-all cursor-pointer sm:text-[13px] ${
                    active ? 'seg-active' : ''
                  }`}
                  style={{ color: active ? 'var(--ink)' : 'var(--muted)' }}
                >
                  {item.id === 'python' ? 'Python 3.15+' : item.id === 'rust' ? 'Rust snipe-rs' : 'Go verdamt-engine'}
                </button>
              )
            })}
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-6">
              <h2 className="text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
                {engine.name}
              </h2>
              <p className="mt-1.5 font-mono text-xs" style={{ color: 'var(--accent)' }}>
                {engine.version}
              </p>
              <p className="mt-4 text-sm leading-relaxed sm:text-[15px]" style={{ color: 'var(--ink-2)' }}>
                {pick(engine.tagline, lang)}
              </p>

              <div className="mt-7 space-y-4">
                {engine.highlights.map((h) => (
                  <div key={h.codeRef} className="card-elevated rounded-2xl p-5">
                    <div className="text-sm font-semibold sm:text-[15px]" style={{ color: 'var(--ink)' }}>
                      {pick(h.title, lang)}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed sm:text-[13.5px]" style={{ color: 'var(--ink-2)' }}>
                      {pick(h.detail, lang)}
                    </p>
                    <div
                      className="mt-3 inline-flex rounded-full px-2.5 py-0.5 font-mono text-[11px]"
                      style={{ backgroundColor: 'var(--subtle)', color: 'var(--muted)' }}
                    >
                      {h.codeRef}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <div
                className="card-elevated overflow-hidden rounded-[22px] lg:sticky lg:top-24"
                style={{ backgroundColor: 'var(--code-bg)' }}
              >
                <div className="flex items-center justify-between gap-3 border-b px-5 py-3.5" style={{ borderColor: 'var(--border)' }}>
                  <span className="truncate font-mono text-[11.5px]" style={{ color: 'var(--muted)' }}>
                    {engine.codeSampleTitle}
                  </span>
                  <button
                    type="button"
                    onClick={() => copySnippet('engine', engine.codeSample)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors hover:bg-[var(--subtle)] cursor-pointer"
                    style={{ color: copiedBlock === 'engine' ? 'var(--sage)' : 'var(--ink-2)' }}
                  >
                    {copiedBlock === 'engine' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedBlock === 'engine' ? (lang === 'id' ? 'Tersalin' : 'Copied') : lang === 'id' ? 'Salin' : 'Copy'}</span>
                  </button>
                </div>
                <pre className="overflow-x-auto p-6 font-mono text-xs leading-[1.72]" style={{ color: 'var(--ink)' }}>
                  <code>{engine.codeSample}</code>
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* 8-Pillar Codebase Accordion inside Sculpted Surface */}
        <section className="mt-24 border-t pt-16" style={{ borderColor: 'var(--border)' }}>
          <RevealInView className="max-w-2xl">
            <h2 className="text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              {lang === 'id' ? 'Struktur 8 Pilar Repositori' : '8-Pillar Codebase Structure'}
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px]" style={{ color: 'var(--ink-2)' }}>
              {lang === 'id'
                ? 'Aturan emas maksimal 3 tingkat direktori dengan absolute imports di seluruh ~72.465 baris kode.'
                : 'Max 3-level directory golden rule with strict absolute imports across ~72,465 lines of code.'}
            </p>
          </RevealInView>

          <div className="card-elevated mt-10 divide-y overflow-hidden rounded-[22px]" style={{ borderColor: 'var(--border)' }}>
            {EIGHT_PILLARS.map((p, idx) => {
              const expanded = openPillar === idx
              return (
                <div key={p.dir}>
                  <button
                    type="button"
                    onClick={() => setOpenPillar(expanded ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[var(--subtle)]/55 cursor-pointer"
                  >
                    <div className="flex min-w-0 items-baseline gap-4">
                      <span
                        className="rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold"
                        style={{
                          backgroundColor: expanded ? 'var(--accent-soft)' : 'var(--subtle)',
                          color: expanded ? 'var(--accent)' : 'var(--muted)',
                        }}
                      >
                        {p.num}
                      </span>
                      <code className="text-sm font-semibold sm:text-[15px]" style={{ color: 'var(--ink)' }}>
                        {p.dir}
                      </code>
                      <span className="hidden truncate text-sm sm:inline" style={{ color: 'var(--ink-2)' }}>
                        {pick(p.title, lang)}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-4">
                      <span className="hidden font-mono text-xs md:inline" style={{ color: 'var(--muted)' }}>
                        {p.locHint}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
                        style={{ color: 'var(--muted)' }}
                      />
                    </div>
                  </button>

                  {expanded && (
                    <div className="border-t px-6 py-6 sm:pl-16" style={{ backgroundColor: 'var(--code-bg)', borderColor: 'var(--border)' }}>
                      <p className="max-w-3xl text-sm leading-relaxed sm:text-[15px]" style={{ color: 'var(--ink-2)' }}>
                        {pick(p.summary, lang)}
                      </p>
                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        {p.keyFiles.map((f) => (
                          <div key={f.path} className="rounded-xl border px-4 py-3.5" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
                            <code className="block text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                              {f.path}
                            </code>
                            <span className="mt-1 block text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
                              {pick(f.note, lang)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        {/* Segmented Deep-Dive: Playwright 10 / Multi-WAF / Fail-Closed OPSEC */}
        <section className="mt-24 border-t pt-16" style={{ borderColor: 'var(--border)' }}>
          <div className="flex flex-wrap items-center justify-between gap-5">
            <h2 className="text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              {lang === 'id' ? 'Subsistem Keamanan Inti' : 'Core Security Subsystems'}
            </h2>
            <div className="seg-track inline-flex flex-wrap rounded-full p-1">
              {(
                [
                  { id: 'playwright', label: 'Playwright (10)' },
                  { id: 'waf', label: 'WAF & Origin Intel' },
                  { id: 'opsec', label: 'OPSEC & Evidence' },
                ] as const
              ).map((t) => {
                const active = deepTab === t.id
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setDeepTab(t.id)}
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

          <div className="mt-10">
            {deepTab === 'playwright' && (
              <div>
                <p className="max-w-3xl text-sm leading-relaxed sm:text-[15px]" style={{ color: 'var(--ink-2)' }}>
                  {lang === 'id'
                    ? 'Seluruh 10 modul browser berbagi satu proses Chromium lewat SharedBrowserPool singleton (<400 MB RSS stabil) dengan isolasi context dan route policy fail-closed.'
                    : 'All 10 client-side modules share a single headless Chromium instance via SharedBrowserPool (<400 MB stable RSS) with isolated contexts and policy-gated routes.'}
                </p>
                <StaggerGrid className="mt-8 grid gap-5 sm:grid-cols-2">
                  {PLAYWRIGHT_MODULES.map((m) => (
                    <StaggerItem key={m.num}>
                      <div className="card-interactive h-full rounded-2xl p-6">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <span
                              className="flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-semibold"
                              style={{ backgroundColor: 'var(--blue-soft)', color: 'var(--blue)' }}
                            >
                              {m.num}
                            </span>
                            <span className="text-sm font-semibold sm:text-[15px]" style={{ color: 'var(--ink)' }}>
                              {m.name}
                            </span>
                          </div>
                          <Globe className="h-4 w-4 shrink-0" style={{ color: 'var(--muted)' }} />
                        </div>
                        <p className="mt-3 text-xs leading-relaxed sm:text-[13.5px]" style={{ color: 'var(--ink-2)' }}>
                          {pick(m.desc, lang)}
                        </p>
                        <code className="mt-3 block text-[11px]" style={{ color: 'var(--muted)' }}>
                          {m.file}
                        </code>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </div>
            )}

            {deepTab === 'waf' && (
              <div className="space-y-8">
                <div className="card-elevated rounded-[22px] p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                      11 Interactive WAF Challenge & URL Hygiene Vendors
                    </h3>
                    <span
                      className="rounded-full px-3 py-1 font-mono text-xs font-semibold"
                      style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      Rust 7.22×
                    </span>
                  </div>
                  <p className="mt-2 max-w-3xl text-sm sm:text-[15px]" style={{ color: 'var(--ink-2)' }}>
                    {lang === 'id'
                      ? 'Membersihkan token challenge otomatis tanpa merusak parameter aplikasi sah (mis. parameter pow Akamai hanya dibuang bila bm-verify ikut hadir).'
                      : 'Strips interactive challenge tokens automatically without harming legitimate app params (e.g., Akamai pow is removed only when paired with bm-verify).'}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {WAF_HYGIENE_VENDORS.map((v) => (
                      <span
                        key={v}
                        className="rounded-full border px-3.5 py-1.5 text-xs font-medium"
                        style={{ backgroundColor: 'var(--subtle)', borderColor: 'var(--border)', color: 'var(--ink)' }}
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="card-elevated rounded-[22px] p-7">
                    <h3 className="text-base font-semibold" style={{ color: 'var(--ink)' }}>
                      14 WAF Header Fingerprints
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {WAF_FINGERPRINT_VENDORS.map((w) => (
                        <span
                          key={w}
                          className="rounded-lg px-2.5 py-1 text-xs"
                          style={{ backgroundColor: 'var(--code-bg)', color: 'var(--ink-2)' }}
                        >
                          {w}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="card-elevated rounded-[22px] p-7">
                    <h3 className="text-base font-semibold" style={{ color: 'var(--ink)' }}>
                      17 Origin IP OSINT Sources
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {ORIGIN_HUNTER_METHODS.map((o) => (
                        <span
                          key={o}
                          className="rounded-lg px-2.5 py-1 text-xs"
                          style={{ backgroundColor: 'var(--code-bg)', color: 'var(--ink-2)' }}
                        >
                          {o}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="card-elevated rounded-[22px] p-7">
                  <h3 className="text-base font-semibold" style={{ color: 'var(--ink)' }}>
                    5 WAF Payload Encoder Families
                  </h3>
                  <div className="mt-4 divide-y" style={{ borderColor: 'var(--border)' }}>
                    {PAYLOAD_ENCODERS.map((enc) => (
                      <div key={enc.name} className="flex flex-col gap-1.5 py-3.5 sm:flex-row sm:items-baseline sm:gap-8">
                        <div className="w-52 shrink-0 text-xs font-semibold sm:text-[13.5px]" style={{ color: 'var(--ink)' }}>
                          {enc.name} <span className="font-normal" style={{ color: 'var(--accent)' }}>({enc.count})</span>
                        </div>
                        <div className="text-xs sm:text-[13.5px]" style={{ color: 'var(--ink-2)' }}>{enc.detail}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {deepTab === 'opsec' && (
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="min-w-0 space-y-4 lg:col-span-6">
                  {OPSEC_GATES.map((g, i) => (
                    <div key={g.name} className="card-elevated rounded-2xl p-5">
                      <div className="flex items-center gap-3">
                        <span
                          className="flex h-8 w-8 items-center justify-center rounded-lg"
                          style={{ backgroundColor: 'var(--sage-soft)', color: 'var(--sage)' }}
                        >
                          {i === 4 ? <ShieldCheck className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                        </span>
                        <div className="text-sm font-semibold sm:text-[15px]" style={{ color: 'var(--ink)' }}>
                          {i + 1}. {g.name}
                        </div>
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed sm:text-[13.5px]" style={{ color: 'var(--ink-2)' }}>
                        {lang === 'id' ? g.noteId : g.noteEn}
                      </p>
                      <code className="mt-2 block text-[11px]" style={{ color: 'var(--muted)' }}>
                        {g.file}
                      </code>
                    </div>
                  ))}
                </div>

                <div className="min-w-0 lg:col-span-6">
                  <div
                    className="card-elevated overflow-hidden rounded-[22px] lg:sticky lg:top-24"
                    style={{ backgroundColor: 'var(--code-bg)' }}
                  >
                    <div className="flex items-center justify-between gap-3 border-b px-5 py-3.5" style={{ borderColor: 'var(--border)' }}>
                      <span className="truncate font-mono text-[11.5px]" style={{ color: 'var(--muted)' }}>
                        verdamt.evidence/v1 — Auto-Redacted Proof Schema
                      </span>
                      <button
                        type="button"
                        onClick={() => copySnippet('evidence', SAMPLE_EVIDENCE_JSON)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors hover:bg-[var(--subtle)] cursor-pointer"
                        style={{ color: copiedBlock === 'evidence' ? 'var(--sage)' : 'var(--ink-2)' }}
                      >
                        {copiedBlock === 'evidence' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copiedBlock === 'evidence' ? (lang === 'id' ? 'Tersalin' : 'Copied') : lang === 'id' ? 'Salin' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="overflow-x-auto p-6 font-mono text-xs leading-[1.68]" style={{ color: 'var(--ink)' }}>
                      <code>{SAMPLE_EVIDENCE_JSON}</code>
                    </pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
