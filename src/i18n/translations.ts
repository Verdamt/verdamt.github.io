import type { Lang } from '../context/AppContext'

export interface BilingualText {
  id: string
  en: string
}

export function pick(text: BilingualText, lang: Lang): string {
  return lang === 'id' ? text.id : text.en
}

export const NAV_COPY = {
  overview: { id: 'Ringkasan', en: 'Overview' },
  architecture: { id: 'Arsitektur', en: 'Architecture' },
  benchmarks: { id: 'Benchmark', en: 'Benchmarks' },
  cli: { id: 'CLI & Mode', en: 'CLI & Modes' },
  install: { id: 'Instalasi', en: 'Install' },
} as const
