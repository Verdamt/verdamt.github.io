import { useState } from 'react'
import { Cpu, Globe, Layers, ShieldCheck, Wrench } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useApp } from '../context/AppContext'
import {
  ATTACK_SURFACE_VECTORS,
  ORIGIN_HUNTER_METHODS,
  PAYLOAD_ENCODERS,
  WAF_FINGERPRINT_VENDORS,
  WAF_HYGIENE_VENDORS,
} from '../data/attackSurface'
import { EXTERNAL_GO_TOOLS } from '../data/triEngine'
import {
  CornerTicks,
  PedimentRule,
  Reveal,
  SectionDivider,
  SectionEyebrow,
  SpotlightCard,
} from './MotionPrimitives'
import {
  AttackSurfaceAnalytics,
  GoToolsSpeedupChart,
  PlaywrightHookFlowGraph,
  WafDefenseRadarChart,
} from './ObservatoryGraphs'

const SPONSOR_MODULES = [
  { code: '01', name: 'Python 3.15+ AsyncIO', tag: '6 PEPs' },
  { code: '02', name: 'Rust snipe-rs Core', tag: '12 Features' },
  { code: '03', name: 'Go verdamt-engine', tag: 'Proto v5' },
  { code: '04', name: 'Playwright Chromium', tag: '10 Modules' },
  { code: '05', name: 'SQLite WAL Asset Graph', tag: 'v3 · 7 Rules' },
  { code: '06', name: 'ScanPolicy & Audit', tag: 'Fail-Closed' },
]

const PILLARS = [
  {
    num: '01',
    icon: Cpu,
    title: 'Tri-Engine Core',
    stat: '73.60× · −96.7% TCP',
    tone: 'gold' as const,
    brief: {
      id: 'Python 3.15+ memadukan otot Rust (41 fungsi bebas-GIL) & transport Go pooled.',
      en: 'Python 3.15+ fuses Rust compute (41 GIL-free fns) & pooled Go transport.',
    },
  },
  {
    num: '02',
    icon: Layers,
    title: 'WAL Asset Graph v3',
    stat: '7 Rules · Zero-LLM',
    tone: 'sage' as const,
    brief: {
      id: 'Lacak aset & delta lintas scan plus korelasi rantai serangan deterministik.',
      en: 'Tracks cross-run surface deltas & builds deterministic attack-path chains.',
    },
  },
  {
    num: '03',
    icon: Globe,
    title: 'WAF & Origin Hunter',
    stat: '14 WAF · 17 OSINT',
    tone: 'gold' as const,
    brief: {
      id: 'Bersihkan challenge 11 vendor WAF & buru Origin IP sebelum crawl berat.',
      en: 'Strips 11 WAF challenges & hunts Origin IPs ahead of deep crawling.',
    },
  },
  {
    num: '04',
    icon: ShieldCheck,
    title: 'Fail-Closed OPSEC',
    stat: '1,808+ Tests · 0 Leak',
    tone: 'sage' as const,
    brief: {
      id: 'ScopeGuard, Strict DoH, Auto-Tor, dan gerbang bukti verdamt.evidence/v1.',
      en: 'ScopeGuard, Strict DoH, Auto-Tor & verdamt.evidence/v1 proof gate.',
    },
  },
]

