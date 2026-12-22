export type Lang = 'en' | 'id'

export interface BilingualText {
  en: string
  id: string
}

export function pick(text: BilingualText, lang: Lang): string {
  return lang === 'id' ? text.id : text.en
}

export const STUDIO_LINKS = {
  portal: 'https://verdamt.github.io/',
  githubProfile: 'https://github.com/Verdamt',
  snipeSite: 'https://verdamt.github.io/Snipe/',
  snipeRepo: 'https://github.com/Verdamt/Snipe',
  snipeReleases: 'https://github.com/Verdamt/Snipe/releases',
  zertaSite: 'https://verdamt.github.io/Zerta/',
  zertaRepo: 'https://github.com/Verdamt/Zerta',
  zertaReleases: 'https://github.com/Verdamt/Zerta/releases',
} as const

export interface StudioFact {
  value: string
  label: BilingualText
  detail: BilingualText
}

export const STUDIO_FACTS: StudioFact[] = [
  {
    value: '02',
    label: { en: 'Flagship Projects', id: 'Proyek Unggulan' },
    detail: { en: 'Verdamt-Snipe · ZERTA', id: 'Verdamt-Snipe · ZERTA' },
  },
  {
    value: 'Rust · Go · Py',
    label: { en: 'Native Systems Stack', id: 'Stack Native' },
    detail: { en: 'Zero Electron · Compiled Hot-Paths', id: 'Tanpa Electron · Hot-Path Terkompilasi' },
  },
  {
    value: '1,915+',
    label: { en: 'Verified Tests', id: 'Unit Test Terverifikasi' },
    detail: { en: 'Snipe 1,808+ · ZERTA 107/107', id: 'Snipe 1.808+ · ZERTA 107/107' },
  },
  {
    value: '73.60×',
    label: { en: 'Rust Hot-Path', id: 'Hot-Path Rust' },
    detail: { en: 'DOM-XSS Taint · Go −96.7% TCP', id: 'DOM-XSS Taint · Go −96.7% TCP' },
  },
  {
    value: '0 Unsafe',
    label: { en: 'Memory & Socket Safety', id: 'Keamanan Memori & Socket' },
    detail: { en: 'forbid(unsafe_code) · Zero Sockets', id: 'forbid(unsafe_code) · Nol Socket' },
  },
  {
    value: '0 Telemetry',
    label: { en: 'Offline-First Defaults', id: 'Default Offline-First' },
    detail: { en: 'Fail-Closed OPSEC · Local-Only Data', id: 'OPSEC Fail-Closed · Data Lokal' },
  },
  {
    value: 'Cross-Platform',
    label: { en: 'Native Portability', id: 'Portabilitas Native' },
    detail: { en: 'Linux · macOS · Windows', id: 'Linux · macOS · Windows' },
  },
  {
    value: 'MIT / GPL-3',
    label: { en: 'Publicly Auditable', id: 'Terbuka & Terukur' },
    detail: { en: 'Open Source · Reproducible Harnesses', id: 'Open Source · Benchmark Reproducible' },
  },
]

export interface StackDiscipline {
  lang: string
  spec: string
  role: BilingualText
}

export const STACK_DISCIPLINES: StackDiscipline[] = [
  {
    lang: 'Rust',
    spec: 'Edition 2024 · PyO3 ABI3 · iced',
    role: { en: 'GIL-free parsers & zero-unsafe native GUI', id: 'Parser bebas-GIL & GUI native 0-unsafe' },
  },
  {
    lang: 'Go',
    spec: 'Stdlib Proto v5 · CGO_ENABLED=0',
    role: { en: 'Pooled keep-alive IPC daemon (6 targets)', id: 'Daemon IPC pooled keep-alive (6 target)' },
  },
  {
    lang: 'Python',
    spec: '3.15+ AsyncIO · PEP 750/784/810',
    role: { en: 'Orchestration, Playwright & SQLite WAL v3', id: 'Orkestrasi, Playwright & SQLite WAL v3' },
  },
  {
    lang: 'WGSL',
    spec: 'wgpu · Hardware-Accelerated 3D',
    role: { en: 'Offline 3D telemetry globe & HUD rendering', id: 'Globe telemetri 3D offline & render HUD' },
  },
]

