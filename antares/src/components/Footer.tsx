import { ArrowUpRight } from 'lucide-react'
import { useApp } from '../context/AppContext'
import {
  GITHUB_PROFILE_URL,
  PORTAL_URL,
  WORKSPACE_VERSION,
} from '../i18n/translations'

export function Footer() {
  const { lang } = useApp()

  return (
    <footer
      className="border-t py-10 sm:py-12"
      style={{ borderColor: 'rgba(200, 174, 116, 0.14)' }}
    >
      <div className="mx-auto flex max-w-[1380px] flex-col items-center justify-between gap-5 px-4 text-center sm:flex-row sm:px-10 sm:text-left lg:px-14">
        <div className="flex items-center gap-3">
          <img
            src="./assets/antares-mark-128.webp"
            alt="Antares"
            width={28}
            height={28}
            loading="lazy"
            decoding="async"
            className="h-7 w-7 rounded-md border object-cover"
            style={{ borderColor: 'var(--border)' }}
          />
          <div>
            <div className="font-mono text-[11px] font-semibold tracking-[0.2em]" style={{ color: 'var(--ink)' }}>
              VERDAMT / ANTARES{' '}
              <span style={{ color: 'var(--sage-bright)' }}>v{WORKSPACE_VERSION}</span>
            </div>
            <div className="mt-0.5 font-mono text-[10px]" style={{ color: 'var(--muted)' }}>
              {lang === 'id'
                ? 'Oleh Samasta Baskara · Silent · Precise · Relentless.'
                : 'By Samasta Baskara · Silent · Precise · Relentless.'}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 font-mono text-[11px]">
          <a
            href={PORTAL_URL}
            className="inline-flex items-center gap-1 transition-colors hover:text-[var(--gold-bright)]"
            style={{ color: 'var(--ink-2)' }}
          >
            <span>VERDAMT Portal</span>
            <ArrowUpRight className="h-3 w-3" style={{ color: 'var(--gold)' }} />
          </a>
          <a
            href="https://verdamt.github.io/Zerta/"
            className="inline-flex items-center gap-1 transition-colors hover:text-[var(--gold-bright)]"
            style={{ color: 'var(--ink-2)' }}
          >
            <span>ZERTA</span>
            <ArrowUpRight className="h-3 w-3" style={{ color: 'var(--gold)' }} />
          </a>
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-[var(--gold-bright)]"
            style={{ color: 'var(--ink-2)' }}
          >
            <span>GitHub (@Verdamt)</span>
            <ArrowUpRight className="h-3 w-3" style={{ color: 'var(--gold)' }} />
          </a>
          <span style={{ color: 'var(--muted)' }}>Private Repo · Authorized Use</span>
        </div>
      </div>
    </footer>
  )
}
