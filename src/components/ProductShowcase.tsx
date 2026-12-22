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
      <article className="card-elevated overflow-hidden rounded-[26px] p-6 sm:p-9 lg:p-11">
        <div className="grid items-center gap-9 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Information Column */}
          <div className="min-w-0 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="font-mono text-xs font-semibold"
                style={{ color: 'var(--muted)' }}
              >
                {product.index}
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium"
                style={{ backgroundColor: product.accentSoft, color: product.accent }}
              >
                <span>{versionLabel}</span>
              </span>
              <span
                className="rounded-full border px-2.5 py-0.5 font-mono text-[10.5px]"
                style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
              >
                {pick(product.category, lang)} · {product.license}
              </span>
            </div>

            <div className="mt-5 flex items-center gap-3.5">
              <img
                src={product.iconSrc}
                alt={product.name}
                className="h-11 w-11 rounded-xl border object-cover"
                style={{ borderColor: 'var(--border)' }}
              />
              <div>
                <h3 className="text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
                  {product.name}
                </h3>
                <p className="mt-0.5 text-xs sm:text-[13.5px]" style={{ color: 'var(--muted)' }}>
                  {pick(product.subtitle, lang)}
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed sm:text-[15.5px]" style={{ color: 'var(--ink-2)' }}>
              {pick(product.summary, lang)}
            </p>

            {/* 3 Verified Metrics */}
            <div
              className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border p-4"
              style={{ backgroundColor: 'var(--recessed)', borderColor: 'var(--border)' }}
            >
              {product.metrics.map((m) => (
                <div key={m.value}>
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
                    style={{ color: product.accent }}
                  />
                  <span>{pick(hl, lang)}</span>
                </li>
              ))}
            </ul>

            {/* Stack Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {product.stack.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border px-2.5 py-1 font-mono text-[11px]"
                  style={{
                    backgroundColor: 'var(--subtle)',
                    borderColor: 'var(--border)',
                    color: 'var(--ink-2)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={product.siteUrl}
                className="group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
              >
                <span>{pick(product.ctaLabel, lang)}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href={product.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border px-5 py-3 text-sm font-medium transition-colors hover:bg-[var(--subtle)]"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--ink)',
                }}
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--muted)' }} />
              </a>
            </div>
          </div>

          {/* Visual Preview Column */}
          <div className="min-w-0 lg:col-span-6">
            {product.id === 'snipe' ? (
              <a
                href={product.siteUrl}
                className="group block overflow-hidden rounded-2xl border transition-colors hover:border-[var(--border-strong)]"
                style={{ backgroundColor: '#111114', borderColor: 'var(--border)' }}
                aria-label="Open Verdamt-Snipe live showcase"
              >
                <div
                  className="flex items-center justify-between border-b px-4 py-2.5 font-mono text-[10.5px]"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--recessed)', color: 'var(--muted)' }}
                >
                  <span className="truncate">verdamt.github.io/Snipe/ · Textual 30 FPS Cockpit</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
