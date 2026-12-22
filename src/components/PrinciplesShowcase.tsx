import { type KeyboardEvent, type MouseEvent, type PointerEvent, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import {
  ENGINEERING_PRINCIPLES,
  type Lang,
  STACK_DISCIPLINES,
  pick,
} from '../data/studio'
import { RevealInView } from './MotionPrimitives'

interface PrinciplesShowcaseProps {
  lang: Lang
}

function handleSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

export function PrinciplesShowcase({ lang }: PrinciplesShowcaseProps) {
  const [activeIdx, setActiveIdx] = useState(0)
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null)
  const total = ENGINEERING_PRINCIPLES.length

  const goPrev = () => {
    setActiveIdx((prev) => (prev - 1 + total) % total)
  }

  const goNext = () => {
    setActiveIdx((prev) => (prev + 1) % total)
  }

  const handleStagePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null
    if (target?.closest('button, a')) return
    pointerStartRef.current = { x: e.clientX, y: e.clientY }
  }

  const handleStagePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current
    pointerStartRef.current = null
    if (!start) return
    const dx = e.clientX - start.x
    const dy = e.clientY - start.y
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      if (dx < 0) goNext()
      else goPrev()
    }
  }

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goNext()
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goPrev()
    }
  }

  return (
    <div className="mt-10 space-y-6 sm:mt-12 sm:space-y-7">
      {/* 1. Native Systems Stack — Sponsor-Style Running Marquee Inside a Machined Glass Card */}
      <RevealInView>
        <div
          className="studio-plate project-showcase-plate spotlight-surface overflow-hidden rounded-xl"
          onMouseMove={handleSpotlight}
        >
          {/* Subtle Architectural Card Top Bar */}
          <div
            className="flex items-center justify-between gap-3 border-b px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] sm:px-6"
            style={{
              borderColor: 'rgba(255, 255, 255, 0.08)',
              backgroundColor: 'rgba(3, 6, 13, 0.6)',
              color: 'var(--muted)',
            }}
          >
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--gold-bright)' }}
              />
              <span style={{ color: 'var(--ink-2)' }}>
                {lang === 'id' ? 'Stack Sistem Native' : 'Native Systems Stack'}
              </span>
            </div>
            <span className="hidden sm:inline">Rust · Go · Python · WGSL</span>
            <span className="sm:hidden">04 Core</span>
          </div>

          {/* Seamless Infinite Running Marquee — Identical to Hero Top Sponsor Ticker, Contained Inside Card */}
          <div
            className="ticker-surface marquee-mask"
            aria-label="Core engineering stack disciplines"
          >
            <div className="marquee-track stack-marquee-track">
              {[0, 1].map((half) => (
                <div
                  key={half}
                  className="flex shrink-0 items-stretch"
                  aria-hidden={half === 1 ? true : undefined}
                >
                  {STACK_DISCIPLINES.map((disc, idx) => (
                    <div
                      key={`${half}-${disc.lang}`}
                      className="flex shrink-0 items-center"
                    >
                      <div className="ticker-item flex items-center gap-4 px-7 py-5 sm:px-9 sm:py-5.5">
                        <div className="flex items-baseline gap-2 whitespace-nowrap">
                          <span
                            className="font-mono text-[10px]"
                            style={{ color: 'var(--muted)' }}
                          >
                            0{idx + 1}
                          </span>
                          <span
                            className="font-mono text-base font-semibold sm:text-lg"
                            style={{ color: 'var(--ink)' }}
                          >
                            {disc.lang}
                          </span>
                        </div>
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
                            {disc.spec}
                          </div>
                          <div
                            className="mt-0.5 font-mono text-[10.5px]"
                            style={{ color: 'var(--muted)' }}
                          >
                            {pick(disc.role, lang)}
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
      </RevealInView>

      {/* 2. Interactive Principles 01–04 — Clickable Tabs + Tactile Swipe Carousel Card */}
      <RevealInView delay={0.06}>
        <div
          className="studio-plate project-showcase-plate spotlight-surface overflow-hidden rounded-xl"
          onMouseMove={handleSpotlight}
          onPointerDown={handleStagePointerDown}
          onPointerUp={handleStagePointerUp}
          onPointerCancel={() => {
            pointerStartRef.current = null
          }}
        >
          {/* Top Selectable 01–04 Index Tabs ("bisa pencet") */}
          <div
            role="tablist"
            aria-label={lang === 'id' ? 'Daftar prinsip rekayasa' : 'Engineering principles'}
            className="grid grid-cols-2 border-b lg:grid-cols-4"
            style={{
              borderColor: 'rgba(255, 255, 255, 0.09)',
              backgroundColor: 'rgba(3, 6, 13, 0.62)',
            }}
          >
            {ENGINEERING_PRINCIPLES.map((p, idx) => {
              const selected = idx === activeIdx
              const borderCls =
                idx === 0
                  ? ''
                  : idx === 1
                    ? 'border-l'
                    : idx === 2
                      ? 'border-t lg:border-t-0 lg:border-l'
                      : 'border-t border-l lg:border-t-0'
              return (
                <button
                  key={p.num}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  data-principle-tab={p.num}
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={handleTabKeyDown}
                  className={`relative flex items-center gap-2.5 px-3.5 py-3 text-left transition-colors cursor-pointer sm:px-5 sm:py-3.5 ${borderCls}`}
                  style={{
                    borderColor: 'rgba(255, 255, 255, 0.08)',
                    backgroundColor: selected ? 'rgba(255, 255, 255, 0.06)' : 'transparent',
                  }}
                >
                  <span
                    className="font-mono text-[11px] font-semibold tracking-[0.14em]"
                    style={{ color: selected ? 'var(--gold-bright)' : 'var(--muted)' }}
                  >
                    {p.num}
                  </span>
                  <span
                    className="min-w-0 truncate text-xs font-medium sm:text-[13px]"
                    style={{ color: selected ? '#ffffff' : 'var(--ink-2)' }}
                  >
                    {pick(p.title, lang)}
                  </span>
                  {/* Active Bottom Indicator Hairline */}
                  {selected && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 bottom-0 left-3 h-[1.5px]"
                      style={{
                        background:
                          'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.85), transparent)',
                      }}
                    />
                  )}
                </button>
              )
            })}
          </div>

          {/* Center Zero-Jump Swipeable Slide Viewport */}
          <div className="relative z-10 p-5 sm:p-8 lg:p-10">
            <div className="grid min-w-0 grid-cols-1 items-center overflow-hidden">
              {ENGINEERING_PRINCIPLES.map((p, idx) => {
                const isActive = idx === activeIdx
                const offsetClass = isActive
                  ? 'pointer-events-auto translate-x-0 opacity-100'
                  : idx < activeIdx
                    ? 'pointer-events-none -translate-x-[104%] opacity-0'
                    : 'pointer-events-none translate-x-[104%] opacity-0'
                return (
                  <div
                    key={p.num}
                    role="tabpanel"
                    aria-hidden={!isActive}
                    inert={!isActive}
                    className={`swipe-slide-panel col-start-1 row-start-1 w-full min-w-0 ${offsetClass}`}
                  >
                    <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center md:gap-10">
                      <div className="min-w-0 max-w-3xl">
                        <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] uppercase">
                          <span style={{ color: 'var(--gold-bright)' }}>
                            {lang === 'id' ? `Prinsip ${p.num}` : `Principle ${p.num}`}
                          </span>
                          <span aria-hidden="true" className="h-px w-6" style={{ backgroundColor: 'rgba(255, 255, 255, 0.28)' }} />
                          <span style={{ color: 'var(--muted)' }}>VERDAMT STANDARD</span>
                        </div>

                        <h3
                          className="font-editorial mt-3.5 text-3xl font-normal leading-[1.1] sm:text-4xl lg:text-[2.65rem]"
                          style={{ color: '#ffffff' }}
                        >
                          {pick(p.title, lang)}
                        </h3>

                        <p
                          className="mt-4 text-sm leading-[1.78] sm:text-[15.5px]"
                          style={{ color: 'rgba(226, 232, 244, 0.84)' }}
                        >
                          {pick(p.body, lang)}
                        </p>
                      </div>

                      {/* Subtle Architectural Engraved Index Watermark on Desktop */}
                      <div
                        aria-hidden="true"
                        className="hidden shrink-0 select-none font-editorial text-[6.5rem] leading-none lg:block"
                        style={{
                          color: 'rgba(255, 255, 255, 0.06)',
                          textShadow: '0 2px 0 rgba(2, 4, 8, 0.9)',
                        }}
                      >
                        {p.num}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Bottom Swipe Controls Bar (Slide Indicator Left + Prev / Next Swipe Buttons Right) */}
            <div
              className="mt-7 flex items-center justify-between gap-2 border-t pt-4 sm:mt-8 sm:gap-3 sm:pt-5"
              style={{ borderColor: 'rgba(255, 255, 255, 0.09)' }}
            >
              {/* Slide Counter + Interactive Pill Dots */}
              <div className="flex items-center gap-2 font-mono text-[10.5px] sm:gap-3 sm:text-[11px]">
                <span className="whitespace-nowrap" style={{ color: 'var(--muted)' }}>
                  0{activeIdx + 1} / 0{total}
                </span>
                <div className="flex items-center gap-1.5">
                  {ENGINEERING_PRINCIPLES.map((p, idx) => {
                    const selected = idx === activeIdx
                    return (
                      <button
                        key={p.num}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        aria-label={`Go to principle ${p.num}: ${pick(p.title, lang)}`}
                        className="h-1.5 rounded-full transition-all cursor-pointer"
                        style={{
                          width: selected ? '18px' : '6px',
                          backgroundColor: selected ? '#ffffff' : 'rgba(255, 255, 255, 0.24)',
                        }}
                      />
                    )
                  })}
                </div>
              </div>

              {/* Tactile Prev / Next Swipe Buttons */}
              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  data-principle-prev
                  aria-label={lang === 'id' ? 'Prinsip sebelumnya' : 'Previous principle'}
                  className="group inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 font-mono text-[10.5px] font-medium transition-all cursor-pointer hover:border-white/45 hover:bg-white/[0.08] sm:gap-1.5 sm:px-3 sm:text-[11px]"
                  style={{
                    backgroundColor: 'rgba(8, 15, 30, 0.88)',
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                    color: '#f2efe9',
                  }}
                >
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  <span>Prev</span>
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  data-principle-next
                  aria-label={lang === 'id' ? 'Prinsip berikutnya' : 'Next principle'}
                  className="group inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 font-mono text-[10.5px] font-medium transition-all cursor-pointer hover:border-white/50 hover:bg-white/[0.1] sm:gap-1.5 sm:px-3.5 sm:text-[11px]"
                  style={{
                    backgroundColor: 'rgba(13, 24, 48, 0.92)',
                    borderColor: 'rgba(255, 255, 255, 0.28)',
                    color: '#ffffff',
                  }}
                >
                  <span className="sm:hidden">{lang === 'id' ? 'Swipe' : 'Swipe'}</span>
                  <span className="hidden sm:inline">{lang === 'id' ? 'Swipe Lanjut' : 'Swipe Next'}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </RevealInView>
    </div>
  )
}