export interface ProductMetric {
  value: string
  label: BilingualText
}

export interface FlagshipProduct {
  id: 'snipe' | 'zerta'
  index: string
  name: string
  subtitle: BilingualText
  repo: 'Snipe' | 'Zerta'
  fallbackVersion: string
  codename?: string
  category: BilingualText
  license: string
  accent: string
  accentSoft: string
  iconSrc: string
  siteUrl: string
  repoUrl: string
  releasesUrl: string
  quickCmd: string
  ctaLabel: BilingualText
  summary: BilingualText
  stack: string[]
  metrics: ProductMetric[]
  highlights: BilingualText[]
}

export const FLAGSHIP_PRODUCTS: FlagshipProduct[] = [
  {
    id: 'snipe',
    index: '01',
    name: 'Verdamt-Snipe',
    subtitle: {
      en: 'Async-First Web Security & Vulnerability Auditing Framework',
      id: 'Framework Audit Keamanan Web & Kerentanan Async-First',
    },
    repo: 'Snipe',
    fallbackVersion: 'v0.4.4',
    codename: 'ANTARES',
    category: { en: 'Security Framework', id: 'Framework Keamanan' },
    license: 'MIT',
    accent: 'var(--gold)',
    accentSoft: 'var(--gold-soft)',
    iconSrc: './assets/snipe-mark-128.png',
    siteUrl: STUDIO_LINKS.snipeSite,
    repoUrl: STUDIO_LINKS.snipeRepo,
    releasesUrl: STUDIO_LINKS.snipeReleases,
    quickCmd: 'git clone https://github.com/Verdamt/Snipe.git && cd Snipe && bash install/setup.sh',
    ctaLabel: { en: 'Open Snipe Docs', id: 'Buka Dokumentasi Snipe' },
    summary: {
      en: 'Deterministic reconnaissance and penetration testing engine uniting Python 3.15+ AsyncIO, GIL-free Rust snipe-rs (12 features), Go verdamt-engine Proto v5, SQLite v3 Cross-Run Asset Graph, Attack-Path Correlator, and 10 Playwright Chromium modules under fail-closed OPSEC.',
      id: 'Mesin pengintaian dan pengujian penetrasi deterministik yang memadukan Python 3.15+ AsyncIO, Rust snipe-rs bebas-GIL (12 fitur), Go verdamt-engine Proto v5, Cross-Run Asset Graph SQLite v3, Attack-Path Correlator, dan 10 modul Playwright Chromium dengan OPSEC fail-closed.',
    },
    stack: ['Python 3.15+', 'Rust snipe-rs', 'Go Proto v5', 'Playwright', 'SQLite WAL v3'],
    metrics: [
      { value: '73.60×', label: { en: 'Rust DOM-XSS Taint', id: 'Rust DOM-XSS Taint' } },
      { value: '−96.7%', label: { en: 'Go TCP Churn', id: 'Churn TCP Go' } },
      { value: '1,808+', label: { en: 'Automated Tests', id: 'Unit Test' } },
    ],
    highlights: [
      {
        en: '7 deterministic scan pipelines with fail-closed verdamt.evidence/v1 proof gating',
        id: '7 mode pipeline deterministik dengan gerbang bukti fail-closed verdamt.evidence/v1',
      },
      {
        en: 'Cross-Run Asset Graph & zero-LLM Attack-Path Correlator across 7 declarative rules',
        id: 'Cross-Run Asset Graph & Attack-Path Correlator deterministik (zero-LLM) pada 7 aturan',
      },
      {
        en: '30 FPS Zen Textual Cockpit, live --replay regression testing, HTML/PDF/SARIF reports',
        id: 'Cockpit Textual Zen 30 FPS, uji regresi --replay langsung, serta laporan HTML/PDF/SARIF',
      },
    ],
  },
  {
    id: 'zerta',
    index: '02',
    name: 'ZERTA',
    subtitle: {
      en: 'Rust-Native Security-Hardened Sci-Fi Terminal Workstation',
      id: 'Workstation Terminal Desktop Sci-Fi Rust-Native & Hardened',
    },
    repo: 'Zerta',
    fallbackVersion: 'v0.1.0',
    category: { en: 'Desktop Workstation', id: 'Workstation Desktop' },
    license: 'GPL-3.0',
    accent: 'var(--zerta)',
    accentSoft: 'var(--zerta-soft)',
    iconSrc: './assets/zerta-mark-128.png',
    siteUrl: STUDIO_LINKS.zertaSite,
    repoUrl: STUDIO_LINKS.zertaRepo,
    releasesUrl: STUDIO_LINKS.zertaReleases,
    quickCmd: 'sudo apt install ./zerta_0.1.0_amd64.deb',
    ctaLabel: { en: 'Open ZERTA & Downloads', id: 'Buka ZERTA & Unduh' },
    summary: {
      en: 'A ground-up Rust desktop terminal emulator and live system telemetry workstation featuring a GPU-rendered 3D WGSL globe, live filesystem explorer, 19-layout on-screen keyboard, and 5 visual themes — built with zero Electron, zero listening sockets, and zero unsafe Rust.',
      id: 'Emulator terminal desktop dan workstation telemetri sistem real-time yang dibangun dari nol di Rust — dilengkapi bola dunia 3D WGSL, penjelajah berkas, keyboard virtual 19 layout, dan 5 tema visual tanpa Electron, tanpa socket terbuka, dan tanpa unsafe Rust.',
    },
    stack: ['Rust', 'iced / wgpu', 'WGSL 3D', 'alacritty_terminal', 'Linux .deb / tar.gz'],
    metrics: [
      { value: '0 Unsafe', label: { en: 'Forbid Unsafe Rust', id: 'Forbid Unsafe Rust' } },
      { value: '0 Sockets', label: { en: 'Strict Offline-First', id: 'Strict Offline-First' } },
      { value: '107 / 107', label: { en: 'Verified Tests', id: 'Test Terverifikasi' } },
    ],
    highlights: [
      {
        en: 'Native PTY terminal powered by alacritty_terminal & portable-pty with 5 live themes',
        id: 'Terminal PTY native berbasis alacritty_terminal & portable-pty dengan 5 tema live',
      },
      {
        en: 'GPU-accelerated WGSL 3D telemetry globe, CPU/RAM/network gauges & file manager',
        id: 'Globe telemetri 3D WGSL berakselerasi GPU, panel CPU/RAM/jaringan & file manager',
      },
      {
        en: 'Signed SHA-256 Linux releases (.deb & portable .tar.gz) via GitHub Releases',
        id: 'Paket rilis Linux ber-checksum SHA-256 (.deb & .tar.gz portabel) via GitHub Releases',
      },
    ],
  },
]

