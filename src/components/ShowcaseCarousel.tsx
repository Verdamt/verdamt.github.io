import { useEffect, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Cpu,
  FileCheck2,
  Maximize2,
  Pause,
  Play,
  Radar,
  ShieldCheck,
  X,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { REAL_SCREENSHOTS } from '../data/tuiDoctor'
import { pick } from '../i18n/translations'

interface CarouselSlide {
  id: string
  kind: 'image' | 'pipeline'
  badge: string
  title: { en: string; id: string }
  caption: { en: string; id: string }
  src?: string
  meta: string
}

const SLIDES: CarouselSlide[] = [
  {
    id: 'cockpit',
    kind: 'image',
    badge: 'Live TUI · 30 FPS',
    title: REAL_SCREENSHOTS[0].title,
    caption: REAL_SCREENSHOTS[0].caption,
    src: REAL_SCREENSHOTS[0].src,
    meta: REAL_SCREENSHOTS[0].meta,
  },
  {
    id: 'doctor',
    kind: 'image',
    badge: 'Preflight · Lockstep',
    title: REAL_SCREENSHOTS[1].title,
    caption: REAL_SCREENSHOTS[1].caption,
    src: REAL_SCREENSHOTS[1].src,
    meta: REAL_SCREENSHOTS[1].meta,
  },
  {
    id: 'report',
    kind: 'image',
    badge: 'HTML · PDF · SARIF',
    title: REAL_SCREENSHOTS[2].title,
    caption: REAL_SCREENSHOTS[2].caption,
    src: REAL_SCREENSHOTS[2].src,
    meta: REAL_SCREENSHOTS[2].meta,
  },
  {
    id: 'pipeline',
    kind: 'pipeline',
    badge: '4-Phase Engine Flow',
    title: {
      en: 'Deterministic Pipeline Anatomy (Mode 5 Full)',
      id: 'Anatomi Pipeline Deterministik (Mode 5 Full)',
    },
    caption: {
      en: 'From Phase 0 port discovery through Rust SimHash dedupe, Go Proto v4 fuzzing, and fail-closed verdamt.evidence/v1 verification.',
      id: 'Dari penemuan port Phase 0 hingga dedupe SimHash Rust, fuzzing Go Proto v4, dan verifikasi fail-closed verdamt.evidence/v1.',
    },
    meta: 'modes/full_scan.py · verdamt.evidence/v1',
  },
]

const PIPELINE_STEPS = [
  {
    phase: 'PHASE 0–1',
    title: 'Surface & Recon',
    engine: 'naabu · subfinder · httpx · Rust 7.22× WAF Hygiene',
    metric: '17 Origin OSINT',
    icon: Radar,
    tone: 'var(--accent)',
    bg: 'var(--accent-soft)',
  },
  {
    phase: 'PHASE 2',
    title: 'App, SPA & Params',
    engine: '10 Playwright SharedPool · Rust 37.84× SimHash · Go fuzz_batch',
    metric: '<400 MB RSS',
    icon: Cpu,
    tone: 'var(--blue)',
    bg: 'var(--blue-soft)',
  },
  {
    phase: 'PHASE 3',
    title: 'Active & Poisoning',
    engine: '18 Attack Vectors · Dual-Role IDOR · Adaptive 429 Breaker',
    metric: '591 = 591 Budget',
    icon: ShieldCheck,
    tone: 'var(--sage)',
    bg: 'var(--sage-soft)',
  },
  {
    phase: 'PHASE 4–5',
    title: 'Proof & Reporting',
    engine: 'verdamt.evidence/v1 Gate · PEP 750 HTML · Offline PDF · SARIF',
    metric: '0 Unbacked FPs',
    icon: FileCheck2,
    tone: 'var(--sage)',
    bg: 'var(--sage-soft)',
  },
]

export function ShowcaseCarousel() {
  const { lang } = useApp()
  const [idx, setIdx] = useState(0)
  const [autoPlay, setAutoPlay] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [zoomed, setZoomed] = useState(false)

  const current = SLIDES[idx]
  const prev = () => setIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length)
  const next = () => setIdx((i) => (i + 1) % SLIDES.length)

  useEffect(() => {
    if (!autoPlay || hovered || zoomed) return
    const timer = window.setInterval(() => {
      setIdx((i) => (i + 1) % SLIDES.length)
    }, 4500)
    return () => window.clearInterval(timer)
  }, [autoPlay, hovered, zoomed])

  useEffect(() => {
    if (!zoomed) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(false)
      if (e.key === 'ArrowLeft') setIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length)
      if (e.key === 'ArrowRight') setIdx((i) => (i + 1) % SLIDES.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoomed])

  return (
    <section
      className="mx-auto max-w-7xl px-6 pb-20 sm:px-10 sm:pb-28 lg:px-12"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top Carousel Header Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span
            className="rounded-full px-3 py-1 font-mono text-[11px] font-semibold"
            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            {current.badge}
          </span>
          <span className="text-sm font-medium" style={{ color: 'var(--ink)' }}>
            {pick(current.title, lang)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoPlay((v) => !v)}
            aria-label={autoPlay ? 'Pause slideshow' : 'Play slideshow'}
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-[var(--subtle)] cursor-pointer"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink-2)' }}
          >
            {autoPlay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{autoPlay ? (lang === 'id' ? 'Jeda' : 'Pause') : 'Autoplay'}</span>
          </button>

          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="flex h-8 w-8 items-center justify-center rounded-full border transition-colors hover:bg-[var(--subtle)] cursor-pointer"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="flex h-8 w-8 items-center justify-center rounded-full border transition-colors hover:bg-[var(--subtle)] cursor-pointer"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Sliding Track Viewport */}
      <div
        className="frame-shadow relative overflow-hidden rounded-[24px] border"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${idx * 100}%)` }}
        >
          {SLIDES.map((slide) => (
            <div key={slide.id} className="w-full shrink-0">
              {slide.kind === 'image' && slide.src ? (
                <div className="relative aspect-[16/9.5] w-full overflow-hidden bg-[#111114]">
                  <img
                    src={slide.src}
                    alt={pick(slide.title, lang)}
                    className="h-full w-full object-cover object-top"
                  />
                  <button
                    type="button"
                    onClick={() => setZoomed(true)}
                    aria-label={lang === 'id' ? 'Perbesar tampilan' : 'Zoom preview'}
                    className="absolute right-5 bottom-5 inline-flex items-center gap-1.5 rounded-full bg-black/72 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition-transform hover:scale-105 cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>{lang === 'id' ? 'Perbesar' : 'Inspect'}</span>
                  </button>
                </div>
              ) : (
                <div
                  className="flex min-h-[340px] flex-col justify-center gap-10 p-6 sm:aspect-[16/9.5] sm:p-10 lg:p-14"
                  style={{ backgroundColor: 'var(--surface-tint)' }}
                >
                  <div>
                    <span
                      className="inline-flex items-center rounded-full px-3 py-1 font-mono text-xs font-semibold"
                      style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      v0.4.2 ANTARES · END-TO-END FLOW
                    </span>
                    <h3 className="mt-4 text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
                      {pick(slide.title, lang)}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm" style={{ color: 'var(--ink-2)' }}>
                      {pick(slide.caption, lang)}
                    </p>
                  </div>

                  <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {PIPELINE_STEPS.map((st) => {
                      const Icon = st.icon
                      return (
                        <div
                          key={st.phase}
                          className="card-elevated flex flex-col justify-between rounded-2xl p-5"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className="flex h-9 w-9 items-center justify-center rounded-xl"
                                style={{ backgroundColor: st.bg, color: st.tone }}
                              >
                                <Icon className="h-4.5 w-4.5" />
                              </span>
                              <span className="font-mono text-[10.5px] font-semibold" style={{ color: 'var(--muted)' }}>
                                {st.phase}
                              </span>
                            </div>
                            <div className="mt-4 text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                              {st.title}
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-2)' }}>
                              {st.engine}
                            </p>
                          </div>
                          <div
                            className="mt-4 inline-flex w-fit rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold"
                            style={{ backgroundColor: st.bg, color: st.tone }}
                          >
                            {st.metric}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Card Selector Strip Underneath */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {SLIDES.map((s, i) => {
          const active = i === idx
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setIdx(i)}
              className="group rounded-2xl border p-4 text-left transition-all cursor-pointer"
              style={{
                backgroundColor: active ? 'var(--surface)' : 'color-mix(in srgb, var(--surface) 55%, transparent)',
                borderColor: active ? 'var(--accent)' : 'var(--border)',
                boxShadow: active ? 'var(--shadow-card)' : 'none',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="font-mono text-[10.5px] font-semibold"
                  style={{ color: active ? 'var(--accent)' : 'var(--muted)' }}
                >
                  0{i + 1} · {s.badge}
                </span>
                <span
                  className="h-2 w-2 rounded-full transition-colors"
                  style={{ backgroundColor: active ? 'var(--accent)' : 'var(--border-strong)' }}
                />
              </div>
              <div className="mt-1.5 line-clamp-1 text-xs font-semibold sm:text-[13px]" style={{ color: 'var(--ink)' }}>
                {pick(s.title, lang)}
              </div>
            </button>
          )
        })}
      </div>

      <p className="mt-4 text-center text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--muted)' }}>
        {pick(current.caption, lang)}
      </p>

      {/* Lightbox Modal for Real Screenshots */}
      {zoomed && current.kind === 'image' && current.src && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomed(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-6xl overflow-auto rounded-2xl border p-4 sm:p-5"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3.5 flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                  {pick(current.title, lang)}
                </div>
                <div className="font-mono text-xs" style={{ color: 'var(--muted)' }}>
                  {current.meta} · {idx + 1}/{SLIDES.length}
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous preview"
                  className="rounded-full p-2 transition-colors hover:bg-[var(--subtle)] cursor-pointer"
                  style={{ color: 'var(--ink)' }}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next preview"
                  className="rounded-full p-2 transition-colors hover:bg-[var(--subtle)] cursor-pointer"
                  style={{ color: 'var(--ink)' }}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomed(false)}
                  aria-label="Close preview"
                  className="rounded-full p-2 transition-colors hover:bg-[var(--subtle)] cursor-pointer"
                  style={{ color: 'var(--ink)' }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <img src={current.src} alt={pick(current.title, lang)} className="w-full rounded-xl" />
          </div>
        </div>
      )}
    </section>
  )
}
