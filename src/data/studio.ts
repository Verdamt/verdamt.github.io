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
  antaresSite: 'https://verdamt.github.io/Antares/',
  antaresRepo: 'https://github.com/Verdamt/Antares',
  antaresReleases: 'https://github.com/Verdamt/Antares/releases',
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
    detail: { en: 'Antares · ZERTA', id: 'Antares · ZERTA' },
  },
  {
    value: 'Rust · Go · Py',
    label: { en: 'Native Systems Stack', id: 'Stack Native' },
    detail: { en: 'Zero Electron · Compiled Hot-Paths', id: 'Tanpa Electron · Hot-Path Terkompilasi' },
  },
  {
    value: '1,957+',
    label: { en: 'Verified Tests', id: 'Unit Test Terverifikasi' },
    detail: { en: 'Antares 1,808+ · ZERTA 149/149', id: 'Antares 1.808+ · ZERTA 149/149' },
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
    spec: 'Edition 2021/2024 · PyO3 · egui',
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
  id: 'antares' | 'zerta'
  index: string
  name: string
  subtitle: BilingualText
  repo: 'Antares' | 'Zerta'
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
    id: 'antares',
    index: '01',
    name: 'Antares',
    subtitle: {
      en: 'Async-First Web Security Framework (formerly Verdamt-Snipe)',
      id: 'Framework Audit Keamanan Web Async-First (ex Verdamt-Snipe)',
    },
    repo: 'Antares',
    fallbackVersion: 'v0.4.4',
    category: { en: 'Security Framework', id: 'Framework Keamanan' },
    license: 'MIT',
    accent: 'var(--gold)',
    accentSoft: 'var(--gold-soft)',
    iconSrc: './assets/antares-mark-128.webp',
    siteUrl: STUDIO_LINKS.antaresSite,
    repoUrl: STUDIO_LINKS.antaresRepo,
    releasesUrl: STUDIO_LINKS.antaresReleases,
    quickCmd: 'git clone https://github.com/Verdamt/Antares.git && cd Antares && bash install/setup.sh',
    ctaLabel: { en: 'Open Antares Docs', id: 'Buka Dokumentasi Antares' },
    summary: {
      en: 'Deterministic reconnaissance and penetration testing engine uniting Python 3.15+ AsyncIO, GIL-free Rust core (12 features), Go verdamt-engine Proto v5, SQLite v3 Cross-Run Asset Graph, Attack-Path Correlator, and 10 Playwright Chromium modules under fail-closed OPSEC.',
      id: 'Mesin pengintaian dan pengujian penetrasi deterministik yang memadukan Python 3.15+ AsyncIO, inti Rust bebas-GIL (12 fitur), Go verdamt-engine Proto v5, Cross-Run Asset Graph SQLite v3, Attack-Path Correlator, dan 10 modul Playwright Chromium dengan OPSEC fail-closed.',
    },
    stack: ['Python 3.15+', 'Rust Core', 'Go Proto v5', 'Playwright', 'SQLite WAL v3'],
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
      en: 'Offline-First Rust Security Cockpit Terminal Workstation',
      id: 'Workstation Terminal Kokpit Keamanan Rust-Native & Offline-First',
    },
    repo: 'Zerta',
    fallbackVersion: 'v0.1.11',
    category: { en: 'Desktop Workstation', id: 'Workstation Desktop' },
    license: 'GPL-3.0',
    accent: 'var(--zerta)',
    accentSoft: 'var(--zerta-soft)',
    iconSrc: './assets/zerta-mark-128.webp',
    siteUrl: STUDIO_LINKS.zertaSite,
    repoUrl: STUDIO_LINKS.zertaRepo,
    releasesUrl: STUDIO_LINKS.zertaReleases,
    quickCmd: 'sudo apt install ./zerta_0.1.11_amd64.deb',
    ctaLabel: { en: 'Open ZERTA & Downloads', id: 'Buka ZERTA & Unduh' },
    summary: {
      en: 'A ground-up Rust security cockpit terminal featuring the VERDAMT Obsidian workspace, collapsible Inspector Rail (CPU/RAM/network telemetry, on-demand 3D WGSL Obsidian Globe, CWD file explorer & security posture radar), terminal-safe Command Palette, and 5 curated themes — zero Electron, zero sockets, zero unsafe Rust.',
      id: 'Terminal kokpit keamanan Rust-native dengan tampilan VERDAMT Obsidian, Inspector Rail lipat (telemetri CPU/RAM/jaringan, Globe 3D WGSL on-demand, file explorer CWD & radar postur keamanan), Command Palette aman-terminal, dan 5 tema terkurasi — nol Electron, nol socket, nol unsafe Rust.',
    },
    stack: ['Rust', 'egui / wgpu', 'WGSL 3D', 'alacritty_terminal', 'Linux .deb / tar.gz'],
    metrics: [
      { value: '0 Unsafe', label: { en: 'Forbid Unsafe Rust', id: 'Forbid Unsafe Rust' } },
      { value: '0 Sockets', label: { en: 'Strict Offline-First', id: 'Strict Offline-First' } },
      { value: '5 Themes', label: { en: 'VERDAMT Obsidian', id: 'VERDAMT Obsidian' } },
    ],
    highlights: [
      {
        en: 'Zerta Command & Zen layouts with Ctrl+Shift+P Command Palette & 5 curated themes',
        id: 'Layout Zerta Command & Zen dengan Command Palette Ctrl+Shift+P & 5 tema terkurasi',
      },
      {
        en: 'Collapsible Inspector Rail with on-demand 3D WGSL Globe, live telemetry & file viewers',
        id: 'Inspector Rail lipat berisi Globe 3D WGSL on-demand, telemetri live & viewer aman',
      },
      {
        en: 'Signed SHA-256 Linux releases (.deb, .AppImage & portable .tar.gz) via GitHub Releases',
        id: 'Paket rilis Linux ber-checksum SHA-256 (.deb, .AppImage & .tar.gz) via GitHub Releases',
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
    endpoint: 'verdamt.github.io/Antares/',
    href: STUDIO_LINKS.antaresSite,
    name: 'Antares',
    role: { en: 'Interactive showcase, lineage (ex Verdamt-Snipe) & v0.4.4 benchmarks', id: 'Showcase interaktif, lineage (ex Verdamt-Snipe) & benchmark v0.4.4' },
    status: 'v0.4.4',
    repoLabel: 'Verdamt/Antares',
    repoHref: STUDIO_LINKS.antaresRepo,
  },
  {
    endpoint: 'verdamt.github.io/Zerta/',
    href: STUDIO_LINKS.zertaSite,
    name: 'ZERTA',
    role: { en: 'Live theme preview, architecture & Linux release downloads', id: 'Preview tema live, arsitektur & unduhan rilis Linux' },
    status: 'v0.1.11',
    repoLabel: 'Verdamt/Zerta',
    repoHref: STUDIO_LINKS.zertaRepo,
  },
]

export async function fetchLatestTag(
  repo: 'Antares' | 'Zerta',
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
