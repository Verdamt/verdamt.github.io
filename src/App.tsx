import { type MouseEvent, useCallback, useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { MotionConfig } from 'motion/react'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { RevealInView } from './components/MotionPrimitives'
import { Navbar } from './components/Navbar'
import { ProductShowcase } from './components/ProductShowcase'
import { ProjectsBackground, SectionDivider } from './components/ProjectsBackground'
import {
  ECOSYSTEM_INDEX,
  ENGINEERING_PRINCIPLES,
  FLAGSHIP_PRODUCTS,
  type Lang,
  STACK_DISCIPLINES,
  STUDIO_LINKS,
  fetchLatestTag,
  pick,
} from './data/studio'

function handleSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

function readInitialLang(): Lang {
  try {
    const saved = localStorage.getItem('verdamt-lang') || localStorage.getItem('vs-lang')
    if (saved === 'en' || saved === 'id') return saved
  } catch {
    // ignore storage restrictions
  }
  return 'en'
}

function SectionEyebrow({ index, label }: { index: string; label: string }) {
  return (
    <div className="inline-flex items-center justify-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase sm:gap-3 sm:text-[11px] sm:tracking-[0.22em]">
      <span aria-hidden="true" className="h-px w-4 shrink-0 sm:w-7" style={{ backgroundColor: 'rgba(255, 255, 255, 0.42)' }} />
      <span className="shrink-0" style={{ color: '#ffffff' }}>{index}</span>
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 shrink-0 rotate-45 border"
        style={{ backgroundColor: '#020408', borderColor: 'rgba(255, 255, 255, 0.82)' }}
      />
      <span className="whitespace-nowrap" style={{ color: 'var(--ink)' }}>{label}</span>
      <span aria-hidden="true" className="h-px w-4 shrink-0 sm:w-7" style={{ backgroundColor: 'rgba(255, 255, 255, 0.42)' }} />
    </div>
  )
}

function PedimentRule({ className = 'mt-7' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`${className} flex items-center justify-center gap-3`}>
      <span
        className="h-px w-16 sm:w-24"
        style={{
          background: 'linear-gradient(to right, transparent, rgba(255, 255, 255, 0.54))',
        }}
      />
      <span
        className="h-2 w-2 rotate-45 border"
        style={{
          backgroundColor: '#020408',
          borderColor: 'rgba(255, 255, 255, 0.84)',
        }}
      />
      <span
        className="h-px w-16 sm:w-24"
        style={{
          background: 'linear-gradient(to left, transparent, rgba(255, 255, 255, 0.54))',
        }}
      />
    </div>
  )
}

