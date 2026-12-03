import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'

export type Lang = 'id' | 'en'
export type PageRoute = 'overview' | 'architecture' | 'benchmarks' | 'cli' | 'install'

const HASH_TO_PAGE: Record<string, PageRoute> = {
  '': 'overview',
  '#/': 'overview',
  '#overview': 'overview',
  '#/overview': 'overview',
  '#/architecture': 'architecture',
  '#/benchmarks': 'benchmarks',
  '#/cli': 'cli',
  '#/install': 'install',
}

export const PAGE_TO_HASH: Record<PageRoute, string> = {
  overview: '#/',
  architecture: '#/architecture',
  benchmarks: '#/benchmarks',
  cli: '#/cli',
  install: '#/install',
}

function readHashPage(): PageRoute {
  const h = window.location.hash.trim().toLowerCase()
  return HASH_TO_PAGE[h] ?? 'overview'
}

function readInitialLang(): Lang {
  try {
    const saved = localStorage.getItem('vs-lang')
    if (saved === 'en' || saved === 'id') return saved
  } catch {
    // ignore
  }
  return 'en'
}

interface AppContextValue {
  lang: Lang
  toggleLang: () => void
  page: PageRoute
  navigate: (next: PageRoute) => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(readInitialLang)
  const [page, setPage] = useState<PageRoute>(readHashPage)

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next: Lang = prev === 'en' ? 'id' : 'en'
      document.documentElement.setAttribute('lang', next)
      try {
        localStorage.setItem('vs-lang', next)
      } catch {
        // ignore
      }
      return next
    })
  }, [])

  const navigate = useCallback((next: PageRoute) => {
    const targetHash = PAGE_TO_HASH[next]
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash
    }
    setPage(next)
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang)
    document.title = 'Verdamt-Snipe'
  }, [lang])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [page])

  useEffect(() => {
    const onHashChange = () => {
      setPage(readHashPage())
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return (
    <AppContext.Provider value={{ lang, toggleLang, page, navigate }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
