import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion } from 'motion/react'
import { PAGE_TO_HASH, type PageRoute, useApp } from '../context/AppContext'
import { NAV_COPY, pick } from '../i18n/translations'
import { ScrollProgressBar } from './MotionPrimitives'

const LINKS: PageRoute[] = ['overview', 'architecture', 'benchmarks', 'cli', 'install']

export function Navbar() {
  const { lang, toggleLang, page, navigate } = useApp()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNav = (next: PageRoute) => {
    setMenuOpen(false)
    navigate(next)
  }

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg) 82%, transparent)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-6 sm:px-10 lg:px-12">
        {/* Clean Brand */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault()
            handleNav('overview')
          }}
          className="flex shrink-0 items-center gap-3 transition-opacity hover:opacity-85"
        >
          <img
            src="./assets/logo.jpeg"
            alt="Verdamt-Snipe"
            className="h-8 w-8 rounded-lg object-cover shadow-xs"
          />
          <span className="text-[15.5px] font-semibold tracking-tight" style={{ color: 'var(--ink)' }}>
            Verdamt-Snipe
          </span>
        </a>

        {/* Spacious 5-Item Desktop Navigation with Liquid layoutId Spring Pill */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {LINKS.map((route) => {
            const active = page === route
            return (
              <a
                key={route}
                href={PAGE_TO_HASH[route]}
                onClick={(e) => {
                  e.preventDefault()
                  handleNav(route)
                }}
                aria-current={active ? 'page' : undefined}
                className="relative whitespace-nowrap rounded-full px-4 py-2 text-[14px] transition-colors"
                style={{
                  color: active ? 'var(--ink)' : 'var(--muted)',
                  fontWeight: active ? 600 : 400,
                }}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border"
                    style={{ backgroundColor: 'var(--subtle)', borderColor: 'var(--border)' }}
                  />
                )}
                {pick(NAV_COPY[route], lang)}
              </a>
            )
          })}
        </nav>

        {/* Quiet Bilingual Control Only */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle Language EN / ID"
            className="inline-flex items-center gap-1 rounded-full border px-3.5 py-1.5 font-mono text-[11.5px] transition-colors hover:bg-[var(--subtle)] cursor-pointer"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--muted)' }}
          >
            <span style={{ color: lang === 'en' ? 'var(--ink)' : 'var(--muted)', fontWeight: lang === 'en' ? 600 : 400 }}>
              EN
            </span>
            <span aria-hidden="true">/</span>
            <span style={{ color: lang === 'id' ? 'var(--ink)' : 'var(--muted)', fontWeight: lang === 'id' ? 600 : 400 }}>
              ID
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border md:hidden cursor-pointer"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Clean Mobile Menu */}
      {menuOpen && (
        <div className="border-t px-6 py-4 md:hidden" style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}>
          <div className="flex flex-col gap-1.5">
            {LINKS.map((route) => {
              const active = page === route
              return (
                <a
                  key={route}
                  href={PAGE_TO_HASH[route]}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNav(route)
                  }}
                  className="rounded-xl px-4 py-3 text-sm transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--subtle)' : 'transparent',
                    color: active ? 'var(--ink)' : 'var(--ink-2)',
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  {pick(NAV_COPY[route], lang)}
                </a>
              )
            })}
          </div>
        </div>
      )}

      {/* Spring-Damped Scroll Progress Hairline */}
      <ScrollProgressBar />
    </header>
  )
}
