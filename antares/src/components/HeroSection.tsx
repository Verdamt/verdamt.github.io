import { useState } from 'react'
import { ArrowDown, ArrowUpRight, ShieldCheck, Sparkles, Terminal } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { GITHUB_PROFILE_URL, WORKSPACE_VERSION } from '../i18n/translations'
import { CornerTicks } from './MotionPrimitives'
import { ScorpiusReticleBackground } from './ScorpiusReticleBackground'

type PlateTab = 'crest' | 'cockpit'

const HERO_KPIS = [
  { val: '73.60×', label: 'RUST TAINT', sub: '37.84× SimHash', tone: 'sage' as const },
  { val: '−96.7%', label: 'GO TCP CHURN', sub: 'Proto v5 Pooled', tone: 'sage' as const },
  { val: '1,808+', label: 'UNIT TESTS', sub: '140 files · ≥85%', tone: 'gold' as const },
  { val: '104 / 105', label: 'CVSS · OWASP', sub: 'v3.1 & Top 10', tone: 'gold' as const },
]

const HERO_TICKER = [
  { metric: 'Python 3.15+', label: 'AsyncIO Core · 6 Native PEPs', tone: 'gold' as const },
  { metric: '73.60×', label: 'Rust snipe-rs DOM-XSS Taint', tone: 'sage' as const },
  { metric: '59.9×', label: 'Clean HTML SIMD Secret Scan', tone: 'sage' as const },
  { metric: '−96.7%', label: 'Go Proto v5 Pooled Keep-Alive', tone: 'sage' as const },
  { metric: '10 Modules', label: 'Playwright Chromium Suite', tone: 'gold' as const },
  { metric: '11 / 14', label: 'WAF Hygiene & Fingerprints', tone: 'gold' as const },
  { metric: '17 OSINT', label: 'Origin IP Hunter Methods', tone: 'gold' as const },
  { metric: 'WAL v3', label: 'Cross-Run Asset Graph + 7 Rules', tone: 'sage' as const },
  { metric: '1,808+', label: 'Automated Python/Rust/Go Tests', tone: 'sage' as const },
  { metric: 'PRIVATE', label: 'Internal Lab · Authorized Only', tone: 'gold' as const },
]