const PW_SIMPLE = [
  { num: '01', name: 'DOM XSS Verifier', tag: 'DOM', tone: 'gold' as const, essence: { id: 'Hook sink JS live', en: 'Live JS sink hooks' } },
  { num: '02', name: 'SPA Recon', tag: 'SPA', tone: 'sage' as const, essence: { id: 'Intercept XHR & rute', en: 'XHR & route mapping' } },
  { num: '03', name: 'CSRF Verifier', tag: 'AUTH', tone: 'gold' as const, essence: { id: 'Simulasi form lintas origin', en: 'Cross-origin form test' } },
  { num: '04', name: 'PostMessage Audit', tag: 'DOM', tone: 'gold' as const, essence: { id: 'Cek origin & wildcard *', en: 'Origin & wildcard check' } },
  { num: '05', name: 'Clickjacking', tag: 'AUTH', tone: 'sage' as const, essence: { id: 'Uji iframe & CSP header', en: 'Live iframe & CSP test' } },
  { num: '06', name: 'WebSocket Sniffer', tag: 'NET', tone: 'sage' as const, essence: { id: 'Rekam handshake wss://', en: 'wss:// frame capture' } },
  { num: '07', name: 'Proto Pollution', tag: 'DOM', tone: 'gold' as const, essence: { id: 'Probe __proto__ runtime', en: 'Runtime __proto__ probe' } },
  { num: '08', name: 'OAuth / OIDC', tag: 'AUTH', tone: 'gold' as const, essence: { id: 'Audit redirect & PKCE', en: 'Redirect & PKCE audit' } },
  { num: '09', name: 'CORS Live', tag: 'AUTH', tone: 'sage' as const, essence: { id: 'Fetch credentials live', en: 'Authenticated CORS probe' } },
  { num: '10', name: 'SPA Crawler', tag: 'SPA', tone: 'sage' as const, essence: { id: 'Klik & navigasi otomatis', en: 'Auto router navigation' } },
]

const GO_ESSENCE: Record<string, { id: string; en: string }> = {
  nuclei: { id: 'Template CVE/KEV & -dast', en: 'CVE/KEV & -dast scans' },
  ffuf: { id: 'Bruteforce dir, auth & VHost', en: 'Dir, auth & VHost fuzz' },
  naabu: { id: 'Port scan TCP Phase 0', en: 'Phase 0 TCP port scan' },
  katana: { id: 'Crawl JS & ekstrak param', en: 'JS crawl & param map' },
  dalfox: { id: 'Fuzz XSS & DOM verify', en: 'XSS fuzz & DOM proof' },
  gau: { id: 'Arsip URL historis multi-sumber', en: 'Multi-source URL archive' },
  waybackurls: { id: 'Endpoint lama Wayback', en: 'Wayback archive URLs' },
  subfinder: { id: 'Enumerasi subdomain pasif', en: 'Passive subdomain enum' },
  httpx: { id: 'Probing HTTP & tech detect', en: 'HTTP probe & tech stack' },
  gf: { id: 'Klasifikasi pola parameter', en: 'Param pattern tagging' },
}

type DeepTab = 'playwright' | 'surface' | 'waf' | 'gotools'
type SurfaceCat = 'All' | 'Server-Side' | 'Client-Side' | 'API & Auth' | 'Infra & Recon'

