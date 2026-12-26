import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, Menu, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import {
  GITHUB_PROFILE_URL,
  pick,
  PORTAL_URL,
  SECTION_NAV,
  SECTION_ORDER,
  SECTION_ROMAN,
  WORKSPACE_VERSION,
  type SectionId,
} from '../i18n/translations'
import { ScrollProgressBar } from './MotionPrimitives'

export function Navbar() {
  const { lang, toggleLang, activeSection, scrollToSection } = useApp()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const handleNav = (id: SectionId) => {
    setMenuOpen(false)
    scrollToSection(id)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <>
      <header className={`nav-maroon sticky top-0 z-40 ${scrolled ? 'nav-maroon-scrolled' : ''}`}>
        {/* Subtle Champagne-Gold Top Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent 8%, rgba(230, 209, 158, 0.28) 50%, transparent 92%)',
          }}
        />

        <div className="mx-auto flex h-[64px] max-w-[1380px] items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-10 lg:px-14">
          {/* Left: VERDAMT / ANTARES Lockup */}
          <div className="flex min-w-0 shrink-0 items-center gap-2.5 sm:gap-3">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                setMenuOpen(false)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="nav-maroon-control group relative flex h-8.5 w-8.5 shrink-0 items-center justify-center overflow-hidden rounded-lg p-0.5 transition-all hover:border-[var(--gold-bright)] sm:h-9 sm:w-9"
              style={{
                backgroundColor: 'var(--bg-crest)',
                boxShadow: '0 0 18px -8px rgba(200, 174, 116, 0.42)',
              }}
            >
              <img
                src="./assets/antares-mark-128.webp"
                alt="Antares"
                width={36}
                height={36}
                decoding="async"
                className="h-full w-full rounded-[5px] object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </a>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <a
                href={PORTAL_URL}
                className="font-mono text-[11.5px] font-semibold tracking-[0.2em] transition-colors hover:text-[var(--gold-bright)] sm:text-[12.5px] sm:tracking-[0.22em]"
                style={{ color: 'var(--muted)' }}
                title="VERDAMT Open-Source Labs Portal"
              >
                VERDAMT
              </a>
              <span aria-hidden="true" className="font-mono text-xs" style={{ color: 'var(--border-strong)' }}>
                /
              </span>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault()
                  setMenuOpen(false)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="font-mono text-[11.5px] font-semibold tracking-[0.18em] sm:text-[12.5px] sm:tracking-[0.22em]"
                style={{ color: 'var(--ink)' }}
              >
                ANTARES
              </a>
              <span
                className="ml-1 hidden rounded border px-1.5 py-0.5 font-mono text-[9.5px] tracking-[0.1em] xl:inline-block"
                style={{
                  backgroundColor: 'var(--sage-soft)',
                  borderColor: 'var(--sage-ring)',
                  color: 'var(--sage-bright)',
                }}
              >
                v{WORKSPACE_VERSION}
              </span>
            </div>
          </div>

          {/* Center: Dark Maroon-Obsidian Roman-Numeral Rail (Desktop) */}
          <nav
            className="nav-maroon-rail hidden items-center rounded-lg p-1 md:flex"
            aria-label="Main navigation"
          >
            {SECTION_ORDER.map((id) => {
              const active = activeSection === id
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNav(id)
                  }}
                  aria-current={active ? 'location' : undefined}
                  className="relative flex items-center gap-1.5 whitespace-nowrap rounded-md px-3.5 py-1.5 text-[12.5px] transition-colors lg:px-4"
                  style={{
                    color: active ? 'var(--ink)' : 'var(--ink-2)',
                    fontWeight: active ? 500 : 400,
                  }}
                >
                  {active && (
                    <span className="nav-maroon-active pointer-events-none absolute inset-0 -z-10 rounded-md transition-opacity duration-200">
                      <span
                        aria-hidden="true"
                        className="absolute top-[-1px] right-3 left-3 h-[1.5px]"
                        style={{
                          background:
                            'linear-gradient(90deg, transparent, rgba(230, 209, 158, 0.85), transparent)',
                        }}
                      />
                    </span>
                  )}
                  <span
                    className="font-mono text-[10px] tracking-[0.12em]"
                    style={{ color: active ? 'var(--gold-bright)' : 'var(--muted)' }}
                  >
                    {SECTION_ROMAN[id]}
                  </span>
                  <span>{pick(SECTION_NAV[id], lang)}</span>
                </a>
              )
            })}
          </nav>

          {/* Right: Segmented EN | ID + GitHub + Mobile Menu */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Toggle Language EN / ID"
              className="nav-maroon-control inline-flex items-center rounded-md p-0.5 font-mono text-[10.5px] transition-colors hover:border-[var(--gold-bright)] cursor-pointer"
            >
              <span
                className="rounded-[4px] px-2 py-1 transition-colors"
                style={{
                  backgroundColor: lang === 'en' ? 'rgba(200, 174, 116, 0.18)' : 'transparent',
                  color: lang === 'en' ? 'var(--gold-bright)' : 'var(--muted)',
                  fontWeight: lang === 'en' ? 600 : 400,
                }}
              >
                EN
              </span>
              <span
                className="rounded-[4px] px-2 py-1 transition-colors"
                style={{
                  backgroundColor: lang === 'id' ? 'rgba(200, 174, 116, 0.18)' : 'transparent',
                  color: lang === 'id' ? 'var(--gold-bright)' : 'var(--muted)',
                  fontWeight: lang === 'id' ? 600 : 400,
                }}
              >
                ID
              </span>
            </button>

            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              className="nav-maroon-control hidden items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium transition-all hover:border-[var(--gold-bright)] hover:bg-[rgba(200,174,116,0.1)] sm:inline-flex"
              style={{ color: 'var(--ink)' }}
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--gold-bright)' }} />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className={`flex h-9 w-9 items-center justify-center rounded-md transition-all hover:border-[var(--gold-bright)] md:hidden cursor-pointer ${
                menuOpen ? 'nav-maroon-active' : 'nav-maroon-control'
              }`}
              style={{ color: menuOpen ? 'var(--gold-bright)' : 'var(--ink)' }}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <ScrollProgressBar />
      </header>

      {/* Sibling Overlay so Smoked Maroon-Gold Glass Drawer blurs live page pixels */}
      {menuOpen && (
        <>
          <div
            onClick={() => setMenuOpen(false)}
            className="nav-drawer-fade fixed inset-0 top-[64px] z-40 bg-black/58 backdrop-blur-[6px] md:hidden"
            aria-hidden="true"
          />
          <div className="nav-drawer-slide nav-maroon-glass-drawer fixed inset-x-3 top-[74px] z-50 max-h-[calc(100dvh-86px)] overflow-y-auto rounded-2xl px-4 pt-4 pb-4 md:hidden">
              <div className="relative z-10 mb-3 flex items-center justify-between gap-2 font-mono text-[9.5px] tracking-[0.13em] uppercase">
                <span className="min-w-0 truncate font-medium" style={{ color: 'rgba(230, 209, 158, 0.88)' }}>
                  ANTARES v{WORKSPACE_VERSION} · MENU
                </span>
                <span
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-[9.5px]"
                  style={{
                    backgroundColor: 'rgba(15, 4, 5, 0.54)',
                    borderColor: 'var(--sage-ring)',
                    color: 'var(--sage-bright)',
                  }}
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--sage-bright)' }} />
                  <span>1,808+ TESTS</span>
                </span>
              </div>

              <div className="relative z-10 grid grid-cols-2 gap-2.5">
                {SECTION_ORDER.map((id) => {
                  const active = activeSection === id
                  return (
                    <a
                      key={id}
                      href={`#${id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        handleNav(id)
                      }}
                      className={`flex flex-col justify-between rounded-xl p-3 transition-all ${
                        active ? 'nav-maroon-glass-tile-active' : 'nav-maroon-glass-tile'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="font-mono text-[10.5px] font-semibold tracking-[0.14em]"
                          style={{ color: active ? 'var(--gold-bright)' : 'var(--gold)' }}
                        >
                          {SECTION_ROMAN[id]}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rotate-45 border"
                          style={{
                            backgroundColor: active ? 'var(--sage-bright)' : 'transparent',
                            borderColor: active ? 'var(--sage-bright)' : 'rgba(200, 174, 116, 0.42)',
                          }}
                        />
                      </div>
                      <span
                        className="mt-2.5 text-sm font-medium"
                        style={{ color: active ? 'var(--ink)' : '#d9cfc5' }}
                      >
                        {pick(SECTION_NAV[id], lang)}
                      </span>
                    </a>
                  )
                })}
              </div>

              <div
                className="relative z-10 mt-3.5 grid grid-cols-2 gap-2 border-t pt-3.5"
                style={{ borderColor: 'rgba(200, 174, 116, 0.22)' }}
              >
                <button
                  type="button"
                  onClick={() => handleNav('install')}
                  className="nav-maroon-glass-cta col-span-2 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold cursor-pointer"
                >
                  <span>
                    {lang === 'id' ? `Install Antares v${WORKSPACE_VERSION}` : `Install Antares v${WORKSPACE_VERSION}`}
                  </span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>

                <a
                  href={GITHUB_PROFILE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="nav-maroon-glass-btn inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 font-mono text-[11px] font-medium"
                  style={{ color: 'var(--ink)' }}
                >
                  <span>GitHub (@Verdamt)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--gold)' }} />
                </a>

                <a
                  href={PORTAL_URL}
                  className="nav-maroon-glass-btn inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 font-mono text-[11px] font-medium"
                  style={{ color: '#cec4ba' }}
                >
                  <span>VERDAMT Portal</span>
                  <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--gold)' }} />
                </a>
              </div>
            </div>
        </>
      )}
    </>
  )
}
