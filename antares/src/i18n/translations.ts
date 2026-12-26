export type Lang = 'en' | 'id'

export interface BilingualText {
  en: string
  id: string
}

export function pick(text: BilingualText, lang: Lang): string {
  return text[lang]
}

export type SectionId = 'showcase' | 'capabilities' | 'specs' | 'install'

export const SECTION_ORDER: SectionId[] = [
  'showcase',
  'capabilities',
  'specs',
  'install',
]

export const SECTION_ROMAN: Record<SectionId, string> = {
  showcase: 'I',
  capabilities: 'II',
  specs: 'III',
  install: 'IV',
}

export const SECTION_NAV: Record<SectionId, BilingualText> = {
  showcase: { en: 'Showcase', id: 'Showcase' },
  capabilities: { en: 'Capabilities', id: 'Kapabilitas' },
  specs: { en: 'Architecture', id: 'Arsitektur' },
  install: { en: 'Install', id: 'Instalasi' },
}

export const PORTAL_URL = 'https://verdamt.github.io/'
export const GITHUB_PROFILE_URL = 'https://github.com/Verdamt'
export const SSH_CLONE_URL = 'git@github.com:Verdamt/Antares.git'
export const WORKSPACE_VERSION = '0.4.4'
