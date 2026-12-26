import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { type Lang, STUDIO_LINKS } from '../data/studio'
import { ScrollProgressBar } from './MotionPrimitives'

interface NavbarProps {
  lang: Lang
  onToggleLang: () => void
}

const NAV_ITEMS = [
  { href: '#principles', en: 'Principles', id: 'Prinsip' },
  { href: '#projects', en: 'Projects', id: 'Proyek' },
  { href: '#ecosystem', en: 'Directory', id: 'Direktori' },
  { href: '#about', en: 'Lab', id: 'Lab' },
] as const

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg) 86%, transparent)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between gap-4 px-6 sm:px-10 lg:px-12">
        {/* Studio Monogram & Wordmark */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-3 transition-opacity hover:opacity-90"
        >
          <img
            src="./assets/verdamt-mark-128.webp"
            alt="VERDAMT"
            width={34}
            height={34}
            decoding="async"
            className="h-8.5 w-8.5 rounded-md border object-cover"
            style={{ borderColor: 'var(--gold-ring)' }}
          />
          <div className="flex items-baseline gap-2">
            <span
              className="font-mono text-[13.5px] font-semibold tracking-[0.22em]"
              style={{ color: 'var(--ink)' }}
            >
              VERDAMT
            </span>
            <span
              aria-hidden="true"
              className="hidden font-mono text-xs sm:inline"
              style={{ color: 'var(--border-strong)' }}
            >
              /
            </span>
            <span
              className="hidden font-mono text-[10.5px] tracking-[0.18em] uppercase sm:inline"
              style={{ color: 'var(--gold)' }}
            >
              LABS
            </span>
          </div>
        </a>

        {/* Quiet Architectural Navigation */}
        <nav className="hidden items-center gap-1.5 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3.5 py-2 text-[13px] tracking-wide transition-colors hover:bg-[var(--gold-soft)] hover:text-[var(--ink)]"
              style={{ color: 'var(--ink-2)' }}
            >
              {lang === 'id' ? item.id : item.en}
            </a>
          ))}
        </nav>

        {/* Sharp Architectural Controls */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Toggle Language EN / ID"
            className="inline-flex items-center gap-1 rounded-md border px-3 py-1.5 font-mono text-[11px] transition-colors hover:border-[var(--gold)] hover:bg-[var(--gold-soft)] cursor-pointer"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--muted)',
            }}
          >
            <span style={{ color: lang === 'en' ? 'var(--gold-bright)' : 'var(--muted)', fontWeight: lang === 'en' ? 600 : 400 }}>
              EN
            </span>
            <span aria-hidden="true">/</span>
            <span style={{ color: lang === 'id' ? 'var(--gold-bright)' : 'var(--muted)', fontWeight: lang === 'id' ? 600 : 400 }}>
              ID
            </span>
          </button>

          <a
            href={STUDIO_LINKS.githubProfile}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-md border px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-[var(--gold)] hover:bg-[var(--gold-soft)] sm:inline-flex"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink)',
            }}
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--gold)' }} />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-md border md:hidden cursor-pointer"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--ink)',
            }}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          className="border-t px-6 py-4 md:hidden"
          style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3.5 py-2.5 text-sm transition-colors hover:bg-[var(--gold-soft)]"
                style={{ color: 'var(--ink-2)' }}
              >
                {lang === 'id' ? item.id : item.en}
              </a>
            ))}
            <a
              href={STUDIO_LINKS.githubProfile}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-between border-t px-3.5 pt-3.5 pb-1 text-sm"
              style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
            >
              <span>GitHub (@Verdamt)</span>
              <ArrowUpRight className="h-4 w-4" style={{ color: 'var(--gold)' }} />
            </a>
          </div>
        </div>
      )}

      <ScrollProgressBar />
    </header>
  )
}
