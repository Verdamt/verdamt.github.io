import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { type FlagshipProduct, type Lang, pick } from '../data/studio'
import { RevealInView } from './MotionPrimitives'
import { ZertaPreviewFrame } from './ZertaPreviewFrame'

interface ProductShowcaseProps {
  product: FlagshipProduct
  lang: Lang
  liveVersion: string
}

export function ProductShowcase({ product, lang, liveVersion }: ProductShowcaseProps) {
  const versionLabel = product.codename ? `${liveVersion} ${product.codename}` : liveVersion

  return (
    <RevealInView>
      <article className="studio-plate overflow-hidden rounded-xl p-6 sm:p-9 lg:p-11">
        <div className="grid items-center gap-9 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Information Column */}
          <div className="min-w-0 lg:col-span-6">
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
              <span
                className="font-mono text-[11px]"
                style={{ color: 'var(--muted)' }}
              >
                {pick(product.category, lang)} · {product.license}
              </span>
            </div>

            <div className="mt-5 flex items-center gap-4">
              <img
                src={product.iconSrc}
                alt={product.name}
                width={46}
                height={46}
                className="h-11.5 w-11.5 rounded-lg border object-cover"
                style={{ borderColor: 'var(--gold-ring)' }}
              />
              <div>
                <h3
                  className="font-editorial text-3xl font-normal leading-tight sm:text-4xl"
                  style={{ color: 'var(--ink)' }}
                >
                  {product.name}
                </h3>
                <p className="mt-0.5 text-xs sm:text-[13.5px]" style={{ color: 'var(--muted)' }}>
                  {pick(product.subtitle, lang)}
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-[1.72] sm:text-[15px]" style={{ color: 'var(--ink-2)' }}>
              {pick(product.summary, lang)}
            </p>

            {/* 3 Verified Metrics — Hairline Divided Telemetry Strip */}
            <div
              className="mt-6 grid grid-cols-3 divide-x rounded-lg border"
              style={{ backgroundColor: 'var(--recessed)', borderColor: 'var(--border)' }}
            >
              {product.metrics.map((m) => (
                <div key={m.value} className="px-3.5 py-3.5 sm:px-4">
                  <div
                    className="tabular font-mono text-base font-semibold sm:text-lg"
                    style={{ color: 'var(--ink)' }}
                  >
                    {m.value}
                  </div>
                  <div className="mt-0.5 text-[11px]" style={{ color: 'var(--muted)' }}>
                    {pick(m.label, lang)}
                  </div>
                </div>
              ))}
            </div>

            {/* Key Capabilities */}
            <ul className="mt-6 space-y-2.5">
              {product.highlights.map((hl) => (
                <li
                  key={hl.en}
                  className="flex items-start gap-2.5 text-xs leading-relaxed sm:text-[13.5px]"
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

            {/* Stack Tags */}
            <div className="mt-6 flex flex-wrap gap-1.5">
              {product.stack.map((tag) => (
                <span
                  key={tag}
                  className="rounded-sm border px-2.5 py-1 font-mono text-[10.5px]"
                  style={{
                    backgroundColor: 'var(--recessed)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-2)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Sharp Architectural Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={product.siteUrl}
                className="group inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-medium transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
              >
                <span>{pick(product.ctaLabel, lang)}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href={product.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border px-4.5 py-3 text-sm font-medium transition-colors hover:border-[var(--gold)] hover:bg-[var(--gold-soft)]"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink)',
                }}
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--gold)' }} />
              </a>
            </div>
          </div>

          {/* Visual Preview Column */}
          <div className="min-w-0 lg:col-span-6">
            {product.id === 'snipe' ? (
              <a
                href={product.siteUrl}
                className="frame-shadow group block overflow-hidden rounded-lg border transition-colors hover:border-[var(--gold-ring)]"
                style={{ backgroundColor: '#0c0d10', borderColor: 'var(--border)' }}
                aria-label="Open Verdamt-Snipe live showcase"
              >
                <div
                  className="flex items-center justify-between border-b px-4 py-2.5 font-mono text-[10.5px]"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--recessed)', color: 'var(--muted)' }}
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
              <ZertaPreviewFrame lang={lang} />
            )}
          </div>
        </div>
      </article>
    </RevealInView>
  )
}