export function App() {
  const [lang, setLang] = useState<Lang>(readInitialLang)
  const [tags, setTags] = useState<{ Snipe: string; Zerta: string }>({
    Snipe: 'v0.4.4',
    Zerta: 'v0.1.0',
  })

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next: Lang = prev === 'en' ? 'id' : 'en'
      document.documentElement.setAttribute('lang', next)
      try {
        localStorage.setItem('verdamt-lang', next)
      } catch {
        // ignore
      }
      return next
    })
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang)
  }, [lang])

  useEffect(() => {
    const controller = new AbortController()
    Promise.all([
      fetchLatestTag('Snipe', 'v0.4.4', controller.signal),
      fetchLatestTag('Zerta', 'v0.1.0', controller.signal),
    ]).then(([snipeTag, zertaTag]) => {
      if (!controller.signal.aborted) {
        setTags({ Snipe: snipeTag, Zerta: zertaTag })
      }
    })
    return () => controller.abort()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="relative flex min-h-screen flex-col">
        <Navbar lang={lang} onToggleLang={toggleLang} />

        <main className="flex-1">
          {/* Editorial Split Architectural Hero + Hairline Facts Strip */}
          <HeroSection lang={lang} tags={tags} />

          {/* Unified Deep-Navy Architectural Observatory Canvas: Section I -> IV -> Footer */}
          <div className="projects-myth-section relative overflow-hidden">
            <ProjectsBackground />

            {/* Flagship Projects Showcase */}
            <section id="projects" className="relative z-10 pt-20 pb-22 sm:pt-24 sm:pb-28">
              <div className="mx-auto max-w-[1560px] px-3 sm:px-6 lg:px-7 xl:px-9">
              {/* Centered Monumental Architectural Header on Full-Navy Observatory Canvas */}
              <RevealInView className="mx-auto flex max-w-2xl flex-col items-center justify-center pt-6 pb-4 text-center sm:pt-10 sm:pb-8">
                <SectionEyebrow
                  index="I"
                  label={lang === 'id' ? 'Proyek Unggulan' : 'Flagship Projects'}
                />

                <h2
                  className="font-editorial mt-5 text-4xl font-normal leading-[1.06] sm:text-5xl lg:text-[3.5rem]"
                  style={{
                    color: '#ffffff',
                    textShadow: '0 4px 28px rgba(2, 4, 8, 0.9)',
                  }}
                >
                  {lang === 'id'
                    ? 'Dua proyek open-source, satu standar rekayasa.'
                    : 'Two open-source projects, one engineering bar.'}
                </h2>

                <p
                  className="mt-4 max-w-xl text-sm leading-relaxed sm:text-[15px]"
                  style={{
                    color: 'rgba(226, 232, 244, 0.78)',
                    textShadow: '0 2px 18px rgba(2, 4, 8, 0.9)',
                  }}
                >
                  {lang === 'id'
                    ? 'Setiap proyek memiliki situs dokumentasi, benchmark reproducible, dan jalur rilis independen di bawah ekosistem Verdamt.'
                    : 'Each project maintains its own dedicated documentation, reproducible benchmarks, and release pipeline under Verdamt.'}
                </p>

                <PedimentRule />
              </RevealInView>

              <div className="mt-8 grid grid-cols-1 items-stretch gap-6 sm:mt-10 lg:grid-cols-2 lg:gap-7">
                {FLAGSHIP_PRODUCTS.map((product, idx) => (
                  <ProductShowcase
                    key={product.id}
                    product={product}
                    lang={lang}
                    liveVersion={tags[product.repo]}
                    delay={idx * 0.08}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Engineering Principles — Centered Architectural Header + 2x2 Hairline Grid */}
          <section
            id="principles"
            className="relative z-10 pb-20 sm:pb-28"
          >
            <SectionDivider />

            <div className="mx-auto max-w-7xl px-6 pt-4 sm:px-10 lg:px-12">
              <RevealInView className="mx-auto flex max-w-2xl flex-col items-center text-center">
                <SectionEyebrow
                  index="II"
                  label={lang === 'id' ? 'Prinsip Rekayasa' : 'Engineering Principles'}
                />
                <h2
                  className="font-editorial mt-5 text-4xl font-normal leading-[1.06] sm:text-5xl lg:text-[3.25rem]"
                  style={{
                    color: '#ffffff',
                    textShadow: '0 4px 28px rgba(2, 4, 8, 0.9)',
                  }}
                >
                  {lang === 'id'
                    ? 'Dibangun untuk kejelasan, kecepatan, dan batas tegas.'
                    : 'Built for clarity, speed, and hard boundaries.'}
                </h2>
                <PedimentRule />
              </RevealInView>

              {/* 4-Column Native Systems Stack Disciplines */}
              <RevealInView className="mt-11">
                <div
                  className="project-showcase-plate grid grid-cols-1 overflow-hidden rounded-xl border sm:grid-cols-2 lg:grid-cols-4"
                >
                  {STACK_DISCIPLINES.map((disc, idx) => {
                    const borderCls =
                      idx === 0
                        ? ''
                        : idx === 1
                          ? 'border-t sm:border-t-0 sm:border-l'
                          : idx === 2
                            ? 'border-t lg:border-t-0 lg:border-l'
                            : 'border-t sm:border-l lg:border-t-0'
                    return (
                      <div
                        key={disc.lang}
                        className={`p-5 transition-colors hover:bg-white/[0.04] ${borderCls}`}
                        style={{ borderColor: 'rgba(255, 255, 255, 0.09)' }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-sm font-semibold" style={{ color: 'var(--gold-bright)' }}>
                            {disc.lang}
                          </span>
                          <span className="font-mono text-[10px]" style={{ color: 'var(--muted)' }}>
                            0{idx + 1}
                          </span>
                        </div>
                        <div className="mt-1.5 font-mono text-[11px]" style={{ color: 'var(--ink)' }}>
                          {disc.spec}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
                          {pick(disc.role, lang)}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </RevealInView>

              <RevealInView className="mt-6">
                <div
                  className="studio-plate project-showcase-plate spotlight-surface grid overflow-hidden rounded-xl md:grid-cols-2"
                  onMouseMove={handleSpotlight}
                >
                  {ENGINEERING_PRINCIPLES.map((p, idx) => {
                    const cellBorder =
                      idx === 0
                        ? ''
                        : idx === 1
                          ? 'border-t md:border-t-0 md:border-l'
                          : idx === 2
                            ? 'border-t'
                            : 'border-t md:border-l'
                    return (
                    <div
                      key={p.num}
                      className={`p-7 sm:p-9 ${cellBorder}`}
                      style={{ borderColor: 'rgba(255, 255, 255, 0.09)' }}
                    >
                      <span
                        className="font-mono text-xs font-semibold tracking-[0.18em]"
                        style={{ color: 'var(--gold)' }}
                      >
                        {p.num}
                      </span>
                      <h3 className="mt-3.5 text-lg font-semibold tracking-tight" style={{ color: 'var(--ink)' }}>
                        {pick(p.title, lang)}
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.72]" style={{ color: 'var(--ink-2)' }}>
                        {pick(p.body, lang)}
                      </p>
                    </div>
                    )
                  })}
                </div>
              </RevealInView>
            </div>
          </section>

          {/* Ecosystem Directory */}
          <section
            id="ecosystem"
            className="relative z-10 pb-20 sm:pb-24"
          >
            <SectionDivider />

            <div className="mx-auto max-w-7xl px-6 pt-4 sm:px-10 lg:px-12">
              <RevealInView>
                <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
                  <SectionEyebrow
                    index="III"
                    label={lang === 'id' ? 'Direktori Ekosistem' : 'Ecosystem Directory'}
                  />
                  <h2
                    className="font-editorial mt-5 text-3xl font-normal leading-[1.08] sm:text-4xl lg:text-[2.9rem]"
                    style={{
                      color: '#ffffff',
                      textShadow: '0 4px 28px rgba(2, 4, 8, 0.9)',
                    }}
                  >
                    {lang === 'id'
                      ? 'Akses langsung seluruh situs & repositori.'
                      : 'Direct index of live endpoints & repositories.'}
                  </h2>
                  <PedimentRule />
                </div>

                <div className="studio-plate project-showcase-plate mt-10 overflow-x-auto rounded-xl p-2 sm:p-4">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b font-mono text-[11px] uppercase tracking-[0.12em]" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
                        <th className="py-3.5 pr-6 pl-3 font-medium">Endpoint</th>
                        <th className="py-3.5 pr-6 font-medium">Project</th>
                        <th className="py-3.5 pr-6 font-medium">Scope</th>
                        <th className="py-3.5 pr-6 font-medium">Version</th>
                        <th className="py-3.5 pr-3 font-medium">Repository</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                      {ECOSYSTEM_INDEX.map((entry) => {
                        const version =
                          entry.name === 'Verdamt-Snipe'
                            ? tags.Snipe
                            : entry.name === 'ZERTA'
                              ? tags.Zerta
                              : entry.status
                        return (
                          <tr key={entry.endpoint} className="transition-colors hover:bg-[var(--gold-soft)]/50">
                            <td className="py-4 pr-6 pl-3 whitespace-nowrap font-mono text-xs font-medium">
                              <a
                                href={entry.href}
                                className="inline-flex items-center gap-1 hover:underline"
                                style={{ color: 'var(--gold-bright)' }}
                              >
                                <span>{entry.endpoint}</span>
                                <ArrowUpRight className="h-3 w-3" />
                              </a>
                            </td>
                            <td className="py-4 pr-6 whitespace-nowrap font-medium" style={{ color: 'var(--ink)' }}>
                              {entry.name}
                            </td>
                            <td className="py-4 pr-6" style={{ color: 'var(--ink-2)' }}>
                              {pick(entry.role, lang)}
                            </td>
                            <td className="py-4 pr-6 whitespace-nowrap font-mono text-xs" style={{ color: 'var(--gold)' }}>
                              {version}
                            </td>
                            <td className="py-4 pr-3 whitespace-nowrap font-mono text-xs">
                              <a
                                href={entry.repoHref}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink)]"
                                style={{ color: 'var(--muted)' }}
                              >
                                <span>{entry.repoLabel}</span>
                                <ArrowUpRight className="h-3 w-3" />
                              </a>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </RevealInView>
            </div>
          </section>

          {/* Lab & Founder Plate */}
          <section
            id="about"
            className="relative z-10 pb-20 sm:pb-24"
          >
            <SectionDivider compact />

            <div className="mx-auto max-w-5xl px-6 pt-4 sm:px-10 lg:px-12">
              <RevealInView>
                <div
                  itemScope
                  itemType="https://schema.org/Person"
                  onMouseMove={handleSpotlight}
                  className="crest-frame project-showcase-plate spotlight-surface flex flex-col items-center rounded-xl p-7 text-center sm:p-11"
                >
                  <span aria-hidden="true" className="crest-corner crest-corner-tl" />
                  <span aria-hidden="true" className="crest-corner crest-corner-tr" />
                  <span aria-hidden="true" className="crest-corner crest-corner-bl" />
                  <span aria-hidden="true" className="crest-corner crest-corner-br" />

                  <div className="mx-auto flex max-w-2xl flex-col items-center">
                    <SectionEyebrow
                      index="IV"
                      label={lang === 'id' ? 'Pendiri & Pengembang' : 'Founder & Maintainer'}
                    />
                    <h2
                      className="font-editorial mt-4 text-3xl font-normal sm:text-4xl lg:text-[2.85rem]"
                      style={{
                        color: '#ffffff',
                        textShadow: '0 4px 24px rgba(2, 4, 8, 0.88)',
                      }}
                    >
                      <span itemProp="name">Samasta Baskara</span>
                    </h2>
                    <p
                      className="mt-3 text-sm leading-[1.72] sm:text-[15px]"
                      style={{ color: 'rgba(226, 232, 244, 0.8)' }}
                      itemProp="description"
                    >
                      {lang === 'id'
                        ? 'Perancang di balik VERDAMT — laboratorium riset dan pengembangan open-source pribadi yang berfokus pada keamanan aplikasi web, rekayasa sistem native (Rust, Go, Python), serta antarmuka operator yang minimalis dan bebas distraksi.'
                        : 'Independent security engineer and systems developer behind VERDAMT — a personal open-source lab focused on web security auditing, native systems engineering (Rust, Go, Python), and calm, distraction-free operator interfaces.'}
                    </p>
                    <PedimentRule className="mt-6" />
                    <meta itemProp="alternateName" content="Samasta-Baskara" />
                    <meta itemProp="url" content="https://verdamt.github.io/" />
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                    <a
                      href={STUDIO_LINKS.githubProfile}
                      target="_blank"
                      rel="me author noreferrer"
                      itemProp="sameAs"
                      className="inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-xs font-medium transition-opacity hover:opacity-90"
                      style={{ backgroundColor: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
                    >
                      <span>GitHub (@Verdamt)</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={STUDIO_LINKS.zertaReleases}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border px-4 py-2.5 text-xs font-medium transition-colors hover:border-[var(--gold)] hover:bg-[var(--gold-soft)]"
                      style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
                    >
                      <span>ZERTA Releases</span>
                      <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--gold)' }} />
                    </a>
                    <a
                      href={STUDIO_LINKS.snipeReleases}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border px-4 py-2.5 text-xs font-medium transition-colors hover:border-[var(--gold)] hover:bg-[var(--gold-soft)]"
                      style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
                    >
                      <span>Snipe Releases</span>
                      <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--gold)' }} />
                    </a>
                  </div>
                </div>
              </RevealInView>
            </div>
          </section>

            <Footer lang={lang} />
          </div>
        </main>
      </div>
    </MotionConfig>
  )
}

export default App
