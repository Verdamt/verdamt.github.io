import { useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { type Lang, STUDIO_FACTS, STUDIO_LINKS, pick } from '../data/studio'

const EASE_ATELIER: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface HeroSectionProps {
  lang: Lang
  tags: { Snipe: string; Zerta: string }
}

interface CrestPlate {
  id: 'verdamt' | 'snipe' | 'zerta'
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

export function HeroSection({ lang, tags }: HeroSectionProps) {
  const [plateIdx, setPlateIdx] = useState(0)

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
      id: 'snipe',
      num: '01',
      tabLabel: 'SNIPE',
      plateTitle: 'PLATE 01 // ANTARES',
      metaRight: `${tags.Snipe} · MIT`,
      src: './assets/snipe-crest-512.png',
      alt: 'Verdamt-Snipe ANTARES Winged Scorpion Crest',
      matBg: '#170102',
      caption: {
        en: 'Tri-Engine web security framework · Python 3.15+, Rust 12-feat, Go Proto v5.',
        id: 'Framework keamanan web Tri-Engine · Python 3.15+, Rust 12-fitur, Go Proto v5.',
      },
      href: STUDIO_LINKS.snipeSite,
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
    <section className="hero-architectural">
      <div className="mx-auto max-w-7xl px-6 pt-14 pb-16 sm:px-10 sm:pt-20 sm:pb-22 lg:px-12 lg:pt-24 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Typography Column */}
          <div className="min-w-0 lg:col-span-7">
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
                {lang === 'id'
                  ? 'Personal Open-Source Labs · Samasta Baskara'
                  : 'Personal Open-Source Labs · Samasta Baskara'}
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

            {/* Sharp Architectural Action Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_ATELIER }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-md px-6 py-3.5 text-sm font-medium transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
              >
                <span>{lang === 'id' ? 'Jelajahi Proyek' : 'Explore Projects'}</span>
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>

              <a
                href={STUDIO_LINKS.githubProfile}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border px-5 py-3.5 text-sm font-medium transition-colors hover:border-[var(--gold)] hover:bg-[var(--gold-soft)]"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink)',
                }}
              >
                <span>GitHub (@Verdamt)</span>
                <ArrowUpRight className="h-4 w-4" style={{ color: 'var(--gold)' }} />
              </a>
            </motion.div>

            {/* Quiet Studio Colophon Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-11 grid grid-cols-3 gap-4 border-t pt-6 font-mono text-[11px]"
              style={{ borderColor: 'var(--border)' }}
            >
              <div>
                <div className="uppercase tracking-[0.14em]" style={{ color: 'var(--muted)' }}>
                  {lang === 'id' ? 'Pendiri' : 'Founder'}
                </div>
                <div className="mt-1 font-medium" style={{ color: 'var(--ink)' }}>
                  Samasta Baskara
                </div>
              </div>
              <div>
                <div className="uppercase tracking-[0.14em]" style={{ color: 'var(--muted)' }}>
                  {lang === 'id' ? 'Mesin Inti' : 'Core Stack'}
                </div>
                <div className="mt-1 font-medium" style={{ color: 'var(--ink)' }}>
                  Rust · Go · Python
                </div>
              </div>
              <div>
                <div className="uppercase tracking-[0.14em]" style={{ color: 'var(--muted)' }}>
                  {lang === 'id' ? 'Lisensi' : 'Licenses'}
                </div>
                <div className="mt-1 font-medium" style={{ color: 'var(--ink)' }}>
                  MIT &amp; GPL-3.0
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Observatory Crest Frame Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE_ATELIER }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="crest-frame rounded-xl">
              <span aria-hidden="true" className="crest-corner crest-corner-tl" />
              <span aria-hidden="true" className="crest-corner crest-corner-tr" />
              <span aria-hidden="true" className="crest-corner crest-corner-bl" />
              <span aria-hidden="true" className="crest-corner crest-corner-br" />

              {/* Plate Header Bar */}
              <div
                className="flex items-center justify-between gap-2 border-b px-5 py-3.5 font-mono text-[10.5px] tracking-[0.14em]"
                style={{ borderColor: 'var(--border)' }}
              >
                <span style={{ color: 'var(--gold)' }}>{current.plateTitle}</span>
                <span style={{ color: 'var(--muted)' }}>{current.metaRight}</span>
              </div>

              {/* Centered Engraved Crest Stage */}
              <div className="p-6 sm:p-8">
                <div
                  className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-lg border transition-colors duration-300"
                  style={{
                    backgroundColor: current.matBg,
                    borderColor: 'var(--border)',
                  }}
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={current.id}
                      src={current.src}
                      alt={current.alt}
                      width={512}
                      height={512}
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.01 }}
                      transition={{ duration: 0.28, ease: EASE_ATELIER }}
                      className="h-[88%] w-[88%] object-contain"
                    />
                  </AnimatePresence>
                </div>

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
                      className="flex items-center justify-center gap-1.5 px-3 py-3 transition-colors cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--gold-soft)' : 'transparent',
                        color: active ? 'var(--gold-bright)' : 'var(--muted)',
                        fontWeight: active ? 600 : 400,
                      }}
                    >
                      <span style={{ opacity: active ? 1 : 0.65 }}>{pl.num}</span>
                      <span>{pl.tabLabel}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Infinite Editorial Ticker Strip (Sponsor-Style Smooth Marquee) */}
      <div
        className="border-y"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--recessed)' }}
        aria-label={lang === 'id' ? 'Ringkasan standar rekayasa VERDAMT' : 'VERDAMT studio engineering standards'}
      >
        <div className="marquee-mask mx-auto max-w-[1600px]">
          <div className="marquee-track">
            {[0, 1].map((half) => (
              <div
                key={half}
                className="flex shrink-0 items-stretch"
                aria-hidden={half === 1 ? true : undefined}
              >
                {[0, 1].map((rep) =>
                  STUDIO_FACTS.map((fact) => (
                    <div
                      key={`${half}-${rep}-${fact.value}`}
                      aria-hidden={half === 1 || rep === 1 ? true : undefined}
                      className="flex shrink-0 items-center"
                    >
                      <div className="flex items-center gap-4 px-8 py-5 sm:px-10 sm:py-6">
                        <span
                          className="tabular whitespace-nowrap font-mono text-lg font-semibold sm:text-xl"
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
                            className="mt-0.5 font-mono text-[11px]"
                            style={{ color: 'var(--muted)' }}
                          >
                            {pick(fact.detail, lang)}
                          </div>
                        </div>
                      </div>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rotate-45"
                        style={{ backgroundColor: 'var(--border-strong)' }}
                      />
                    </div>
                  )),
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