export function HeroSection() {
  const { lang, scrollToSection } = useApp()
  const [plateTab, setPlateTab] = useState<PlateTab>('crest')

  const tickerItems = [...HERO_TICKER, ...HERO_TICKER]

  return (
    <section
      id="top"
      className="relative overflow-x-clip border-b"
      style={{
        backgroundColor: 'var(--bg)',
        borderColor: 'var(--border)',
      }}
    >
      <ScorpiusReticleBackground />

      {/* Decorative top astronomical coordinate bar */}
      <div
        aria-hidden="true"
        className="relative z-10 hidden border-b px-10 py-1.5 font-mono text-[9.5px] tracking-[0.2em] uppercase lg:block lg:px-14"
        style={{
          borderColor: 'rgba(200, 174, 116, 0.1)',
          backgroundColor: 'rgba(15, 3, 4, 0.45)',
          color: 'var(--muted)',
        }}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between">
          <span>α SCORPII · RA 16h 29m 24s · DEC −26° 25′ 55″</span>
          <span className="flex items-center gap-4">
            <span style={{ color: 'var(--sage-bright)' }}>● RUST 12-FEAT</span>
            <span style={{ color: 'var(--gold)' }}>◆ GO PROTO v5</span>
            <span style={{ color: 'var(--sage-bright)' }}>● PW 10-SUITE</span>
          </span>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 pt-10 pb-12 sm:px-10 sm:pt-14 sm:pb-16 lg:px-14 lg:pt-16 lg:pb-18">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Editorial Copy, Lineage, CTAs & 4-KPI Grid */}
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-2.5 font-mono text-[10.5px] tracking-[0.2em] uppercase">
              <span className="h-px w-8" style={{ backgroundColor: 'var(--gold)' }} />
              <span style={{ color: 'var(--ink-2)' }}>
                VERDAMT // ANTARES v{WORKSPACE_VERSION}
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[9.5px] tracking-[0.14em]"
                style={{
                  backgroundColor: 'var(--sage-soft)',
                  borderColor: 'var(--sage-ring)',
                  color: 'var(--sage-bright)',
                }}
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ backgroundColor: 'var(--sage-bright)' }} />
                <span>TRI-ENGINE v{WORKSPACE_VERSION}</span>
              </span>
              <span
                className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[9.5px] tracking-[0.14em]"
                style={{
                  backgroundColor: 'var(--gold-soft)',
                  borderColor: 'var(--gold-ring)',
                  color: 'var(--gold-bright)',
                }}
              >
                <Sparkles className="h-2.5 w-2.5" />
                <span>8 PILLARS · 7 MODES</span>
              </span>
            </div>

            <h1
              className="font-serif text-[clamp(2.9rem,6.4vw,5.55rem)] leading-[0.97] font-normal"
              style={{
                color: 'var(--ink)',
                textShadow: '0 2px 26px rgba(15, 3, 4, 0.92), 0 1px 6px rgba(15, 3, 4, 0.72)',
              }}
            >
              {lang === 'id' ? (
                <>
                  Audit keamanan web{' '}
                  <em className="italic" style={{ color: 'var(--gold-bright)' }}>
                    async-first
                  </em>
                  , tanpa kompromi.
                </>
              ) : (
                <>
                  Async web security,{' '}
                  <em className="italic" style={{ color: 'var(--gold-bright)' }}>
                    zero compromise.
                  </em>
                </>
              )}
            </h1>

            <p
              className="mt-5 max-w-[630px] text-[15px] leading-[1.7] sm:text-[16px]"
              style={{
                color: 'var(--ink-2)',
                textShadow: '0 1px 18px rgba(15, 3, 4, 0.95)',
              }}
            >
              {lang === 'id'
                ? 'Framework audit & recon produksi yang memadukan otak Python 3.15+ AsyncIO (6 PEP native), otot Rust snipe-rs (12 fitur, 41 fungsi bebas-GIL), daemon Go verdamt-engine Proto v5 (0 dependency), SQLite WAL Asset Graph v3, 10 modul Playwright Chromium, serta proteksi OPSEC fail-closed.'
                : 'A production web security & recon framework fusing a Python 3.15+ AsyncIO brain (6 native PEPs), Rust snipe-rs muscle (12 features, 41 GIL-free exports), zero-dep Go verdamt-engine Proto v5 daemon, SQLite WAL v3 Asset Graph, 10 Playwright Chromium modules, and fail-closed OPSEC.'}
            </p>

            {/* Rebranding Lineage Pill */}
            <div
              className="mt-5 inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-md border px-3 py-2 font-mono text-[10.5px]"
              style={{
                backgroundColor: 'rgba(25, 5, 6, 0.84)',
                borderColor: 'var(--border-strong)',
                color: 'var(--muted)',
              }}
            >
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--sage-bright)' }} />
              <span className="uppercase tracking-[0.12em]" style={{ color: 'var(--sage-bright)' }}>
                {lang === 'id' ? 'Rebrand:' : 'Lineage:'}
              </span>
              <span className="whitespace-nowrap">Verdamt-Snipe Nexus 1.4.5</span>
              <span style={{ color: 'var(--gold)' }}>→</span>
              <span className="whitespace-nowrap">Verdamt-Snipe</span>
              <span style={{ color: 'var(--gold)' }}>→</span>
              <span className="whitespace-nowrap font-semibold" style={{ color: 'var(--gold-bright)' }}>
                Antares
              </span>
            </div>

            {/* Primary CTAs */}
            <div className="mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection('install')}
                className="inline-flex items-center justify-center gap-2 rounded-md px-4 py-3 text-[13px] font-semibold transition-all hover:-translate-y-px sm:px-6 cursor-pointer"
                style={{
                  backgroundColor: 'var(--btn-bg)',
                  color: 'var(--btn-fg)',
                  boxShadow: '0 10px 30px -12px rgba(230, 209, 158, 0.35)',
                }}
              >
                <span className="truncate">Install v{WORKSPACE_VERSION}</span>
                <ArrowDown className="h-3.5 w-3.5 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('showcase')}
                className="studio-plate inline-flex items-center justify-center gap-1.5 rounded-md px-4 py-3 text-[13px] font-medium transition-all hover:-translate-y-px sm:px-5 cursor-pointer"
                style={{
                  borderColor: 'var(--sage-ring)',
                  color: 'var(--sage-bright)',
                }}
              >
                <Terminal className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{lang === 'id' ? 'Coba CLI' : 'Try CLI'}</span>
              </button>

              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                className="studio-plate col-span-2 inline-flex items-center justify-center gap-1.5 rounded-md px-4 py-3 text-[13px] font-medium transition-all hover:-translate-y-px sm:px-5"
                style={{ color: 'var(--ink)' }}
              >
                <span>GitHub (@Verdamt)</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--gold)' }} />
              </a>
            </div>

            {/* Sharpened 4-KPI Bar */}
            <div
              className="mt-7 grid max-w-[660px] grid-cols-2 divide-x divide-y overflow-hidden rounded-xl border sm:grid-cols-4 sm:divide-y-0"
              style={{
                background: 'linear-gradient(180deg, rgba(32, 8, 11, 0.85) 0%, rgba(18, 4, 6, 0.92) 100%)',
                borderColor: 'var(--border-strong)',
              }}
            >
              {HERO_KPIS.map((k) => (
                <div key={k.label} className="px-4 py-3.5" style={{ borderColor: 'var(--border)' }}>
                  <div
                    className="font-mono text-[17px] font-semibold tracking-tight tabular sm:text-[18px]"
                    style={{ color: k.tone === 'sage' ? 'var(--sage-bright)' : 'var(--gold-bright)' }}
                  >
                    {k.val}
                  </div>
                  <div className="mt-1 font-mono text-[9px] tracking-[0.16em] uppercase" style={{ color: 'var(--ink)' }}>
                    {k.label}
                  </div>
                  <div className="mt-0.5 font-mono text-[9.5px]" style={{ color: 'var(--muted)' }}>
                    {k.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Luminous Observatory Crest Plate (Strictly 2 Tabs: 00 CREST | 01 COCKPIT) */}
          <div className="relative min-w-0 lg:col-span-5">
            {/* Outer warm oxblood-gold halo behind the frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-3xl opacity-75 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle at 50% 44%, rgba(164, 42, 48, 0.28) 0%, rgba(200, 174, 116, 0.14) 45%, transparent 72%)',
              }}
            />

            <div className="crest-frame relative mx-auto max-w-[500px] rounded-xl p-1">
              <CornerTicks />

              {/* Plate Header Bar */}
              <div
                className="flex items-center justify-between gap-2 border-b px-4 py-2.5 font-mono text-[10px] tracking-[0.14em] uppercase"
                style={{ borderColor: 'var(--border)' }}
              >
                <span className="flex min-w-0 items-center gap-2 truncate" style={{ color: 'var(--ink-2)' }}>
                  <span
                    className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full"
                    style={{ backgroundColor: plateTab === 'crest' ? 'var(--gold-bright)' : 'var(--sage-bright)' }}
                  />
                  <span className="truncate">
                    {plateTab === 'crest'
                      ? 'PLATE 00 // ANTARES CREST'
                      : 'PLATE 01 // TUI COCKPIT'}
                  </span>
                </span>
                <span className="shrink-0 whitespace-nowrap" style={{ color: 'var(--sage-bright)' }}>
                  v{WORKSPACE_VERSION} · PRIVATE
                </span>
              </div>

              {/* Seamless #190506 Stage matching Antares.jpeg pixel-for-pixel */}
              <div
                className="relative m-3 overflow-hidden rounded-lg border"
                style={{
                  backgroundColor: 'var(--bg-crest)',
                  borderColor: 'rgba(200, 174, 116, 0.22)',
                  aspectRatio: '1 / 1',
                }}
              >
                {/* Faint rotating inner reticle glow behind crest */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 50%, rgba(200, 174, 116, 0.08) 0%, transparent 62%)',
                  }}
                />
                {plateTab === 'crest' ? (
                  <div
                    key="crest"
                    className="plate-fade-in relative flex h-full w-full items-center justify-center p-2 sm:p-3"
                    style={{ backgroundColor: 'var(--bg-crest)' }}
                  >
                    <img
                      src="./assets/logo-640.webp"
                      alt="Antares Winged Scorpion Crest"
                      width={640}
                      height={653}
                      fetchPriority="high"
                      decoding="async"
                      className="h-full w-full object-contain drop-shadow-[0_0_24px_rgba(200,174,116,0.16)]"
                    />
                    {/* Micro bottom telemetry strip */}
                    <div
                      className="absolute inset-x-3 bottom-2.5 flex items-center justify-between font-mono text-[9px] tracking-[0.14em] uppercase"
                      style={{ color: 'rgba(230, 209, 158, 0.65)' }}
                    >
                      <span>α SCO · WINGED SCORPION</span>
                      <span style={{ color: 'var(--sage-bright)' }}>RUST · GO · PY</span>
                    </div>
                  </div>
                ) : (
                  <div
                    key="cockpit"
                    className="plate-fade-in flex h-full w-full flex-col justify-center gap-3 p-3"
                    style={{ backgroundColor: '#110305' }}
                  >
                    <img
                      src="./assets/antares_cockpit_v044_r2.webp"
                      alt="Antares v0.4.4 Hybrid Textual TUI Cockpit"
                      width={1440}
                      height={864}
                      loading="lazy"
                      decoding="async"
                      className="w-full rounded-md border object-cover"
                      style={{ borderColor: 'rgba(200, 174, 116, 0.25)' }}
                    />
                    <div className="grid grid-cols-3 gap-1.5 font-mono text-[9.5px]">
                      <div className="rounded border px-2 py-1 text-center" style={{ borderColor: 'var(--border)', color: 'var(--sage-bright)' }}>
                        30 FPS
                      </div>
                      <div className="rounded border px-2 py-1 text-center" style={{ borderColor: 'var(--border)', color: 'var(--gold-bright)' }}>
                        4 TABS
                      </div>
                      <div className="rounded border px-2 py-1 text-center" style={{ borderColor: 'var(--border)', color: 'var(--ink-2)' }}>
                        26 CMDS
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Plate Caption Row */}
              <div className="flex items-center justify-between gap-3 px-4 pt-1 pb-3">
                <p className="min-w-0 text-[12px] leading-snug" style={{ color: 'var(--ink-2)' }}>
                  {plateTab === 'crest'
                    ? lang === 'id'
                      ? 'Crest resmi Antares v0.4.4 — Oxblood Maroon, Gold & Sage.'
                      : 'Official Antares v0.4.4 crest — Oxblood Maroon, Gold & Sage.'
                    : lang === 'id'
                      ? 'Hybrid Textual + Rich Cockpit dengan Zen Focus & replay PoC.'
                      : 'Hybrid Textual + Rich Cockpit with Zen Focus & live PoC replay.'}
                </p>
                <button
                  type="button"
                  onClick={() => scrollToSection('showcase')}
                  className="shrink-0 whitespace-nowrap rounded border px-2.5 py-1 font-mono text-[10px] transition-colors hover:border-[var(--gold-bright)] cursor-pointer"
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--gold-bright)',
                  }}
                >
                  {lang === 'id' ? 'Detail →' : 'Deep Dive ↓'}
                </button>
              </div>

              {/* Strictly 2 Tabs */}
              <div
                className="grid grid-cols-2 border-t"
                role="tablist"
                aria-label="Antares hero plate views"
                style={{ borderColor: 'var(--border)' }}
              >
                {(
                  [
                    { id: 'crest' as const, label: '00 CREST' },
                    { id: 'cockpit' as const, label: '01 COCKPIT' },
                  ] as const
                ).map((t) => {
                  const active = plateTab === t.id
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setPlateTab(t.id)}
                      className="relative py-3 font-mono text-[10.5px] font-medium tracking-[0.14em] transition-colors cursor-pointer"
                      style={{
                        backgroundColor: active ? 'rgba(200, 174, 116, 0.11)' : 'transparent',
                        color: active ? 'var(--gold-bright)' : 'var(--muted)',
                      }}
                    >
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-[1.5px]"
                          style={{ backgroundColor: 'var(--gold-bright)' }}
                        />
                      )}
                      {t.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sponsor-Style Running Hero Telemetry Ticker */}
      <div
        className="relative z-10 border-t py-3.5"
        style={{
          backgroundColor: 'rgba(19, 4, 6, 0.94)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="marquee-mask overflow-hidden">
          <div className="marquee-track items-center gap-10 pr-10">
            {tickerItems.map((item, idx) => (
              <div key={`${item.metric}-${idx}`} className="flex shrink-0 items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rotate-45"
                  style={{
                    backgroundColor: item.tone === 'sage' ? 'var(--sage)' : 'var(--gold)',
                  }}
                />
                <span
                  className="font-mono text-[13px] font-semibold tabular"
                  style={{
                    color: item.tone === 'sage' ? 'var(--sage-bright)' : 'var(--ink)',
                  }}
                >
                  {item.metric}
                </span>
                <span className="font-mono text-[11px]" style={{ color: 'var(--muted)' }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
