import { useCallback, useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Terminal } from 'lucide-react'
import { MotionConfig, motion } from 'motion/react'
import { Footer } from './components/Footer'
import {
  ParallaxHero,
  RevealInView,
  StaggerGrid,
  StaggerItem,
} from './components/MotionPrimitives'
import { Navbar } from './components/Navbar'
import { ProductShowcase } from './components/ProductShowcase'
import {
  ECOSYSTEM_INDEX,
  ENGINEERING_PRINCIPLES,
  FLAGSHIP_PRODUCTS,
  type Lang,
  STUDIO_FACTS,
  STUDIO_LINKS,
  fetchLatestTag,
  pick,
} from './data/studio'

const EASE_STUDIO: [number, number, number, number] = [0.22, 1, 0.36, 1]

function readInitialLang(): Lang {
  try {
    const saved = localStorage.getItem('verdamt-lang') || localStorage.getItem('vs-lang')
    if (saved === 'en' || saved === 'id') return saved
  } catch {
    // ignore storage restrictions
  }
  return 'en'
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
          {/* Studio Hero */}
          <ParallaxHero>
            <section className="mx-auto max-w-5xl px-6 pt-18 pb-16 text-center sm:px-10 sm:pt-22 sm:pb-20 lg:px-12">
              <div className="mx-auto flex flex-col items-center">
                <motion.img
                  src="./assets/verdamt-crest-512.png"
                  alt="VERDAMT Emblem"
                  width={128}
                  height={128}
                  initial={{ opacity: 0, scale: 0.94, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.52, ease: EASE_STUDIO }}
                  className="h-28 w-28 rounded-2xl border object-cover shadow-md sm:h-32 sm:w-32"
                  style={{ borderColor: 'var(--border-strong)' }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.06, ease: EASE_STUDIO }}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-[11px] font-medium"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border)',
                    color: 'var(--ink-2)',
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--sage)' }} />
                  <span>
                    {lang === 'id'
                      ? 'Personal Open-Source Labs · Samasta Baskara'
                      : 'Personal Open-Source Labs · Samasta Baskara'}
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.58, delay: 0.08, ease: EASE_STUDIO }}
                  className="mt-7 max-w-4xl text-4xl font-semibold leading-[1.06] sm:text-6xl lg:text-[68px]"
                  style={{ color: 'var(--ink)' }}
                >
                  {lang === 'id' ? (
                    <>
                      Perangkat lunak sistem &amp; keamanan,
                      <br />
                      dirancang tanpa kebisingan.
                    </>
                  ) : (
                    <>
                      Systems &amp; security software,
                      <br />
                      engineered without noise.
                    </>
                  )}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.16, ease: EASE_STUDIO }}
                  className="mt-6 max-w-2xl text-base leading-relaxed sm:text-[18.5px]"
                  style={{ color: 'var(--ink-2)' }}
                >
                  {lang === 'id'
                    ? 'VERDAMT adalah laboratorium open-source independen oleh Samasta Baskara — membangun kakas keamanan deterministik dan workstation desktop native menggunakan Rust, Go, dan Python.'
                    : 'VERDAMT is an independent open-source lab by Samasta Baskara — building deterministic security tooling and native desktop systems in Rust, Go, and Python.'}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.24, ease: EASE_STUDIO }}
                  className="mt-9 flex flex-wrap items-center justify-center gap-4"
                >
                  <a
                    href="#products"
                    className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition-opacity hover:opacity-90"
                    style={{ backgroundColor: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
                  >
                    <span>{lang === 'id' ? 'Jelajahi Produk' : 'Explore Products'}</span>
                    <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                  </a>

                  <a
                    href={STUDIO_LINKS.githubProfile}
                    target="_blank"
                    rel="noreferrer"
                    className="card-interactive inline-flex items-center gap-1.5 rounded-full px-7 py-3.5 text-sm font-medium"
                    style={{ color: 'var(--ink)' }}
                  >
                    <span>GitHub (@Verdamt)</span>
                    <ArrowUpRight className="h-4 w-4" style={{ color: 'var(--muted)' }} />
                  </a>
                </motion.div>
              </div>
            </section>
          </ParallaxHero>

          {/* Quiet 4-Column Studio Facts Strip */}
          <section className="border-t py-14" style={{ borderColor: 'var(--border)' }}>
            <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
              <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {STUDIO_FACTS.map((fact) => (
                  <StaggerItem key={fact.value}>
                    <div className="card-elevated h-full rounded-2xl p-6">
                      <div
                        className="tabular font-mono text-2xl font-semibold sm:text-[26px]"
                        style={{ color: 'var(--ink)' }}
                      >
                        {fact.value}
                      </div>
                      <div className="mt-2 text-sm font-semibold" style={{ color: 'var(--ink-2)' }}>
                        {pick(fact.label, lang)}
                      </div>
                      <p className="mt-1 font-mono text-[11.5px]" style={{ color: 'var(--muted)' }}>
                        {pick(fact.detail, lang)}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </section>

          {/* Flagship Products Showcase */}
          <section
            id="products"
            className="border-t py-20 sm:py-28"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
              <RevealInView className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    <Terminal className="h-3.5 w-3.5" />
                    <span>{lang === 'id' ? 'Produk Unggulan' : 'Flagship Products'}</span>
                  </span>
                  <h2 className="mt-4 text-3xl font-semibold sm:text-4xl" style={{ color: 'var(--ink)' }}>
                    {lang === 'id'
                      ? 'Dua sistem open-source, satu standar rekayasa.'
                      : 'Two open-source systems, one engineering bar.'}
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {lang === 'id'
                    ? 'Setiap produk memiliki situs dokumentasi, benchmark, dan jalur rilis independen di bawah ekosistem Verdamt.'
                    : 'Each product maintains its own dedicated documentation, reproducible benchmarks, and release pipeline under Verdamt.'}
                </p>
              </RevealInView>

              <div className="mt-12 space-y-8">
                {FLAGSHIP_PRODUCTS.map((product) => (
                  <ProductShowcase
                    key={product.id}
                    product={product}
                    lang={lang}
                    liveVersion={tags[product.repo]}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Engineering Principles */}
          <section
            id="principles"
            className="border-t py-20 sm:py-28"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
              <RevealInView className="max-w-2xl">
                <span
                  className="inline-flex rounded-full px-3 py-1 font-mono text-[11px] font-semibold"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  {lang === 'id' ? 'Prinsip Rekayasa' : 'Engineering Principles'}
                </span>
                <h2 className="mt-4 text-3xl font-semibold sm:text-4xl" style={{ color: 'var(--ink)' }}>
                  {lang === 'id'
                    ? 'Dibangun untuk kejelasan, kecepatan, dan keamanan.'
                    : 'Built for clarity, speed, and hard boundaries.'}
                </h2>
              </RevealInView>

              <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2">
                {ENGINEERING_PRINCIPLES.map((p) => (
                  <StaggerItem key={p.num}>
                    <div className="card-elevated h-full rounded-[22px] p-7">
                      <span
                        className="inline-flex rounded-md px-2.5 py-0.5 font-mono text-[11px] font-semibold"
                        style={{ backgroundColor: 'var(--subtle)', color: 'var(--accent)' }}
                      >
                        {p.num}
                      </span>
                      <h3 className="mt-4 text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                        {pick(p.title, lang)}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
                        {pick(p.body, lang)}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </section>

          {/* Ecosystem Directory */}
          <section
            id="ecosystem"
            className="border-t py-20 sm:py-24"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
              <RevealInView>
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                  <div>
                    <h2 className="text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
                      {lang === 'id' ? 'Direktori Ekosistem' : 'Ecosystem Directory'}
                    </h2>
                    <p className="mt-1.5 text-sm" style={{ color: 'var(--muted)' }}>
                      {lang === 'id'
                        ? 'Akses langsung ke portal, dokumentasi produk, dan repositori sumber.'
                        : 'Direct endpoints across the Verdamt portal, product hubs, and source repositories.'}
                    </p>
                  </div>
                </div>

                <div className="card-elevated mt-8 overflow-x-auto rounded-[22px] p-3 sm:p-5">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
                        <th className="py-3.5 pr-6 pl-3 font-medium">Endpoint</th>
                        <th className="py-3.5 pr-6 font-medium">Product</th>
                        <th className="py-3.5 pr-6 font-medium">Scope</th>
                        <th className="py-3.5 pr-6 font-medium">Version</th>
                        <th className="py-3.5 pr-3 font-medium">Repository</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
                      {ECOSYSTEM_INDEX.map((entry) => {
                        const version =
                          entry.name === 'Verdamt-Snipe'
                            ? tags.Snipe
                            : entry.name === 'ZERTA'
                              ? tags.Zerta
                              : entry.status
                        return (
                          <tr key={entry.endpoint} className="transition-colors hover:bg-[var(--subtle)]/50">
                            <td className="py-4 pr-6 pl-3 whitespace-nowrap font-mono text-xs font-medium">
                              <a
                                href={entry.href}
                                className="inline-flex items-center gap-1 hover:underline"
                                style={{ color: 'var(--accent)' }}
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
                            <td className="py-4 pr-6 whitespace-nowrap font-mono text-xs" style={{ color: 'var(--muted)' }}>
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

          {/* Lab & Founder Card */}
          <section
            id="about"
            className="border-t py-18 sm:py-22"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
              <RevealInView>
                <div
                  itemScope
                  itemType="https://schema.org/Person"
                  className="card-elevated flex flex-col justify-between gap-7 rounded-[24px] p-7 sm:flex-row sm:items-center sm:p-10"
                >
                  <div className="max-w-2xl">
                    <span
                      className="inline-flex rounded-full px-3 py-1 font-mono text-[11px] font-semibold"
                      style={{ backgroundColor: 'var(--sage-soft)', color: 'var(--sage)' }}
                    >
                      {lang === 'id' ? 'Pendiri & Pengembang' : 'Founder & Maintainer'}
                    </span>
                    <h2 className="mt-3.5 text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
                      <span itemProp="name">Samasta Baskara</span>
                    </h2>
                    <p
                      className="mt-2.5 text-sm leading-relaxed sm:text-[15px]"
                      style={{ color: 'var(--ink-2)' }}
                      itemProp="description"
                    >
                      {lang === 'id'
                        ? 'Perancang di balik VERDAMT — laboratorium riset dan pengembangan open-source pribadi yang berfokus pada keamanan aplikasi web, rekayasa sistem native (Rust, Go, Python), serta antarmuka operator yang minimalis dan bebas distraksi.'
                        : 'Independent security engineer and systems developer behind VERDAMT — a personal open-source lab focused on web security auditing, native systems engineering (Rust, Go, Python), and calm, distraction-free operator interfaces.'}
                    </p>
                    <meta itemProp="alternateName" content="Samasta-Baskara" />
                    <meta itemProp="url" content="https://verdamt.github.io/" />
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-3">
                    <a
                      href={STUDIO_LINKS.githubProfile}
                      target="_blank"
                      rel="me author noreferrer"
                      itemProp="sameAs"
                      className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium transition-opacity hover:opacity-90"
                      style={{ backgroundColor: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
                    >
                      <span>GitHub (@Verdamt)</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={STUDIO_LINKS.zertaReleases}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-medium transition-colors hover:bg-[var(--subtle)]"
                      style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
                    >
                      <span>ZERTA Releases</span>
                      <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--muted)' }} />
                    </a>
                    <a
                      href={STUDIO_LINKS.snipeReleases}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-medium transition-colors hover:bg-[var(--subtle)]"
                      style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
                    >
                      <span>Snipe Releases</span>
                      <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--muted)' }} />
                    </a>
                  </div>
                </div>
              </RevealInView>
            </div>
          </section>
        </main>

        <Footer lang={lang} />
      </div>
    </MotionConfig>
  )
}

export default App
