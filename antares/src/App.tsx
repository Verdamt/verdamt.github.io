import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { HeroSection } from './components/HeroSection'
import { Navbar } from './components/Navbar'
import { AppProvider } from './context/AppContext'

const AntaresSections = lazy(() => import('./components/AntaresSections'))

function AntaresBody() {
  const [mountBelowFold, setMountBelowFold] = useState(false)
  const sentinelRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (mountBelowFold) return
    const activate = () => setMountBelowFold(true)
    const hash = window.location.hash.trim()
    if (hash && hash !== '#top') {
      activate()
      return
    }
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
            { rootMargin: '220px 0px' }
          )
        : null
    if (io && sentinel) io.observe(sentinel)

    window.addEventListener('scroll', activate, { passive: true, once: true })
    window.addEventListener('touchstart', activate, { passive: true, once: true })
    window.addEventListener('pointerdown', activate, { passive: true, once: true })
    window.addEventListener('keydown', activate, { passive: true, once: true })
    window.addEventListener('verdamt:mount-sections', activate, { once: true })

    return () => {
      io?.disconnect()
      window.removeEventListener('scroll', activate)
      window.removeEventListener('touchstart', activate)
      window.removeEventListener('pointerdown', activate)
      window.removeEventListener('keydown', activate)
      window.removeEventListener('verdamt:mount-sections', activate)
    }
  }, [mountBelowFold])

  return (
    <div
      className="min-h-screen w-full overflow-x-clip"
      style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
    >
      <Navbar />
      <main>
        <HeroSection />
        <div ref={sentinelRef}>
          {mountBelowFold ? (
            <Suspense fallback={<div className="min-h-screen" style={{ backgroundColor: '#0e0305' }} aria-hidden="true" />}>
              <AntaresSections />
            </Suspense>
          ) : (
            <div className="min-h-screen" style={{ backgroundColor: '#0e0305' }} aria-hidden="true" />
          )}
        </div>
      </main>
    </div>
  )
}

export function App() {
  return (
    <AppProvider>
      <AntaresBody />
    </AppProvider>
  )
}

export default App
