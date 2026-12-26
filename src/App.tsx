import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { HeroSection } from './components/HeroSection'
import { Navbar } from './components/Navbar'
import { type Lang, fetchLatestTag } from './data/studio'

const PortalObservatory = lazy(() => import('./components/PortalObservatory'))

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
  const [lang, setLang] = useState<Lang>('en')
  const [tags, setTags] = useState<{ Antares: string; Zerta: string }>({
    Antares: 'v0.4.4',
    Zerta: 'v0.1.11',
  })
  const [mountBelowFold, setMountBelowFold] = useState(false)
  const sentinelRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const saved = readInitialLang()
    if (saved !== 'en') setLang(saved)
  }, [])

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
    if (mountBelowFold) return
    const activate = () => setMountBelowFold(true)
    const onHash = () => {
      const h = window.location.hash.trim()
      if (h && h !== '#top') {
        activate()
        const targetId = h.slice(1)
        const tryScroll = (attempts: number) => {
          const el = document.getElementById(targetId)
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          else if (attempts > 0) window.setTimeout(() => tryScroll(attempts - 1), 80)
        }
        tryScroll(25)
      }
    }
    onHash()

    const sentinel = sentinelRef.current
    const io =
      sentinel && typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              if (entry?.isIntersecting) {
                activate()
                io?.disconnect()
              }
            },
            { rootMargin: '220px 0px' },
          )
        : null
    if (io && sentinel) io.observe(sentinel)

    window.addEventListener('scroll', activate, { passive: true, once: true })
    window.addEventListener('touchstart', activate, { passive: true, once: true })
    window.addEventListener('pointerdown', activate, { passive: true, once: true })
    window.addEventListener('keydown', activate, { passive: true, once: true })
    window.addEventListener('hashchange', onHash)

    return () => {
      io?.disconnect()
      window.removeEventListener('scroll', activate)
      window.removeEventListener('touchstart', activate)
      window.removeEventListener('pointerdown', activate)
      window.removeEventListener('keydown', activate)
      window.removeEventListener('hashchange', onHash)
    }
  }, [mountBelowFold])

  useEffect(() => {
    if (!mountBelowFold) return
    const controller = new AbortController()
    const timer = window.setTimeout(() => {
      Promise.all([
        fetchLatestTag('Antares', 'v0.4.4', controller.signal),
        fetchLatestTag('Zerta', 'v0.1.11', controller.signal),
      ]).then(([antaresTag, zertaTag]) => {
        if (!controller.signal.aborted) {
          setTags({ Antares: antaresTag, Zerta: zertaTag })
        }
      })
    }, 1400)
    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [mountBelowFold])

  return (
    <div id="top" className="relative flex min-h-screen flex-col">
      <Navbar lang={lang} onToggleLang={toggleLang} />

      <main className="flex-1">
        {/* Editorial Split Architectural Hero + Hairline Facts Strip */}
        <HeroSection lang={lang} tags={tags} />

        {/* Unified Deep-Navy Architectural Observatory Canvas: Section I -> IV -> Footer */}
        <div ref={sentinelRef}>
          {mountBelowFold ? (
            <Suspense fallback={<div className="projects-myth-section min-h-screen" aria-hidden="true" />}>
              <PortalObservatory lang={lang} tags={tags} />
            </Suspense>
          ) : (
            <div className="projects-myth-section min-h-screen" aria-hidden="true" />
          )}
        </div>
      </main>
    </div>
  )
}

export default App
