import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { SECTION_ORDER, type Lang, type SectionId } from '../i18n/translations'

interface AppContextValue {
  lang: Lang
  toggleLang: () => void
  activeSection: SectionId
  scrollToSection: (id: SectionId) => void
}

const AppContext = createContext<AppContextValue | null>(null)

function readInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem('vs-lang')
    if (saved === 'en' || saved === 'id') return saved
  } catch {
    // ignore storage errors
  }
  return 'en'
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en')
  const [activeSection, setActiveSection] = useState<SectionId>('showcase')

  useEffect(() => {
    const saved = readInitialLang()
    if (saved !== 'en') setLang(saved)
  }, [])

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next: Lang = prev === 'en' ? 'id' : 'en'
      try {
        window.localStorage.setItem('vs-lang', next)
        document.documentElement.setAttribute('lang', next)
      } catch {
        // ignore storage errors
      }
      return next
    })
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang)
  }, [lang])

  useEffect(() => {
    let raf = 0
    const updateActive = () => {
      raf = 0
      const probe = 160
      let current: SectionId = SECTION_ORDER[0]
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= probe) {
          current = id
        }
      }
      setActiveSection((prev) => (prev === current ? prev : current))
    }

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateActive)
    }

    updateActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const scrollToSection = useCallback((id: SectionId) => {
    setActiveSection(id)
    window.dispatchEvent(new CustomEvent('verdamt:mount-sections'))
    const tryScroll = (attempts: number) => {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else if (attempts > 0) {
        window.setTimeout(() => tryScroll(attempts - 1), 80)
      }
    }
    tryScroll(25)
  }, [])

  return (
    <AppContext.Provider value={{ lang, toggleLang, activeSection, scrollToSection }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
