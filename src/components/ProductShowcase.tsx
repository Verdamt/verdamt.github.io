import { type MouseEvent, type PointerEvent, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, Image as ImageIcon, Lock, SlidersHorizontal } from 'lucide-react'
import { type FlagshipProduct, type Lang, pick } from '../data/studio'
import { CardHeroBackground } from './CardHeroBackground'
import { RevealInView } from './MotionPrimitives'
import { ZertaPreviewFrame } from './ZertaPreviewFrame'

interface ProductShowcaseProps {
  product: FlagshipProduct
  lang: Lang
  liveVersion: string
  delay?: number
}

type SlideMode = 'specs' | 'preview'

function handleSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

export function ProductShowcase({ product, lang, liveVersion, delay = 0 }: ProductShowcaseProps) {
  const [copied, setCopied] = useState(false)
  const [slide, setSlide] = useState<SlideMode>('specs')
  const [previewMounted, setPreviewMounted] = useState(false)
  const copyTimerRef = useRef<number | null>(null)
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    if (slide === 'preview') setPreviewMounted(true)
  }, [slide])

  const versionLabel = product.codename ? `${liveVersion} ${product.codename}` : liveVersion
  const isPreview = slide === 'preview'
  const isAntares = product.id === 'antares'
  const stageBg = isAntares ? 'rgba(15, 3, 4, 0.58)' : 'rgba(6, 6, 8, 0.62)'
  const innerPanelBg = isAntares ? 'rgba(20, 4, 6, 0.72)' : 'rgba(8, 8, 11, 0.76)'
  const tagBg = isAntares ? 'rgba(25, 5, 6, 0.76)' : 'rgba(10, 10, 13, 0.8)'
  const cardBorder = isAntares ? 'rgba(200, 174, 116, 0.34)' : 'rgba(200, 174, 116, 0.26)'

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  const handleCopy = () => {
    navigator.clipboard?.writeText(product.quickCmd).catch(() => {})
    setCopied(true)
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current)
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false)
      copyTimerRef.current = null
    }, 1800)
  }

  const toggleSlide = () => {
    setSlide((prev) => (prev === 'specs' ? 'preview' : 'specs'))
  }

  // Optional natural horizontal swipe gesture on the middle stage (ignoring clicks on interactive controls)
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
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      if (dx < 0 && slide === 'specs') setSlide('preview')
      else if (dx > 0 && slide === 'preview') setSlide('specs')
    }
  }

  return (
    <RevealInView delay={delay} className="h-full">
      <article
        className="studio-plate spotlight-surface relative flex h-full flex-col overflow-hidden rounded-xl border p-4 sm:p-7 xl:p-8"
        style={{
          backgroundColor: isAntares ? '#130405' : '#050507',
          borderColor: cardBorder,
          boxShadow: isAntares
            ? '0 1px 0 rgba(230, 209, 158, 0.16) inset, 0 -1px 0 rgba(8, 2, 3, 0.96) inset, 0 32px 68px -24px rgba(0, 0, 0, 0.96)'
            : '0 1px 0 rgba(200, 174, 116, 0.14) inset, 0 -1px 0 rgba(2, 2, 4, 0.96) inset, 0 32px 68px -24px rgba(0, 0, 0, 0.96)',
        }}
        onMouseMove={handleSpotlight}
      >
        {/* Per-Project Live Hero Backdrop (Antares: Oxblood + Scorpius · ZERTA: Obsidian + Silicon Die) */}
        <CardHeroBackground variant={product.id} />

        {/* Subtle Architectural Corner Ticks */}
        <span aria-hidden="true" className="crest-corner crest-corner-tl z-10" />
        <span aria-hidden="true" className="crest-corner crest-corner-tr z-10" />
        <span aria-hidden="true" className="crest-corner crest-corner-bl z-10" />
        <span aria-hidden="true" className="crest-corner crest-corner-br z-10" />

        <div className="relative z-10 flex h-full min-w-0 flex-col">
          {/* ZONE A — Fixed Identity Header */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
              <span
                className="font-mono text-xs font-semibold tracking-[0.14em]"
                style={{ color: 'var(--gold)' }}
              >
                {product.index}
              </span>
              <span aria-hidden="true" className="h-3 w-px" style={{ backgroundColor: 'var(--border-strong)' }} />
              <span
                className="inline-flex items-center rounded-sm border px-2 py-0.5 font-mono text-[10.5px] font-medium sm:px-2.5 sm:text-[11px]"
                style={{
                  backgroundColor: product.accentSoft,
                  borderColor: 'var(--border)',
                  color: product.accent,
                }}
              >
                {versionLabel}
              </span>
              <span className="font-mono text-[10.5px] sm:text-[11px]" style={{ color: 'var(--muted)' }}>
                {pick(product.category, lang)} · {product.license}
              </span>
            </div>

            <div className="mt-3.5 flex items-center gap-3 sm:mt-4 sm:gap-3.5">
              <img
                src={product.iconSrc}
                alt={product.name}
                width={44}
                height={44}
                loading="lazy"
                decoding="async"
                className="h-10 w-10 shrink-0 rounded-lg border object-cover sm:h-11 sm:w-11"
                style={{ borderColor: 'var(--gold-ring)' }}
              />
              <div className="min-w-0">
                <h3
                  className="font-editorial text-[1.75rem] font-normal leading-tight sm:text-3xl xl:text-[2.15rem]"
                  style={{ color: 'var(--ink)' }}
                >
                  {product.name}
                </h3>
                <p className="mt-0.5 text-[11.5px] leading-snug sm:text-[13px]" style={{ color: 'var(--muted)' }}>
                  {pick(product.subtitle, lang)}
                </p>
              </div>
            </div>

            <p className="mt-3.5 text-[13px] leading-[1.64] sm:mt-4 sm:text-sm sm:leading-[1.68]" style={{ color: 'var(--ink-2)' }}>
              {pick(product.summary, lang)}
            </p>
          </div>

          {/* ZONE B — Interactive Swipeable Dual-Face Stage (Specs <-> Photo/Workstation Preview) */}
          <div
            className="mt-4 flex min-w-0 flex-1 flex-col justify-between rounded-lg border p-3.5 sm:mt-5 sm:p-5"
            style={{
              backgroundColor: stageBg,
              borderColor: 'rgba(200, 174, 116, 0.18)',
            }}
            onPointerDown={handleStagePointerDown}
            onPointerUp={handleStagePointerUp}
            onPointerCancel={() => {
              pointerStartRef.current = null
            }}
          >
            {/* Zero-Jump CSS Grid Overlay Stack: explicit grid-cols-1 + min-w-0 prevents horizontal clipping on mobile */}
            <div className="grid min-w-0 flex-1 grid-cols-1 items-center overflow-hidden">
              {/* Slide 1 — Technical Specs (Metrics + Highlights + Stack Tags) */}
              <div
                aria-hidden={isPreview}
                inert={isPreview}
                className={`swipe-slide-panel col-start-1 row-start-1 flex h-full w-full min-w-0 flex-col justify-center gap-4 sm:gap-6 ${
                  isPreview
                    ? 'pointer-events-none -translate-x-[104%] opacity-0'
                    : 'pointer-events-auto translate-x-0 opacity-100'
                }`}
              >
                {/* 3 Verified Metrics Strip */}
                <div
                  className="grid min-w-0 grid-cols-3 divide-x rounded-md border"
                  style={{
                    backgroundColor: innerPanelBg,
                    borderColor: 'rgba(200, 174, 116, 0.16)',
                  }}
                >
                  {product.metrics.map((m) => (
                    <div key={m.value} className="min-w-0 px-2 py-2.5 sm:px-3 sm:py-3.5 xl:px-4 xl:py-4">
                      <div
                        className="tabular whitespace-nowrap font-mono text-[12.5px] font-semibold sm:text-base xl:text-[19px]"
                        style={{ color: 'var(--ink)' }}
                      >
                        {m.value}
                      </div>
                      <div className="mt-0.5 text-[9.5px] leading-tight sm:mt-1 sm:text-[10.5px] sm:leading-snug xl:text-[11.5px]" style={{ color: 'var(--muted)' }}>
                        {pick(m.label, lang)}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Key Capabilities */}
                <ul className="space-y-2.5 sm:space-y-3">
                  {product.highlights.map((hl) => (
                    <li
                      key={hl.en}
                      className="flex items-start gap-2 text-[12px] leading-[1.55] sm:gap-2.5 sm:text-xs sm:leading-relaxed xl:text-[13.5px]"
                      style={{ color: 'var(--ink-2)' }}
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        style={{ color: 'var(--gold)' }}
                      />
                      <span className="min-w-0">{pick(hl, lang)}</span>
                    </li>
                  ))}
                </ul>

                {/* Stack Tags */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {product.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm border px-2 py-0.5 font-mono text-[10px] sm:px-2.5 sm:py-1 sm:text-[11px]"
                      style={{
                        backgroundColor: tagBg,
                        borderColor: 'rgba(200, 174, 116, 0.16)',
                        color: 'var(--ink-2)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Slide 2 — Visual Documentation / Live Preview */}
              <div
                aria-hidden={!isPreview}
                inert={!isPreview}
                className={`swipe-slide-panel col-start-1 row-start-1 flex h-full w-full min-w-0 items-center ${
                  isPreview
                    ? 'pointer-events-auto translate-x-0 opacity-100'
                    : 'pointer-events-none translate-x-[104%] opacity-0'
                }`}
              >
                {product.id === 'antares' ? (
                  <a
                    href={product.siteUrl}
                    className="frame-shadow group block w-full min-w-0 overflow-hidden rounded-lg border transition-colors hover:border-[var(--gold-ring)]"
                    style={{ backgroundColor: '#0c0d10', borderColor: 'rgba(255, 255, 255, 0.14)' }}
                    aria-label="Open Antares live showcase"
                  >
                    <div
                      className="flex min-w-0 items-center justify-between gap-2 border-b px-3 py-2 font-mono text-[9.5px] sm:px-3.5 sm:text-[10px]"
                      style={{
                        borderColor: 'var(--border)',
                        backgroundColor: 'var(--recessed)',
                        color: 'var(--muted)',
                      }}
                    >
                      <span className="min-w-0 truncate">verdamt.github.io/Antares/ · Textual 30 FPS Cockpit</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        style={{ color: 'var(--gold)' }}
                      />
                    </div>
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      {previewMounted && (
                        <img
                          src="./assets/antares-cockpit-v044-r2.webp"
                          alt="Antares v0.4.4 Hybrid Textual TUI Cockpit"
                          width={1280}
                          height={768}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
                        />
                      )}
                    </div>
                    <div
                      className="flex items-center justify-between gap-2 border-t px-3 py-2 font-mono text-[9px] sm:hidden"
                      style={{
                        borderColor: 'var(--border)',
                        backgroundColor: 'var(--recessed)',
                        color: 'var(--muted)',
                      }}
                    >
                      <span className="truncate">{lang === 'id' ? 'Ketuk untuk buka showcase penuh' : 'Tap to open full showcase'}</span>
                      <span style={{ color: 'var(--gold)' }}>{versionLabel}</span>
                    </div>
                  </a>
                ) : (
                  <div className="w-full min-w-0">
                    <ZertaPreviewFrame lang={lang} />
                  </div>
                )}
              </div>
            </div>

            {/* Stage Footer Bar: Slide Indicator (Left) + Tactile Swipe Button (Bottom-Right) */}
            <div
              className="mt-4 flex items-center justify-between gap-3 border-t pt-3"
              style={{ borderColor: 'rgba(255, 255, 255, 0.08)' }}
            >
              {/* Slide Position Indicator */}
              <div className="flex items-center gap-2 font-mono text-[10.5px]">
                <span style={{ color: 'var(--muted)' }}>{isPreview ? '02 / 02' : '01 / 02'}</span>
                <div className="flex items-center gap-1.5" role="tablist" aria-label={`${product.name} view mode`}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={!isPreview}
                    aria-label={`Show ${product.name} specifications`}
                    onClick={() => setSlide('specs')}
                    className="h-1.5 rounded-full transition-all cursor-pointer"
                    style={{
                      width: !isPreview ? '20px' : '6px',
                      backgroundColor: !isPreview ? '#ffffff' : 'rgba(255, 255, 255, 0.24)',
                    }}
                  />
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isPreview}
                    aria-label={`Show ${product.name} visual preview`}
                    onClick={() => setSlide('preview')}
                    className="h-1.5 rounded-full transition-all cursor-pointer"
                    style={{
                      width: isPreview ? '20px' : '6px',
                      backgroundColor: isPreview ? '#ffffff' : 'rgba(255, 255, 255, 0.24)',
                    }}
                  />
                </div>
              </div>

              {/* Bottom-Right Swipe Toggle Button */}
              <button
                type="button"
                onClick={toggleSlide}
                aria-pressed={isPreview}
                data-swipe-toggle={product.id}
                className="group inline-flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-[11px] font-medium transition-all cursor-pointer hover:border-white/45 hover:bg-white/[0.08]"
                style={{
                  backgroundColor: isPreview ? 'rgba(200, 174, 116, 0.14)' : innerPanelBg,
                  borderColor: isPreview ? 'rgba(230, 209, 158, 0.42)' : 'rgba(200, 174, 116, 0.24)',
                  color: '#f2efe9',
                }}
              >
                {isPreview ? (
                  <>
                    <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                    <SlidersHorizontal className="h-3 w-3 opacity-80" />
                    <span>{lang === 'id' ? 'Lihat Spek' : 'Back to Specs'}</span>
                  </>
                ) : (
                  <>
                    <ImageIcon className="h-3.5 w-3.5" style={{ color: 'var(--gold-bright)' }} />
                    <span>{lang === 'id' ? 'Swipe Foto' : 'Swipe Preview'}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* ZONE C — Fixed Bottom Quick-Start Command Bar & Architectural CTAs */}
          <div className="mt-4 sm:mt-5">
            <div
              className="flex min-w-0 items-center justify-between gap-2.5 rounded-md border px-3 py-2 font-mono text-[10.5px] sm:gap-3 sm:px-3.5 sm:py-2.5 sm:text-[11px]"
              style={{
                backgroundColor: isAntares ? 'rgba(17, 3, 5, 0.82)' : 'rgba(5, 5, 7, 0.86)',
                borderColor: 'rgba(200, 174, 116, 0.18)',
              }}
            >
              <code className="min-w-0 truncate" style={{ color: 'var(--ink-2)' }}>
                <span style={{ color: 'var(--gold)' }}>$</span> {product.quickCmd}
              </code>
              <button
                type="button"
                onClick={handleCopy}
                aria-label={`Copy ${product.name} install command`}
                className="inline-flex shrink-0 items-center gap-1 rounded-sm px-2 py-1 text-[10px] font-medium transition-colors hover:bg-[var(--gold-soft)] cursor-pointer sm:text-[10.5px]"
                style={{ color: copied ? 'var(--gold-bright)' : 'var(--muted)' }}
              >
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                <span>{copied ? (lang === 'id' ? 'Tersalin' : 'Copied') : lang === 'id' ? 'Salin' : 'Copy'}</span>
              </button>
            </div>

            <div className="mt-4 grid grid-cols-[1fr_auto] items-center gap-2.5 sm:mt-5 sm:flex sm:flex-wrap sm:gap-3">
              <a
                href={product.siteUrl}
                className="group inline-flex items-center justify-center gap-1.5 rounded-md px-3.5 py-2.5 text-[13px] font-medium whitespace-nowrap transition-opacity hover:opacity-90 sm:gap-2 sm:px-5 sm:text-sm"
                style={{ backgroundColor: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
              >
                <span>{pick(product.ctaLabel, lang)}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
              </a>

              <a
                href={product.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-md border px-3.5 py-2.5 text-[13px] font-medium whitespace-nowrap transition-colors hover:border-[var(--gold)] hover:bg-[var(--gold-soft)] sm:px-4 sm:text-sm"
                style={{
                  backgroundColor: isAntares ? 'rgba(25, 5, 6, 0.78)' : 'rgba(10, 10, 13, 0.82)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink)',
                }}
              >
                {product.isPrivateRepo ? (
                  <>
                    <Lock className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--gold)' }} />
                    <span>{lang === 'id' ? 'Repo Privat' : 'Private Repo'}</span>
                  </>
                ) : (
                  <>
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--gold)' }} />
                  </>
                )}
              </a>
            </div>
          </div>
        </div>
      </article>
    </RevealInView>
  )
}
