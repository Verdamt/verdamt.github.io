import { type MouseEvent, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { type Lang, STUDIO_FACTS, STUDIO_LINKS, pick } from '../data/studio'
import { HeroBackground } from './HeroBackground'

const EASE_ATELIER: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface HeroSectionProps {
  lang: Lang
  tags: { Antares: string; Zerta: string }
}

interface CrestPlate {
  id: 'verdamt' | 'antares' | 'zerta'
  num: string
  tabLabel: string
  plateTitle: string
  metaRight: string
  src: string
  alt: string
  matBg: string
  caption: { en: string; id: string }
  href?: string
}

function handleSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

export function HeroSection({ lang, tags }: HeroSectionProps) {
  const [plateIdx, setPlateIdx] = useState(0)
  const pointerRef = useRef({ x: 0, y: 0, active: false })

  const plates: CrestPlate[] = [
    {
      id: 'verdamt',
      num: '00',
      tabLabel: 'VERDAMT',
      plateTitle: 'PLATE 00 // STUDIO CREST',
      metaRight: 'OPEN-SOURCE LABS',
      src: './assets/verdamt-crest-512.png',
      alt: 'VERDAMT Celestial Crest Emblem',
      matBg: '#132343',
      caption: {
        en: 'Independent research & systems engineering studio by Samasta Baskara.',
        id: 'Studio riset & rekayasa sistem open-source independen oleh Samasta Baskara.',
      },
    },
    {
      id: 'antares',
      num: '01',
      tabLabel: 'ANTARES',
      plateTitle: 'PLATE 01 // ANTARES',
      metaRight: `${tags.Antares} · MIT`,
      src: './assets/antares-crest-512.png',
      alt: 'Antares Winged Scorpion Crest',
      matBg: '#170102',
      caption: {
        en: 'Tri-Engine web security framework · Python 3.15+, Rust 12-feat, Go Proto v5.',
        id: 'Framework keamanan web Tri-Engine · Python 3.15+, Rust 12-fitur, Go Proto v5.',
      },
      href: STUDIO_LINKS.antaresSite,
    },
    {
      id: 'zerta',
      num: '02',
      tabLabel: 'ZERTA',
      plateTitle: 'PLATE 02 // WORKSTATION',
      metaRight: `${tags.Zerta} · GPL-3.0`,
      src: './assets/zerta-crest-512.png',
      alt: 'ZERTA Winged Terminal Crest',
      matBg: '#0b0b0b',
      caption: {
        en: 'Rust-native desktop terminal & 3D WGSL telemetry workstation · 0 unsafe.',
        id: 'Terminal desktop Rust-native & workstation telemetri 3D WGSL · 0 unsafe.',
      },
      href: STUDIO_LINKS.zertaSite,
    },
  ]

  const current = plates[plateIdx]

  return (
    <section
      className="hero-architectural"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        pointerRef.current.x = e.clientX - rect.left
        pointerRef.current.y = e.clientY - rect.top
        pointerRef.current.active = true
      }}
      onMouseLeave={() => {
        pointerRef.current.active = false
      }}
    >
      {/* Layered Astrolabe SVG + Interactive Gold-Dust Constellation Canvas */}
      <HeroBackground activeTheme={current.id} pointerRef={pointerRef} />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-14 pb-16 sm:px-10 sm:pt-20 sm:pb-22 lg:px-12 lg:pt-24 lg:pb-24">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:gap-x-14 lg:gap-y-9">
          {/* 1. Left Editorial Typography Column */}
          <div className="min-w-0 lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_ATELIER }}
              className="flex items-center gap-3.5"
            >
              <span
                aria-hidden="true"
                className="h-px w-8 shrink-0"
                style={{ backgroundColor: 'var(--gold)' }}
              />
              <span
                className="font-mono text-[11px] font-medium tracking-[0.22em] uppercase"
                style={{ color: 'var(--gold)' }}
              >
                Personal Open-Source Labs · Samasta Baskara
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE_ATELIER }}
              className="font-editorial mt-7 text-[48px] leading-[1.01] font-normal sm:text-[66px] lg:text-[78px]"
              style={{ color: 'var(--ink)' }}
            >
              {lang === 'id' ? (
                <>
                  Perangkat lunak sistem
                  <br />
                  &amp; keamanan, dirancang{' '}
                  <em className="italic" style={{ color: 'var(--gold-bright)' }}>
                    tanpa kebisingan.
                  </em>
                </>
              ) : (
                <>
                  Systems &amp; security
                  <br />
                  software, engineered{' '}
                  <em className="italic" style={{ color: 'var(--gold-bright)' }}>
                    without noise.
                  </em>
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE_ATELIER }}
              className="mt-7 max-w-xl text-[15.5px] leading-[1.72] sm:text-[17px]"
              style={{ color: 'var(--ink-2)' }}
            >
              {lang === 'id'
                ? 'VERDAMT adalah laboratorium rekayasa open-source independen oleh Samasta Baskara — membangun kakas keamanan web deterministik dan workstation desktop native dalam Rust, Go, dan Python dengan standar offline-first serta fail-closed.'
                : 'VERDAMT is an independent open-source engineering lab by Samasta Baskara — crafting deterministic web security tooling and native desktop systems in Rust, Go, and Python under strict offline-first, fail-closed guarantees.'}
            </motion.p>

            {/* Sharp Architectural Action Row — Side-by-side on Mobile & Desktop */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_ATELIER }}
              className="mt-9 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md px-3 py-3 text-[12.5px] font-medium transition-opacity hover:opacity-90 sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-sm"
                style={{ backgroundColor: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
              >
                <span>{lang === 'id' ? 'Jelajahi Proyek' : 'Explore Projects'}</span>
                <ArrowDown className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-y-0.5 sm:h-4 sm:w-4" />
              </a>

              <a
                href={STUDIO_LINKS.githubProfile}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md border px-3 py-3 text-[12.5px] font-medium transition-colors hover:border-[var(--gold)] hover:bg-[var(--gold-soft)] sm:gap-2 sm:px-5 sm:py-3.5 sm:text-sm"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink)',
                }}
              >
                <span>GitHub (@Verdamt)</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" style={{ color: 'var(--gold)' }} />
              </a>
            </motion.div>
          </div>

          {/* 2. Observatory Crest Frame Column (2nd on mobile, spans right side on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE_ATELIER }}
            className="min-w-0 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 lg:self-center"
          >
            <div
              className="crest-frame spotlight-surface rounded-xl"
              onMouseMove={handleSpotlight}
            >
              <span aria-hidden="true" className="crest-corner crest-corner-tl" />
              <span aria-hidden="true" className="crest-corner crest-corner-tr" />
              <span aria-hidden="true" className="crest-corner crest-corner-bl" />
              <span aria-hidden="true" className="crest-corner crest-corner-br" />

              {/* Plate Header Bar */}
              <div
                className="flex items-center justify-between gap-2 border-b px-5 py-3.5 font-mono text-[10.5px] tracking-[0.14em]"
                style={{ borderColor: 'var(--border)' }}
              >
                <span className="flex items-center gap-2" style={{ color: 'var(--gold)' }}>
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: 'var(--gold)' }}
                  />
                  <span>{current.plateTitle}</span>
                </span>
                <span style={{ color: 'var(--muted)' }}>{current.metaRight}</span>
              </div>

              {/* Centered Engraved Crest Stage with Subtle Rotating Orbital Dial */}
              <div className="p-6 sm:p-8">
                <button
                  type="button"
                  onClick={() => setPlateIdx((i) => (i + 1) % plates.length)}
                  title={lang === 'id' ? 'Klik untuk ganti crest' : 'Click to cycle crests'}
                  className="group relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-lg border transition-colors duration-300 cursor-pointer"
                  style={{
                    backgroundColor: current.matBg,
                    borderColor: 'var(--border)',
                  }}
                >
                  {/* Whisper-Thin Orbital Astronomical Compass Ring */}
                  <svg
                    viewBox="0 0 320 320"
                    aria-hidden="true"
                    className="orbital-ring pointer-events-none absolute inset-0 h-full w-full p-2 opacity-55"
                  >
                    <circle
                      cx="160"
                      cy="160"
                      r="150"
                      fill="none"
                      stroke="#C8AE74"
                      strokeOpacity="0.22"
                      strokeWidth="0.75"
                      strokeDasharray="2 7"
                    />
                    <line x1="160" y1="5" x2="160" y2="14" stroke="#C8AE74" strokeOpacity="0.45" strokeWidth="1" />
                    <line x1="160" y1="306" x2="160" y2="315" stroke="#C8AE74" strokeOpacity="0.45" strokeWidth="1" />
                    <line x1="5" y1="160" x2="14" y2="160" stroke="#C8AE74" strokeOpacity="0.45" strokeWidth="1" />
                    <line x1="306" y1="160" x2="315" y2="160" stroke="#C8AE74" strokeOpacity="0.45" strokeWidth="1" />
                  </svg>

                  <AnimatePresence mode="wait">
                    <motion.img
                      key={current.id}
                      src={current.src}
                      alt={current.alt}
                      width={512}
                      height={512}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.02 }}
                      transition={{ duration: 0.28, ease: EASE_ATELIER }}
                      className="relative z-10 h-[84%] w-[84%] object-contain transition-transform duration-500 group-hover:scale-[1.025]"
                    />
                  </AnimatePresence>
                </button>

                {/* Caption + Optional Quick Jump */}
                <div className="mt-5 flex min-h-[2.6rem] items-start justify-between gap-3">
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-2)' }}>
                    {pick(current.caption, lang)}
                  </p>
                  {current.href && (
                    <a
                      href={current.href}
                      aria-label={`Open ${current.tabLabel}`}
                      className="inline-flex shrink-0 items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-[10.5px] font-medium transition-colors hover:border-[var(--gold)] hover:bg-[var(--gold-soft)]"
                      style={{ borderColor: 'var(--border-strong)', color: 'var(--gold-bright)' }}
                    >
                      <span>Open</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>

              {/* 3-Emblem Hairline Index Selector */}
              <div
                className="grid grid-cols-3 divide-x border-t font-mono text-[11px]"
                style={{ borderColor: 'var(--border)' }}
                role="tablist"
                aria-label="VERDAMT Crest Collection"
              >
                {plates.map((pl, idx) => {
                  const active = idx === plateIdx
                  return (
                    <button
                      key={pl.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setPlateIdx(idx)}
                      className="relative flex items-center justify-center gap-1.5 px-3 py-3 transition-colors cursor-pointer hover:text-[var(--ink)]"
                      style={{
                        backgroundColor: active ? 'var(--gold-soft)' : 'transparent',
                        color: active ? 'var(--gold-bright)' : 'var(--muted)',
                        fontWeight: active ? 600 : 400,
                      }}
                    >
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute top-0 right-4 left-4 h-[1.5px]"
                          style={{ backgroundColor: 'var(--gold)' }}
                        />
                      )}
                      <span style={{ opacity: active ? 1 : 0.65 }}>{pl.num}</span>
                      <span>{pl.tabLabel}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </motion.div>

          {/* 3. Studio Colophon Box (below Plate on mobile, bottom-left under CTAs on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: EASE_ATELIER }}
            className="min-w-0 lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start"
          >
            <div
              className="studio-plate spotlight-surface grid grid-cols-3 divide-x rounded-lg font-mono backdrop-blur-md"
              style={{
                backgroundColor: 'color-mix(in srgb, var(--surface) 86%, transparent)',
                borderColor: 'var(--border)',
              }}
              onMouseMove={handleSpotlight}
            >
              <div className="px-3 py-3.5 sm:px-5 sm:py-4">
                <div className="text-[9.5px] uppercase tracking-[0.14em] sm:text-[10.5px]" style={{ color: 'var(--gold)' }}>
                  {lang === 'id' ? 'Pendiri' : 'Founder'}
                </div>
                <div className="mt-1.5 text-[11px] font-medium leading-snug sm:text-xs" style={{ color: 'var(--ink)' }}>
                  Samasta Baskara
                </div>
              </div>
              <div className="px-3 py-3.5 sm:px-5 sm:py-4" style={{ borderColor: 'var(--border)' }}>
                <div className="text-[9.5px] uppercase tracking-[0.14em] sm:text-[10.5px]" style={{ color: 'var(--gold)' }}>
                  {lang === 'id' ? 'Mesin Inti' : 'Core Stack'}
                </div>
                <div className="mt-1.5 text-[11px] font-medium leading-snug sm:text-xs" style={{ color: 'var(--ink)' }}>
                  Rust · Go · Python
                </div>
              </div>
              <div className="px-3 py-3.5 sm:px-5 sm:py-4" style={{ borderColor: 'var(--border)' }}>
                <div className="text-[9.5px] uppercase tracking-[0.14em] sm:text-[10.5px]" style={{ color: 'var(--gold)' }}>
                  {lang === 'id' ? 'Lisensi' : 'Licenses'}
                </div>
                <div className="mt-1.5 text-[11px] font-medium leading-snug sm:text-xs" style={{ color: 'var(--ink)' }}>
                  MIT &amp; GPL-3.0
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 8-Item Infinite Editorial Ticker Strip (Sponsor-Style Smooth Marquee) */}
      <div
        className="ticker-surface relative z-10 border-y"
        style={{ borderColor: 'var(--border)' }}
        aria-label={lang === 'id' ? 'Ringkasan standar rekayasa VERDAMT' : 'VERDAMT studio engineering standards'}
      >
        <div className="marquee-mask mx-auto max-w-[1680px]">
          <div className="marquee-track">
            {[0, 1].map((half) => (
              <div
                key={half}
                className="flex shrink-0 items-stretch"
                aria-hidden={half === 1 ? true : undefined}
              >
                {STUDIO_FACTS.map((fact) => (
                  <div
                    key={`${half}-${fact.value}`}
                    className="flex shrink-0 items-center"
                  >
                    <div className="ticker-item flex items-center gap-4 px-7 py-5 sm:px-9 sm:py-5.5">
                      <span
                        className="tabular whitespace-nowrap font-mono text-base font-semibold sm:text-lg"
                        style={{ color: 'var(--ink)' }}
                      >
                        {fact.value}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-7 w-px shrink-0"
                        style={{ backgroundColor: 'var(--border)' }}
                      />
                      <div className="whitespace-nowrap">
                        <div
                          className="text-xs font-medium sm:text-[13px]"
                          style={{ color: 'var(--gold)' }}
                        >
                          {pick(fact.label, lang)}
                        </div>
                        <div
                          className="mt-0.5 font-mono text-[10.5px]"
                          style={{ color: 'var(--muted)' }}
                        >
                          {pick(fact.detail, lang)}
                        </div>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rotate-45"
                      style={{ backgroundColor: 'var(--gold)', opacity: 0.55 }}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