export interface StudioPrinciple {
  num: string
  title: BilingualText
  body: BilingualText
}

export const ENGINEERING_PRINCIPLES: StudioPrinciple[] = [
  {
    num: '01',
    title: { en: 'Native Over Bloated', id: 'Native di Atas Runtime Berat' },
    body: {
      en: 'Compiled hot-paths in Rust, Go, and WGSL replace heavyweight wrappers. No bundled Chromium runtimes for desktop apps, and zero unnecessary third-party chains.',
      id: 'Hot-path terkompilasi di Rust, Go, dan WGSL menggantikan wrapper berat. Tanpa bundling Electron untuk aplikasi desktop dan tanpa rantai dependensi tak perlu.',
    },
  },
  {
    num: '02',
    title: { en: 'Fail-Closed & Offline-First', id: 'Fail-Closed & Offline-First' },
    body: {
      en: 'Security guarantees never degrade silently. Broken proxies block egress immediately, desktop tools bind zero sockets, and no analytics scripts phone home.',
      id: 'Jaminan keamanan tidak pernah turun diam-diam. Proxy putus langsung memblokir egress, aplikasi desktop membuka 0 socket, dan tanpa telemetri eksternal.',
    },
  },
  {
    num: '03',
    title: { en: 'Empirical, Not Claimed', id: 'Empiris, Bukan Klaim Kosong' },
    body: {
      en: 'Every speedup, parity guarantee, and guardrail is backed by reproducible benchmark harnesses, automated test suites, and candid measurements of real-world ceilings.',
      id: 'Setiap angka percepatan, paritas, dan guardrail didukung harness benchmark reproducible, suite pengujian otomatis, dan catatan batas yang jujur.',
    },
  },
  {
    num: '04',
    title: { en: 'Quiet Operator Craft', id: 'Ketenangan untuk Operator' },
    body: {
      en: 'Interfaces stay calm, legible, and keyboard-first under real workload — engineered for practitioners who care about signal density over visual gimmicks.',
      id: 'Antarmuka tetap tenang, terbaca jelas, dan keyboard-first di bawah beban nyata — dirancang untuk praktisi yang mengutamakan kepadatan sinyal dibanding gimik.',
    },
  },
]

