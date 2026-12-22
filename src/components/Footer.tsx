import { ArrowUpRight } from 'lucide-react'
import { type Lang, STUDIO_LINKS } from '../data/studio'

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="border-t py-14" style={{ borderColor: 'var(--border)' }}>
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <img
              src="./assets/verdamt-mark-128.png"
              alt="VERDAMT"
              width={38}
              height={38}
              className="h-9.5 w-9.5 rounded-lg border object-cover"
              style={{ borderColor: 'var(--border-strong)' }}
            />
            <div>
              <div
                className="font-mono text-sm font-semibold tracking-[0.18em]"
                style={{ color: 'var(--ink)' }}
              >
                VERDAMT
              </div>
              <div className="mt-0.5 text-xs" style={{ color: 'var(--muted)' }}>
                {lang === 'id'
                  ? 'Personal Open-Source Labs oleh '
                  : 'Personal Open-Source Labs by '}
                <a
                  href={STUDIO_LINKS.githubProfile}
                  target="_blank"
                  rel="author noreferrer"
                  className="font-medium underline decoration-transparent underline-offset-4 transition-colors hover:text-[var(--ink)] hover:decoration-current"
                  style={{ color: 'var(--ink-2)' }}
                >
                  Samasta Baskara
                </a>
              </div>
            </div>
          </div>

          <div
            className="flex flex-wrap items-center gap-6 text-xs sm:text-[13px]"
            style={{ color: 'var(--muted)' }}
          >
            <a href="#products" className="transition-colors hover:text-[var(--ink)]">
              {lang === 'id' ? 'Produk' : 'Products'}
            </a>
            <a href="#principles" className="transition-colors hover:text-[var(--ink)]">
              {lang === 'id' ? 'Prinsip' : 'Principles'}
            </a>
            <a
              href={STUDIO_LINKS.snipeSite}
              className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink)]"
            >
              <span>Verdamt-Snipe</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={STUDIO_LINKS.zertaSite}
              className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink)]"
            >
              <span>ZERTA</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={STUDIO_LINKS.githubProfile}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink)]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <p
          className="mt-9 border-t pt-6 text-xs leading-relaxed"
          style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
        >
          {lang === 'id'
            ? 'Seluruh proyek di bawah VERDAMT dirilis sebagai perangkat lunak open-source (MIT & GPL-3.0) tanpa skrip pelacakan atau telemetri eksternal.'
            : 'All software under VERDAMT is published as auditable open source (MIT & GPL-3.0). Static site with zero analytics or tracking scripts.'}
        </p>
      </div>
    </footer>
  )
}