export function CapabilitiesSection() {
  const { lang } = useApp()
  const [deepTab, setDeepTab] = useState<DeepTab>('playwright')
  const [surfaceCat, setSurfaceCat] = useState<SurfaceCat>('All')

  const marqueeList = [...SPONSOR_MODULES, ...SPONSOR_MODULES]
  const filteredVectors =
    surfaceCat === 'All'
      ? ATTACK_SURFACE_VECTORS
      : ATTACK_SURFACE_VECTORS.filter((v) => v.category === surfaceCat)

  return (
    <section id="capabilities" className="section-band pt-2 pb-18 sm:pb-24">
      <SectionDivider />

      <div className="mx-auto max-w-[1380px] px-4 sm:px-10 lg:px-14">
        <Reveal className="text-center">
          <SectionEyebrow
            roman="II"
            label={lang === 'id' ? 'MODUL & WAF' : 'MODULES & WAF'}
          />
          <h2 className="font-serif mt-5 text-[clamp(2.2rem,4.6vw,3.65rem)] leading-[1.04] font-normal">
            {lang === 'id' ? (
              <>
                Enam modul inti,{' '}
                <em className="italic" style={{ color: 'var(--gold-bright)' }}>
                  ringkas & tajam.
                </em>
              </>
            ) : (
              <>
                Six integrated modules,{' '}
                <em className="italic" style={{ color: 'var(--gold-bright)' }}>
                  clear at a glance.
                </em>
              </>
            )}
          </h2>
          <PedimentRule />
        </Reveal>

        {/* Sponsor-Style Running Strip */}
        <Reveal delay={0.05} className="mt-10">
          <div
            className="marquee-mask overflow-hidden rounded-xl border py-4"
            style={{ backgroundColor: 'rgba(22, 5, 7, 0.72)', borderColor: 'var(--border)' }}
          >
            <div className="marquee-track marquee-track-slow items-center gap-12 pr-12">
              {marqueeList.map((m, i) => (
                <div key={`${m.code}-${i}`} className="flex shrink-0 items-center gap-3">
                  <span className="font-mono text-[10px]" style={{ color: 'var(--gold)' }}>{m.code}</span>
                  <span className="whitespace-nowrap font-serif text-[21px] sm:text-[23px]" style={{ color: 'var(--ink)' }}>
                    {m.name}
                  </span>
                  <span
                    className="rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase"
                    style={{
                      backgroundColor: i % 2 === 0 ? 'var(--sage-soft)' : 'var(--gold-soft)',
                      borderColor: i % 2 === 0 ? 'var(--sage-ring)' : 'var(--border-strong)',
                      color: i % 2 === 0 ? 'var(--sage-bright)' : 'var(--gold-bright)',
                    }}
                  >
                    {m.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 4 Core Points in ONE Clean Boxed Container */}
        <Reveal delay={0.08} className="mt-6">
          <div className="crest-frame overflow-hidden rounded-xl">
            <CornerTicks />
            <div
              className="grid grid-cols-1 divide-y sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0"
              style={{ borderColor: 'var(--border)' }}
            >
              {PILLARS.map((p, i) => {
                const Icon = p.icon
                return (
                  <motion.div
                    key={p.num}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.38, delay: i * 0.06 }}
                    className="group p-5 transition-colors hover:bg-[rgba(200,174,116,0.04)]"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border transition-transform group-hover:-translate-y-0.5"
                        style={{
                          backgroundColor: p.tone === 'sage' ? 'var(--sage-soft)' : 'var(--gold-soft)',
                          borderColor: p.tone === 'sage' ? 'var(--sage-ring)' : 'var(--gold-ring)',
                          color: p.tone === 'sage' ? 'var(--sage-bright)' : 'var(--gold-bright)',
                        }}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-[10px]" style={{ color: p.tone === 'sage' ? 'var(--sage-bright)' : 'var(--gold)' }}>
                        {p.num}
                      </span>
                    </div>
                    <h3 className="mt-3.5 text-[15px] font-semibold" style={{ color: 'var(--ink)' }}>
                      {p.title}
                    </h3>
                    <div
                      className="mt-1 font-mono text-[10.5px] font-medium"
                      style={{ color: p.tone === 'sage' ? 'var(--sage-bright)' : 'var(--gold-bright)' }}
                    >
                      {p.stat}
                    </div>
                    <p className="mt-2 text-[12px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>
                      {p.brief[lang]}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* Simplified, Animated 4-Tab Capability Matrix */}
        <Reveal delay={0.12} className="mt-6 min-w-0">
          <div className="crest-frame min-w-0 overflow-hidden rounded-xl">
            <CornerTicks />
            <div
              className="flex items-center justify-between gap-3 border-b px-4 py-3 sm:px-5"
              style={{ backgroundColor: 'rgba(20, 5, 7, 0.94)', borderColor: 'var(--border)' }}
            >
              <div className="flex min-w-0 items-center gap-1 overflow-x-auto no-scrollbar" role="tablist">
                {(
                  [
                    { id: 'playwright' as const, label: '10 Playwright' },
                    { id: 'surface' as const, label: `${ATTACK_SURFACE_VECTORS.length} Vectors` },
                    { id: 'waf' as const, label: 'WAF & Origin' },
                    { id: 'gotools' as const, label: '10 Go Tools' },
                  ] as const
                ).map((t) => {
                  const activeTab = deepTab === t.id
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={activeTab}
                      onClick={() => setDeepTab(t.id)}
                      className="relative shrink-0 whitespace-nowrap rounded-md border px-3 py-1.5 font-mono text-[10.5px] font-medium transition-colors cursor-pointer"
                      style={{
                        borderColor: activeTab ? 'var(--gold-ring)' : 'transparent',
                        color: activeTab ? 'var(--gold-bright)' : 'var(--muted)',
                      }}
                    >
                      {activeTab && (
                        <motion.span
                          layoutId="sec2-tab"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute inset-0 -z-0 rounded-md"
                          style={{ backgroundColor: 'rgba(200, 174, 116, 0.16)' }}
                        />
                      )}
                      <span className="relative z-10">{t.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="p-4 sm:p-5">
              <AnimatePresence mode="wait">
                {/* TAB 1: 10 PLAYWRIGHT — Flow + Compact Scannable Tiles */}
                {deepTab === 'playwright' && (
                  <motion.div
                    key="playwright"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.22 }}
                  >
                    <PlaywrightHookFlowGraph lang={lang} />
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                      {PW_SIMPLE.map((m, idx) => (
                        <motion.div
                          key={m.num}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.24, delay: idx * 0.025 }}
                        >
                          <SpotlightCard className="studio-plate h-full rounded-lg p-3.5 transition-transform hover:-translate-y-0.5">
                            <div
                              aria-hidden="true"
                              className="absolute inset-x-3 top-0 h-[2px] rounded-b-full"
                              style={{ backgroundColor: m.tone === 'sage' ? 'var(--sage-bright)' : 'var(--gold-bright)' }}
                            />
                            <div className="flex items-center justify-between gap-2 font-mono text-[9.5px]">
                              <span style={{ color: 'var(--gold)' }}>{m.num}</span>
                              <span style={{ color: m.tone === 'sage' ? 'var(--sage-bright)' : 'var(--gold-bright)' }}>{m.tag}</span>
                            </div>
                            <div className="mt-2 text-[13px] font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                              {m.name}
                            </div>
                            <div className="mt-1 text-[11px]" style={{ color: 'var(--ink-2)' }}>
                              {m.essence[lang]}
                            </div>
                          </SpotlightCard>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* TAB 2: 18 VECTORS — Donut/Bars + Clean Compact Badge Grid */}
                {deepTab === 'surface' && (
                  <motion.div
                    key="surface"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.22 }}
                  >
                    <AttackSurfaceAnalytics
                      lang={lang}
                      activeCat={surfaceCat}
                      onSelectCat={setSurfaceCat}
                    />
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {filteredVectors.map((v) => {
                        const stripe =
                          v.severity === 'Critical'
                            ? '#d4747a'
                            : v.severity === 'High'
                              ? '#e6d19e'
                              : '#9bc0a7'
                        return (
                          <SpotlightCard
                            key={v.id}
                            className="studio-plate flex items-center justify-between gap-3 rounded-lg px-4 py-3 transition-transform hover:-translate-y-0.5"
                          >
                            <div
                              aria-hidden="true"
                              className="absolute inset-y-2.5 left-0 w-[2.5px] rounded-r-full"
                              style={{ backgroundColor: stripe }}
                            />
                            <div className="min-w-0 pl-2">
                              <div className="truncate text-[13px] font-medium" style={{ color: 'var(--ink)' }}>
                                {v.name}
                              </div>
                              <div className="mt-0.5 truncate font-mono text-[9.5px]" style={{ color: 'var(--muted)' }}>
                                {v.owasp} · {v.verification}
                              </div>
                            </div>
                            <span className="shrink-0 font-mono text-[10px] font-semibold tabular" style={{ color: stripe }}>
                              {v.cvss}
                            </span>
                          </SpotlightCard>
                        )
                      })}
                    </div>
                  </motion.div>
                )}

                {/* TAB 3: WAF & ORIGIN — Radar Sweep + Crisp Tag Summary */}
                {deepTab === 'waf' && (
                  <motion.div
                    key="waf"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.22 }}
                  >
                    <WafDefenseRadarChart lang={lang} />
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                      <SpotlightCard className="studio-plate rounded-lg p-4">
                        <div className="font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--gold-bright)' }}>
                          {WAF_FINGERPRINT_VENDORS.length} WAF Fingerprints
                        </div>
                        <div className="mt-2.5 flex flex-wrap gap-1">
                          {WAF_FINGERPRINT_VENDORS.slice(0, 10).map((v) => (
                            <span key={v} className="cap-chip rounded border px-2 py-0.5 font-mono text-[9.5px]" style={{ borderColor: 'var(--border)', color: 'var(--ink-2)' }}>
                              {v}
                            </span>
                          ))}
                          <span className="font-mono text-[9.5px] px-1.5 py-0.5" style={{ color: 'var(--muted)' }}>+{WAF_FINGERPRINT_VENDORS.length - 10}</span>
                        </div>
                      </SpotlightCard>

                      <SpotlightCard className="studio-plate rounded-lg p-4">
                        <div className="font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--sage-bright)' }}>
                          {WAF_HYGIENE_VENDORS.length} Hygiene Cleaners
                        </div>
                        <div className="mt-2.5 flex flex-wrap gap-1">
                          {WAF_HYGIENE_VENDORS.slice(0, 8).map((v) => (
                            <span key={v} className="cap-chip rounded border px-2 py-0.5 font-mono text-[9.5px]" style={{ backgroundColor: 'var(--sage-soft)', borderColor: 'var(--sage-ring)', color: 'var(--sage-bright)' }}>
                              {v.split(' ')[0]}
                            </span>
                          ))}
                          <span className="font-mono text-[9.5px] px-1.5 py-0.5" style={{ color: 'var(--muted)' }}>+{WAF_HYGIENE_VENDORS.length - 8}</span>
                        </div>
                      </SpotlightCard>

                      <SpotlightCard className="studio-plate rounded-lg p-4">
                        <div className="font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--gold-bright)' }}>
                          {ORIGIN_HUNTER_METHODS.length} OSINT · {PAYLOAD_ENCODERS.length} Encoders
                        </div>
                        <div className="mt-2.5 space-y-1 font-mono text-[10px]">
                          {PAYLOAD_ENCODERS.map((enc) => (
                            <div key={enc.name} className="flex items-center justify-between">
                              <span style={{ color: 'var(--ink)' }}>{enc.name.replace(' Encoder', '')}</span>
                              <span style={{ color: 'var(--sage-bright)' }}>{enc.count}</span>
                            </div>
                          ))}
                        </div>
                      </SpotlightCard>
                    </div>
                  </motion.div>
                )}

                {/* TAB 4: 10 GO TOOLS — Paired Speedup Chart + Compact Tiles */}
                {deepTab === 'gotools' && (
                  <motion.div
                    key="gotools"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.22 }}
                  >
                    <GoToolsSpeedupChart lang={lang} />
                    <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-5">
                      {EXTERNAL_GO_TOOLS.map((gt) => (
                        <SpotlightCard
                          key={gt.name}
                          className="studio-plate h-full rounded-lg p-3.5 transition-transform hover:-translate-y-0.5"
                        >
                          <div
                            aria-hidden="true"
                            className="absolute inset-x-3 top-0 h-[2px] rounded-b-full"
                            style={{ backgroundColor: gt.impact === 'fallback' ? 'var(--sage-bright)' : 'var(--gold-bright)' }}
                          />
                          <div className="flex items-center justify-between gap-1">
                            <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-[12px] font-semibold" style={{ color: 'var(--ink)' }}>
                              <Wrench className="h-3 w-3 shrink-0" style={{ color: 'var(--gold)' }} />
                              <span className="truncate">{gt.name}</span>
                            </span>
                          </div>
                          <div className="mt-1.5 text-[11px] leading-snug" style={{ color: 'var(--ink-2)' }}>
                            {(GO_ESSENCE[gt.name] ?? gt.role)[lang]}
                          </div>
                          <div className="mt-1.5 font-mono text-[9px] uppercase" style={{ color: gt.impact === 'fallback' ? 'var(--sage-bright)' : 'var(--gold)' }}>
                            {gt.impact}
                          </div>
                        </SpotlightCard>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
