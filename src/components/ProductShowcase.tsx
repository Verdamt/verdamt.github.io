import { type MouseEvent, type PointerEvent, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, Image as ImageIcon, SlidersHorizontal } from 'lucide-react'
import { type FlagshipProduct, type Lang, pick } from '../data/studio'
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
  const copyTimerRef = useRef<number | null>(null)
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null)

  const versionLabel = product.codename ? `${liveVersion} ${product.codename}` : liveVersion
  const isPreview = slide === 'preview'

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
        className="studio-plate project-showcase-plate spotlight-surface flex h-full flex-col rounded-xl p-6 sm:p-7 xl:p-8"
        onMouseMove={handleSpotlight}
      >
        <div className="relative z-10 flex h-full flex-col">
          {/* ZONE A — Fixed Identity Header */}
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="font-mono text-xs font-semibold tracking-[0.14em]"
                style={{ color: 'var(--gold)' }}
              >
                {product.index}
              </span>
              <span aria-hidden="true" className="h-3 w-px" style={{ backgroundColor: 'var(--border-strong)' }} />
              <span
                className="inline-flex items-center rounded-sm border px-2.5 py-0.5 font-mono text-[11px] font-medium"
                style={{
                  backgroundColor: product.accentSoft,
                  borderColor: 'var(--border)',
                  color: product.accent,
                }}
              >
                {versionLabel}
              </span>
              <span className="font-mono text-[11px]" style={{ color: 'var(--muted)' }}>
                {pick(product.category, lang)} · {product.license}
              </span>
            </div>

            <div className="mt-4 flex items-center gap-3.5">
              <img
                src={product.iconSrc}
                alt={product.name}
                width={44}
                height={44}
                className="h-11 w-11 shrink-0 rounded-lg border object-cover"
                style={{ borderColor: 'var(--gold-ring)' }}
              />
              <div className="min-w-0">
                <h3
                  className="font-editorial text-3xl font-normal leading-tight xl:text-[2.15rem]"
                  style={{ color: 'var(--ink)' }}
                >
                  {product.name}
                </h3>
                <p className="mt-0.5 text-xs leading-snug sm:text-[13px]" style={{ color: 'var(--muted)' }}>
                  {pick(product.subtitle, lang)}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-[1.68]" style={{ color: 'var(--ink-2)' }}>
              {pick(product.summary, lang)}
            </p>
          </div>

          {/* ZONE B — Interactive Swipeable Dual-Face Stage (Specs <-> Photo/Workstation Preview) */}
          <div
            className="mt-5 flex flex-1 flex-col justify-between rounded-lg border p-4 sm:p-5"
            style={{
              backgroundColor: 'rgba(3, 6, 13, 0.7)',
              borderColor: 'rgba(255, 255, 255, 0.09)',
            }}
            onPointerDown={handleStagePointerDown}
            onPointerUp={handleStagePointerUp}
            onPointerCancel={() => {
              pointerStartRef.current = null
            }}
          >
            {/* Zero-Jump CSS Grid Overlay Stack: both faces share row-1 col-1 so height never shifts */}
            <div className="grid flex-1 items-center overflow-hidden">
              {/* Slide 1 — Technical Specs (Metrics + Highlights + Stack Tags) */}
              <div
                aria-hidden={isPreview}
                inert={isPreview}
                className={`swipe-slide-panel col-start-1 row-start-1 flex h-full flex-col justify-between ${
                  isPreview
                    ? 'pointer-events-none -translate-x-[104%] opacity-0'
                    : 'pointer-events-auto translate-x-0 opacity-100'
                }`}
              >
                <div>
                  {/* 3 Verified Metrics Strip */}
                  <div
                    className="grid grid-cols-3 divide-x rounded-md border"
                    style={{
                      backgroundColor: 'rgba(6, 10, 20, 0.85)',
                      borderColor: 'rgba(255, 255, 255, 0.09)',
                    }}
                  >
                    {product.metrics.map((m) => (
                      <div key={m.value} className="px-2.5 py-3 xl:px-3.5">
                        <div
                          className="tabular font-mono text-[15px] font-semibold xl:text-[17px]"
                          style={{ color: 'var(--ink)' }}
                        >
                          {m.value}
                        </div>
                        <div className="mt-0.5 text-[10.5px] leading-snug xl:text-[11px]" style={{ color: 'var(--muted)' }}>
                          {pick(m.label, lang)}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Key Capabilities */}
                  <ul className="mt-4 space-y-2.5">
                    {product.highlights.map((hl) => (
                      <li
                        key={hl.en}
                        className="flex items-start gap-2.5 text-xs leading-relaxed xl:text-[13px]"
                        style={{ color: 'var(--ink-2)' }}
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          style={{ color: 'var(--gold)' }}
                        />
                        <span>{pick(hl, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stack Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5 pt-1">
                  {product.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm border px-2.5 py-1 font-mono text-[10.5px]"
                      style={{
                        backgroundColor: 'rgba(8, 14, 28, 0.82)',
                        borderColor: 'rgba(255, 255, 255, 0.08)',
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
                className={`swipe-slide-panel col-start-1 row-start-1 flex h-full w-full items-center ${
                  isPreview
                    ? 'pointer-events-auto translate-x-0 opacity-100'
                    : 'pointer-events-none translate-x-[104%] opacity-0'
                }`}
              >
                {product.id === 'snipe' ? (
                  <a
                    href={product.siteUrl}
                    className="frame-shadow group block w-full overflow-hidden rounded-lg border transition-colors hover:border-[var(--gold-ring)]"
                    style={{ backgroundColor: '#0c0d10', borderColor: 'rgba(255, 255, 255, 0.14)' }}
                    aria-label="Open Verdamt-Snipe live showcase"
                  >
                    <div
                      className="flex items-center justify-between border-b px-3.5 py-2 font-mono text-[10px]"
                      style={{
                        borderColor: 'var(--border)',
                        backgroundColor: 'var(--recessed)',
                        color: 'var(--muted)',
                      }}
                    >
                      <span className="truncate">verdamt.github.io/Snipe/ · Textual 30 FPS Cockpit</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        style={{ color: 'var(--gold)' }}
                      />
                    </div>
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src="./assets/snipe-cockpit.png"
                        alt="Verdamt-Snipe Hybrid Textual TUI Cockpit"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
                      />
                    </div>
                  </a>
                ) : (
                  <div className="w-full">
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
                  backgroundColor: isPreview ? 'rgba(255, 255, 255, 0.09)' : 'rgba(10, 18, 36, 0.9)',
                  borderColor: isPreview ? 'rgba(255, 255, 255, 0.36)' : 'rgba(255, 255, 255, 0.2)',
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
          <div className="mt-5">
            <div
              className="flex items-center justify-between gap-3 rounded-md border px-3.5 py-2.5 font-mono text-[11px]"
              style={{
                backgroundColor: 'rgba(4, 7, 15, 0.85)',
                borderColor: 'rgba(255, 255, 255, 0.1)',
              }}
            >
              <code className="truncate" style={{ color: 'var(--ink-2)' }}>
                <span style={{ color: 'var(--gold)' }}>$</span> {product.quickCmd}
              </code>
              <button
                type="button"
                onClick={handleCopy}
                aria-label={`Copy ${product.name} install command`}
                className="inline-flex shrink-0 items-center gap-1 rounded-sm px-2 py-1 text-[10.5px] font-medium transition-colors hover:bg-[var(--gold-soft)] cursor-pointer"
                style={{ color: copied ? 'var(--gold-bright)' : 'var(--muted)' }}
              >
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                <span>{copied ? (lang === 'id' ? 'Tersalin' : 'Copied') : lang === 'id' ? 'Salin' : 'Copy'}</span>
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={product.siteUrl}
                className="group inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
              >
                <span>{pick(product.ctaLabel, lang)}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href={product.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border px-4 py-2.5 text-sm font-medium transition-colors hover:border-[var(--gold)] hover:bg-[var(--gold-soft)]"
                style={{
                  backgroundColor: 'rgba(8, 14, 28, 0.72)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink)',
                }}
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--gold)' }} />
              </a>
            </div>
          </div>
        </div>
      </article>
    </RevealInView>
  )
}
