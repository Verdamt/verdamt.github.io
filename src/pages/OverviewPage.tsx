import { useState } from 'react'
import {
  ArrowRight,
  Check,
  Copy,
  Cpu,
  FileText,
  Globe,
  Layers,
  Lock,
  Radar,
  ShieldCheck,
  Terminal,
  Zap,
} from 'lucide-react'
import { motion } from 'motion/react'
import { BehaviourBoxes } from '../components/BehaviourBoxes'
import {
  ParallaxFloat,
  ParallaxHero,
  RevealInView,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives'
import { ShowcaseCarousel } from '../components/ShowcaseCarousel'
import { type PageRoute, useApp } from '../context/AppContext'

const EASE_APPLE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function OverviewPage() {
  const { lang, navigate } = useApp()
  const [copied, setCopied] = useState(false)

  const cmd = 'bash install/setup.sh'

  const handleCopy = () => {
    navigator.clipboard?.writeText(cmd).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const kpiCards = [
    {
      value: '37.84×',
      label: lang === 'id' ? 'HTML + SimHash Rust' : 'Rust HTML + SimHash',
      detail: '5,640 ms → 149 ms · 100% bit-parity',
      icon: Zap,
      tone: 'var(--accent)',
      bg: 'var(--accent-soft)',
    },
    {
      value: '59.9×',
      label: lang === 'id' ? 'Clean Secret Scan' : 'Clean Secret Scan',
      detail: '200 KB HTML · SIMD Teddy prefilter',
      icon: Cpu,
      tone: 'var(--sage)',
      bg: 'var(--sage-soft)',
    },
    {
      value: '7 Modes',
      label: lang === 'id' ? 'Pipeline Deterministik' : 'Deterministic Modes',
      detail: '8-Pillar repo · 72,465+ LOC',
      icon: Layers,
      tone: 'var(--blue)',
      bg: 'var(--blue-soft)',
    },
    {
      value: '1,615+',
      label: lang === 'id' ? 'Unit Test Terverifikasi' : 'Verified Unit Tests',
      detail: 'Python 3.15 · Rust · Go -race',
      icon: ShieldCheck,
      tone: 'var(--sage)',
      bg: 'var(--sage-soft)',
    },
  ]

  const bentoCards: {
    icon: typeof Cpu
    tone: string
    bg: string
    badge: string
    title: string
    body: string
    cta: string
    target: PageRoute
  }[] = [
    {
      icon: Cpu,
      tone: 'var(--accent)',
      bg: 'var(--accent-soft)',
      badge: 'Tri-Engine v0.4.2',
      title: lang === 'id' ? 'Python 3.15+, Rust & Go dalam Satu Irama' : 'Python 3.15+, Rust & Go in Lockstep',
      body:
        lang === 'id'
          ? 'AsyncIO mengorkestrasi fase scan, Rust snipe-rs bebas-GIL mengeksekusi hot-path CPU, dan daemon Go Proto v4 tanpa dependensi pihak ketiga mengakselerasi batch I/O.'
          : 'AsyncIO orchestrates every phase, GIL-free Rust snipe-rs handles heavy CPU parsing, and a zero-dependency Go Proto v4 daemon accelerates batch network I/O.',
      cta: lang === 'id' ? 'Bedah Tri-Engine' : 'Explore Tri-Engine',
      target: 'architecture',
    },
    {
      icon: Globe,
      tone: 'var(--blue)',
      bg: 'var(--blue-soft)',
      badge: '10 Browser Modules',
      title: lang === 'id' ? 'Playwright SharedBrowserPool (<400 MB)' : 'Playwright SharedBrowserPool (<400 MB)',
      body:
        lang === 'id'
          ? 'Satu proses Chromium tunggal menangani DOM XSS, SPA API interception, WebSocket fuzzing, GraphQL introspection, hingga OAuth & Auth-Wall secara aman.'
          : 'A single headless Chromium singleton powers DOM XSS, SPA API interception, WebSocket fuzzing, GraphQL introspection, and Auth-Wall discovery safely.',
      cta: lang === 'id' ? 'Lihat 10 Modul' : 'Inspect 10 Modules',
      target: 'architecture',
    },
    {
      icon: Radar,
      tone: 'var(--sage)',
      bg: 'var(--sage-soft)',
      badge: '14 + 11 WAF · 17 OSINT',
      title: lang === 'id' ? 'Intelijen WAF & Origin IP Hunter' : 'Multi-WAF & Origin IP Intelligence',
      body:
        lang === 'id'
          ? 'Mendeteksi 14 vendor WAF, menormalisasi token challenge 11 vendor lewat Rust (7.22×), dan melacak IP origin asli dari 17 sumber OSINT.'
          : 'Fingerprints 14 WAF vendors, strips interactive challenge tokens across 11 vendors via Rust (7.22×), and hunts real origin IPs across 17 OSINT sources.',
      cta: lang === 'id' ? 'Buka Matriks WAF' : 'View WAF Matrix',
      target: 'architecture',
    },
    {
      icon: Lock,
      tone: 'var(--sage)',
      bg: 'var(--sage-soft)',
      badge: 'Zero Leak OPSEC',
      title: lang === 'id' ? 'ScopeGuard, Tor SOCKS5h & --strict-doh' : 'ScopeGuard, Tor SOCKS5h & --strict-doh',
      body:
        lang === 'id'
          ? 'Proxy mati langsung mengunci egress fail-closed, DNS OS diblokir lewat --strict-doh, dan TLS JA3/JA4 disamarkan memakai curl_cffi.'
          : 'Dead proxies engage fail-closed blocking with zero IP leaks, --strict-doh bans local OS DNS, and curl_cffi impersonates real browser TLS fingerprints.',
      cta: lang === 'id' ? 'Buka CLI Builder' : 'Open CLI Builder',
      target: 'cli',
    },
    {
      icon: Terminal,
      tone: 'var(--accent)',
      bg: 'var(--accent-soft)',
      badge: '30 FPS TUI + Replay',
      title: lang === 'id' ? 'Cockpit Textual & Live PoC Replay' : 'Textual Cockpit & Live PoC Replay',
      body:
        lang === 'id'
          ? 'Antarmuka terminal adaptif 30 FPS dengan sparkline RPS, inspektor temuan, serta --replay yang menembak ulang PoC untuk status STILL_VULNERABLE atau FIXED.'
          : 'Adaptive 30 FPS terminal cockpit with live RPS sparklines, finding inspector, and --replay regression testing returning STILL_VULNERABLE or FIXED.',
      cta: lang === 'id' ? 'Coba Mode & CLI' : 'Explore Modes & CLI',
      target: 'cli',
    },
    {
      icon: FileText,
      tone: 'var(--sage)',
      bg: 'var(--sage-soft)',
      badge: 'HTML · PDF · SARIF',
      title: lang === 'id' ? 'Laporan Bukti Otomatis & 105 OWASP' : 'Automated Proof Reports & 105 OWASP',
      body:
        lang === 'id'
          ? 'Mengekspor HTML interaktif auto-escaped (PEP 750), PDF WeasyPrint offline (0 koneksi luar), dan SARIF v2.1.0 lengkap dengan CVSS v3.1 serta remediasi 6 framework.'
          : 'Exports auto-escaped interactive HTML (PEP 750), offline WeasyPrint PDF (zero external calls), and SARIF v2.1.0 mapped to 104 CVSS v3.1 & 105 OWASP entries.',
      cta: lang === 'id' ? 'Cek Attack Surface' : 'View Attack Surface',
      target: 'install',
    },
  ]

  return (
    <div>
      {/* Spring-Parallax Hero + Multi-Depth Canvas Backing */}
      <div className="hero-aura">
        <ParallaxHero>
          <section className="mx-auto max-w-5xl px-6 pt-20 pb-16 text-center sm:px-10 sm:pt-26 sm:pb-20 lg:px-12">
            <div className="mx-auto flex flex-col items-center">
              <motion.img
                src="./assets/logo.jpeg"
                alt="Verdamt-Snipe Spider-V Emblem"
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE_APPLE }}
                className="h-18 w-18 rounded-2xl object-cover shadow-md sm:h-20 sm:w-20"
              />

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: EASE_APPLE }}
                className="mt-7 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border px-4 py-1.5 font-mono text-[11.5px] font-medium"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--accent)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--sage)' }} />
                <span>v0.4.2 ANTARES · Python 3.15+ · Rust · Go Proto v4</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.14, ease: EASE_APPLE }}
                className="mt-5 text-4xl font-semibold leading-[1.06] sm:text-6xl lg:text-[66px]"
                style={{ color: 'var(--ink)' }}
              >
                {lang === 'id' ? (
                  <>
                    Audit keamanan web,
                    <br />
                    dirancang untuk presisi.
                  </>
                ) : (
                  <>
                    Web security auditing,
                    <br />
                    engineered for precision.
                  </>
                )}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22, ease: EASE_APPLE }}
                className="mt-6 max-w-2xl text-base leading-relaxed sm:text-[19px]"
                style={{ color: 'var(--ink-2)' }}
              >
                {lang === 'id'
                  ? 'Framework pengintaian dan pengujian penetrasi asinkron dengan akselerasi native Rust & Go, otomasi 10 modul Playwright Chromium, dan kebijakan OPSEC fail-closed.'
                  : 'An async-first reconnaissance and vulnerability auditing framework uniting native Rust & Go engines, 10 Playwright Chromium modules, and fail-closed OPSEC.'}
              </motion.p>

              {/* Primary & Secondary Actions */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.28, ease: EASE_APPLE }}
                className="mt-9 flex flex-wrap items-center justify-center gap-4"
              >
                <button
                  type="button"
                  onClick={() => navigate('install')}
                  className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition-opacity hover:opacity-90 cursor-pointer"
                  style={{ backgroundColor: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
                >
                  <span>{lang === 'id' ? 'Mulai Instalasi' : 'Get Started'}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate('architecture')}
                  className="card-interactive inline-flex items-center gap-1.5 rounded-full px-7 py-3.5 text-sm font-medium cursor-pointer"
                  style={{ color: 'var(--ink)' }}
                >
                  <span>{lang === 'id' ? 'Jelajahi Arsitektur' : 'Explore Architecture'}</span>
                </button>
              </motion.div>

              {/* 1-Line Install Command Pill */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.34, ease: EASE_APPLE }}
                className="card-elevated mt-8 inline-flex max-w-full items-center gap-3.5 rounded-full py-2.5 pr-3 pl-5"
              >
                <code className="truncate text-xs sm:text-[13.5px]" style={{ color: 'var(--ink-2)' }}>
                  $ {cmd}
                </code>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy install command"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors hover:bg-[var(--subtle)] cursor-pointer"
                  style={{ color: copied ? 'var(--sage)' : 'var(--ink)' }}
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? (lang === 'id' ? 'Tersalin' : 'Copied') : lang === 'id' ? 'Salin' : 'Copy'}</span>
                </button>
              </motion.div>

              {/* Creator Attribution */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-5 text-xs"
                style={{ color: 'var(--muted)' }}
              >
                {lang === 'id' ? 'Dibuat oleh ' : 'Created by '}
                <a
                  href="https://github.com/Verdamt"
                  target="_blank"
                  rel="author noreferrer"
                  className="font-medium underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current"
                  style={{ color: 'var(--ink-2)' }}
                >
                  Samasta-Baskara
                </a>
                {' · MIT Open Source'}
              </motion.p>
            </div>
          </section>
        </ParallaxHero>

        {/* Scroll-Parallax Floating Interactive Product Carousel */}
        <ParallaxFloat offset={26} scaleIn>
          <ShowcaseCarousel />
        </ParallaxFloat>
      </div>

      {/* 4 Sculpted Metric KPI Cards (Staggered Spring Reveal) */}
      <section className="border-t py-20 sm:py-24" style={{ borderColor: 'var(--border)' }}>
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {kpiCards.map((kpi) => {
              const Icon = kpi.icon
              return (
                <StaggerItem key={kpi.value}>
                  <div className="card-elevated h-full rounded-[22px] p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-xl"
                        style={{ backgroundColor: kpi.bg, color: kpi.tone }}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span
                        className="h-1.5 w-10 rounded-full"
                        style={{ backgroundColor: kpi.bg }}
                      />
                    </div>
                    <div className="tabular mt-5 text-3xl font-semibold sm:text-4xl" style={{ color: 'var(--ink)' }}>
                      {kpi.value}
                    </div>
                    <div className="mt-1.5 text-sm font-semibold" style={{ color: 'var(--ink-2)' }}>
                      {kpi.label}
                    </div>
                    <p className="mt-1 font-mono text-[11.5px]" style={{ color: 'var(--muted)' }}>
                      {kpi.detail}
                    </p>
                  </div>
                </StaggerItem>
              )
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 6 Tactile Elevated Capability Bento Cards (Staggered Spring Reveal) */}
      <section className="border-t py-20 sm:py-28" style={{ borderColor: 'var(--border)' }}>
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <RevealInView className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span
                className="inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-semibold"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                {lang === 'id' ? 'Kapabilitas Inti' : 'Core Capabilities'}
              </span>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl" style={{ color: 'var(--ink)' }}>
                {lang === 'id'
                  ? 'Dirancang tenang di permukaan, bertenaga di mesin inti.'
                  : 'Quiet on the surface, relentless underneath.'}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
              {lang === 'id'
                ? 'Setiap modul terverifikasi lewat benchmark dan test suite otomatis tanpa klaim kosong.'
                : 'Every capability is backed by live code paths, empirical benchmarks, and parity tests.'}
            </p>
          </RevealInView>

          <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {bentoCards.map((card) => {
              const Icon = card.icon
              return (
                <StaggerItem key={card.badge}>
                  <div className="card-interactive flex h-full flex-col justify-between rounded-[22px] p-7">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className="flex h-11 w-11 items-center justify-center rounded-xl"
                          style={{ backgroundColor: card.bg, color: card.tone }}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span
                          className="rounded-full px-3 py-1 font-mono text-[11px] font-medium"
                          style={{ backgroundColor: card.bg, color: card.tone }}
                        >
                          {card.badge}
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
                        {card.body}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate(card.target)}
                      className="group mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-medium transition-opacity hover:opacity-75 cursor-pointer"
                      style={{ color: card.tone }}
                    >
                      <span>{card.cta}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </StaggerItem>
              )
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 4 Interactive Runtime Behaviour Boxes */}
      <BehaviourBoxes />

      {/* Clean Semantic Author Entity Card for Users & Google Search */}
      <section className="border-t py-16 sm:py-20" style={{ borderColor: 'var(--border)' }}>
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <RevealInView>
            <div
              itemScope
              itemType="https://schema.org/Person"
              className="card-elevated flex flex-col justify-between gap-6 rounded-[22px] p-7 sm:flex-row sm:items-center sm:p-9"
            >
              <div className="max-w-2xl">
                <span
                  className="inline-flex rounded-full px-3 py-1 font-mono text-[11px] font-semibold"
                  style={{ backgroundColor: 'var(--sage-soft)', color: 'var(--sage)' }}
                >
                  {lang === 'id' ? 'Pembuat & Pengembang' : 'Creator & Maintainer'}
                </span>
                <h2 className="mt-3.5 text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
                  <span itemProp="name">Samasta-Baskara</span>
                </h2>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }} itemProp="description">
                  {lang === 'id'
                    ? 'Samasta-Baskara (Samasta Baskara) adalah perancang dan pengembang utama Verdamt-Snipe — framework audit keamanan web asinkron berbasis Python 3.15+, Rust snipe-rs, dan Go verdamt-engine.'
                    : 'Samasta-Baskara (Samasta Baskara) is the creator and lead developer of Verdamt-Snipe — an async-first web security auditing framework engineered with Python 3.15+, Rust snipe-rs, and Go verdamt-engine.'}
                </p>
                <meta itemProp="alternateName" content="Samasta Baskara" />
                <meta itemProp="url" content="https://verdamt.github.io/" />
              </div>

              <div className="flex shrink-0 flex-wrap gap-3">
                <a
                  href="https://github.com/Verdamt"
                  target="_blank"
                  rel="me author noreferrer"
                  itemProp="sameAs"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium transition-opacity hover:opacity-90"
                  style={{ backgroundColor: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
                >
                  <span>GitHub (@Verdamt)</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://github.com/Verdamt/Verdamt-Snipe"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-medium transition-colors hover:bg-[var(--subtle)]"
                  style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
                >
                  <span>Verdamt-Snipe Repo</span>
                </a>
              </div>
            </div>
          </RevealInView>
        </div>
      </section>
    </div>
  )
}
