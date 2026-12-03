import { ArrowUpRight } from 'lucide-react'
import { useApp } from '../context/AppContext'

export function Footer() {
  const { lang, navigate } = useApp()

  return (
    <footer className="border-t py-16" style={{ borderColor: 'var(--border)' }}>
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <img src="./assets/logo.jpeg" alt="Verdamt-Snipe" className="h-9 w-9 rounded-lg object-cover" />
            <div>
              <div className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                Verdamt-Snipe v0.4.2 ANTARES
              </div>
              <div className="mt-0.5 text-xs" style={{ color: 'var(--muted)' }}>
                &ldquo;Silent · Precise · Relentless.&rdquo; —{' '}
                {lang === 'id' ? 'Dibuat oleh ' : 'Created by '}
                <a
                  href="https://github.com/Verdamt"
                  target="_blank"
                  rel="author noreferrer"
                  className="font-medium underline decoration-transparent underline-offset-4 transition-colors hover:text-[var(--ink)] hover:decoration-current"
                  style={{ color: 'var(--ink-2)' }}
                >
                  Samasta-Baskara
                </a>
                {' · MIT License'}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-7 text-xs sm:text-[13px]" style={{ color: 'var(--muted)' }}>
            <button type="button" onClick={() => navigate('overview')} className="transition-colors hover:text-[var(--ink)] cursor-pointer">
              {lang === 'id' ? 'Ringkasan' : 'Overview'}
            </button>
            <button type="button" onClick={() => navigate('architecture')} className="transition-colors hover:text-[var(--ink)] cursor-pointer">
              {lang === 'id' ? 'Arsitektur' : 'Architecture'}
            </button>
            <button type="button" onClick={() => navigate('benchmarks')} className="transition-colors hover:text-[var(--ink)] cursor-pointer">
              {lang === 'id' ? 'Benchmark' : 'Benchmarks'}
            </button>
            <button type="button" onClick={() => navigate('cli')} className="transition-colors hover:text-[var(--ink)] cursor-pointer">
              {lang === 'id' ? 'CLI & Mode' : 'CLI & Modes'}
            </button>
            <button type="button" onClick={() => navigate('install')} className="transition-colors hover:text-[var(--ink)] cursor-pointer">
              {lang === 'id' ? 'Instalasi' : 'Install'}
            </button>
            <a
              href="https://github.com/Verdamt/Verdamt-Snipe"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink)]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <p className="mt-10 border-t pt-6 text-xs leading-relaxed" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
          {lang === 'id'
            ? 'Untuk pengujian keamanan yang berotorisasi tertulis (Program Bug Bounty / Penetration Testing Agreement). Hormati batas scope, rate-limit, dan hukum yang berlaku.'
            : 'Intended strictly for authorized security assessments (Bug Bounty Programs / Penetration Testing Agreements). Always respect scope boundaries, rate limits, and applicable laws.'}
        </p>
      </div>
    </footer>
  )
}