export interface EcosystemEntry {
  endpoint: string
  href: string
  name: string
  role: BilingualText
  status: string
  repoLabel: string
  repoHref: string
}

export const ECOSYSTEM_INDEX: EcosystemEntry[] = [
  {
    endpoint: 'verdamt.github.io/',
    href: STUDIO_LINKS.portal,
    name: 'VERDAMT Portal',
    role: { en: 'Main studio index & engineering manifesto', id: 'Indeks studio utama & manifesto rekayasa' },
    status: 'Live',
    repoLabel: 'Verdamt/verdamt.github.io',
    repoHref: 'https://github.com/Verdamt/verdamt.github.io',
  },
  {
    endpoint: 'verdamt.github.io/Snipe/',
    href: STUDIO_LINKS.snipeSite,
    name: 'Verdamt-Snipe',
    role: { en: 'Interactive showcase, CLI builder & v0.4.4 benchmarks', id: 'Showcase interaktif, CLI builder & benchmark v0.4.4' },
    status: 'v0.4.4',
    repoLabel: 'Verdamt/Snipe',
    repoHref: STUDIO_LINKS.snipeRepo,
  },
  {
    endpoint: 'verdamt.github.io/Zerta/',
    href: STUDIO_LINKS.zertaSite,
    name: 'ZERTA',
    role: { en: 'Live theme preview, architecture & Linux release downloads', id: 'Preview tema live, arsitektur & unduhan rilis Linux' },
    status: 'v0.1.0',
    repoLabel: 'Verdamt/Zerta',
    repoHref: STUDIO_LINKS.zertaRepo,
  },
]

export async function fetchLatestTag(
  repo: 'Snipe' | 'Zerta',
  fallback: string,
  signal?: AbortSignal,
): Promise<string> {
  try {
    const res = await fetch(`https://api.github.com/repos/Verdamt/${repo}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal,
    })
    if (res.ok) {
      const data = (await res.json()) as { tag_name?: string }
      if (data.tag_name) return data.tag_name
    }
    const tagsRes = await fetch(`https://api.github.com/repos/Verdamt/${repo}/tags?per_page=1`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal,
    })
    if (tagsRes.ok) {
      const tags = (await tagsRes.json()) as { name?: string }[]
      if (tags[0]?.name) return tags[0].name
    }
  } catch {
    // Offline or API rate limit — static fallback remains authoritative.
  }
  return fallback
}
