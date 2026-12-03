import { ArrowLeft, ArrowRight } from 'lucide-react'
import { type PageRoute, useApp } from '../context/AppContext'
import { NAV_COPY, pick } from '../i18n/translations'

const PAGE_ORDER: PageRoute[] = ['overview', 'architecture', 'benchmarks', 'cli', 'install']

const PAGE_HINTS: Record<PageRoute, { en: string; id: string }> = {
  overview: { en: 'Product showcase & core pillars', id: 'Pratinjau produk & pilar utama' },
  architecture: { en: 'Tri-Engine, 8 pillars & fail-closed OPSEC', id: 'Tri-Engine, 8 pilar & OPSEC fail-closed' },
  benchmarks: { en: 'Measured speedups & 429 rate curve', id: 'Percepatan terukur & kurva rate 429' },
  cli: { en: '7 modes, CLI builder, flags & doctor', id: '7 mode, CLI builder, flag & doctor' },
  install: { en: 'One-command setup & 18 attack vectors', id: 'Setup satu perintah & 18 vektor serangan' },
}

export function PageFlowNav() {
  const { lang, page, navigate } = useApp()
  const idx = PAGE_ORDER.indexOf(page)
  const prev = idx > 0 ? PAGE_ORDER[idx - 1] : null
  const next = idx < PAGE_ORDER.length - 1 ? PAGE_ORDER[idx + 1] : null

  return (
    <nav
      aria-label="Page sequence"
      className="mx-auto max-w-7xl px-6 pb-20 sm:px-10 lg:px-12"
    >
      <div className="grid gap-4 border-t pt-10 sm:grid-cols-2" style={{ borderColor: 'var(--border)' }}>
        {prev ? (
          <button
            type="button"
            onClick={() => navigate(prev)}
            className="card-interactive group flex items-center justify-between rounded-2xl px-6 py-5 text-left cursor-pointer"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px]" style={{ color: 'var(--muted)' }}>
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                <span>{lang === 'id' ? 'Sebelumnya' : 'Previous'}</span>
              </div>
              <div className="mt-1.5 text-base font-semibold" style={{ color: 'var(--ink)' }}>
                {pick(NAV_COPY[prev], lang)}
              </div>
              <div className="mt-0.5 text-xs" style={{ color: 'var(--muted)' }}>
                {pick(PAGE_HINTS[prev], lang)}
              </div>
            </div>
          </button>
        ) : (
          <div className="hidden sm:block" />
        )}

        {next && (
          <button
            type="button"
            onClick={() => navigate(next)}
            className="card-interactive group flex items-center justify-end rounded-2xl px-6 py-5 text-right cursor-pointer"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px]" style={{ color: 'var(--accent)' }}>
                <span>{lang === 'id' ? 'Lanjutkan ke' : 'Next'}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
              <div className="mt-1.5 text-base font-semibold" style={{ color: 'var(--ink)' }}>
                {pick(NAV_COPY[next], lang)}
              </div>
              <div className="mt-0.5 text-xs" style={{ color: 'var(--muted)' }}>
                {pick(PAGE_HINTS[next], lang)}
              </div>
            </div>
          </button>
        )}
      </div>
    </nav>
  )
}
