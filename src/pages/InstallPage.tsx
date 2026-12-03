import { useMemo, useState } from 'react'
import { Check, Copy, Download, Rocket, Search, ShieldCheck, Stethoscope } from 'lucide-react'
import { ParallaxFloat, StaggerGrid, StaggerItem } from '../components/MotionPrimitives'
import { useApp } from '../context/AppContext'
import { ATTACK_SURFACE_VECTORS } from '../data/attackSurface'
import { EXTERNAL_GO_TOOLS } from '../data/triEngine'
import { pick } from '../i18n/translations'

type OsTab = 'linux' | 'manual' | 'windows' | 'native'

const INSTALL_SNIPPETS: Record<OsTab, { label: string; noteId: string; noteEn: string; code: string }> = {
  linux: {
    label: 'Linux / macOS',
    noteId: 'Full zero-sacrifice setup: Python 3.15 via uv, Chromium, wordlists, Tri-Engine (Rust + Go), 10 Go tools + nuclei -ut, dan --doctor.',
    noteEn: 'Full zero-sacrifice setup: Python 3.15 via uv, Chromium, wordlists, Tri-Engine (Rust + Go), 10 Go tools + nuclei -ut, and --doctor.',
    code: `git clone https://github.com/Verdamt/Verdamt-Snipe.git
cd Verdamt-Snipe

bash install/setup.sh
snipe --doctor`,
  },
  manual: {
    label: 'Manual (uv)',
    noteId: 'Instalasi bertahap memakai virtualenv Python 3.15 yang dikelola uv.',
    noteEn: 'Step-by-step installation using a uv-managed Python 3.15 virtualenv.',
    code: `uv venv --python 3.15 .venv
uv pip install --python .venv/bin/python -r requirements.txt
.venv/bin/playwright install chromium
.venv/bin/python verd.py --setup-wordlists
bash install/install-engine.sh
./snipe --doctor`,
  },
  windows: {
    label: 'Windows',
    noteId: 'PowerShell bootstrapper otomatis. HTML & SARIF penuh; Go daemon otomatis fallback mulus ke Python AsyncIO.',
    noteEn: 'Automated PowerShell bootstrapper. Full HTML & SARIF; Go daemon falls back seamlessly to Python AsyncIO.',
    code: `git clone https://github.com/Verdamt/Verdamt-Snipe.git
cd Verdamt-Snipe

powershell -ExecutionPolicy Bypass -File install\\setup.ps1
.\\.venv\\Scripts\\python.exe verd.py --doctor`,
  },
  native: {
    label: 'Tri-Engine SHA-256',
    noteId: 'Binary prebuilt terverifikasi SHA-256 untuk Linux & macOS (amd64/arm64) tanpa perlu compiler Go/Rust.',
    noteEn: 'SHA-256 verified prebuilt binaries for Linux & macOS (amd64/arm64) without Go/Rust toolchains.',
    code: `bash install/install-engine.sh

# Instant rollback to pure Python anytime (100% parity):
export SNIP_RS=off`,
  },
}

export function InstallPage() {
  const { lang } = useApp()
  const [osTab, setOsTab] = useState<OsTab>('linux')
  const [copied, setCopied] = useState(false)
  const [surfaceQuery, setSurfaceQuery] = useState('')
  const [sevFilter, setSevFilter] = useState<'ALL' | 'Critical' | 'High' | 'Medium'>('ALL')

  const snippet = INSTALL_SNIPPETS[osTab]

  const vectors = useMemo(() => {
    const q = surfaceQuery.trim().toLowerCase()
    return ATTACK_SURFACE_VECTORS.filter((v) => {
      const matchSev = sevFilter === 'ALL' || v.severity === sevFilter
      const matchQ =
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.owasp.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q)
      return matchSev && matchQ
    })
  }, [surfaceQuery, sevFilter])

  const handleCopy = () => {
    navigator.clipboard?.writeText(snippet.code).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div>
      <div className="hero-aura border-b" style={{ borderColor: 'var(--border)' }}>
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-22 lg:px-12">
          <header className="max-w-3xl">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold"
              style={{ backgroundColor: 'var(--sage-soft)', color: 'var(--sage)' }}
            >
              <Download className="h-3.5 w-3.5" />
              <span>install/setup.sh · install/setup.ps1</span>
            </span>
            <h1 className="mt-4 text-3xl font-semibold sm:text-5xl lg:text-[54px] lg:leading-[1.08]" style={{ color: 'var(--ink)' }}>
              {lang === 'id' ? 'Mulai dalam satu perintah.' : 'Up and running in one command.'}
            </h1>
            <p className="mt-5 text-base leading-relaxed sm:text-lg" style={{ color: 'var(--ink-2)' }}>
              {lang === 'id'
                ? 'Membutuhkan Python 3.15+ (disiapkan otomatis oleh uv), Git, dan RAM 2 GB+ (4 GB disarankan untuk Playwright Chromium).'
                : 'Requires Python 3.15+ (auto-provisioned via uv), Git, and 2 GB+ RAM (4 GB recommended for Playwright Chromium).'}
            </p>
          </header>

          {/* 3 Sculpted Onboarding Cards */}
          <StaggerGrid className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Download,
                tone: 'var(--accent)',
                bg: 'var(--accent-soft)',
                step: 'STEP 01',
                title: lang === 'id' ? 'Clone & Bootstrap' : 'Clone & Bootstrap',
                desc:
                  lang === 'id'
                    ? 'Jalankan bash install/setup.sh untuk Python 3.15, Chromium, Tri-Engine Rust/Go, dan 10 binary Go.'
                    : 'Run bash install/setup.sh to provision Python 3.15, Chromium, Rust/Go Tri-Engine, and 10 Go binaries.',
              },
              {
                icon: Stethoscope,
                tone: 'var(--sage)',
                bg: 'var(--sage-soft)',
                step: 'STEP 02',
                title: lang === 'id' ? 'Cek Kesehatan Sistem' : 'Verify Preflight',
                desc:
                  lang === 'id'
                    ? 'Jalankan snipe --doctor untuk memverifikasi versi lockstep v0.4.2 dan kesiapan fallback.'
                    : 'Run snipe --doctor to verify lockstep v0.4.2 binaries and inspect any honest fallback status.',
              },
              {
                icon: Rocket,
                tone: 'var(--blue)',
                bg: 'var(--blue-soft)',
                step: 'STEP 03',
                title: lang === 'id' ? 'Mulai Audit Terotorisasi' : 'Launch Authorized Audit',
                desc:
                  lang === 'id'
                    ? 'Awali dengan ./snipe 6 target.example (recon cepat) atau ./snipe 5 target.example -s untuk full stealth.'
                    : 'Start with ./snipe 6 target.example (fast recon) or ./snipe 5 target.example -s for full stealth.',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <StaggerItem key={item.step}>
                  <div className="card-elevated h-full rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-xl"
                        style={{ backgroundColor: item.bg, color: item.tone }}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[11px] font-semibold" style={{ color: item.tone }}>
                        {item.step}
                      </span>
                    </div>
                    <h2 className="mt-4 text-base font-semibold" style={{ color: 'var(--ink)' }}>
                      {item.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed sm:text-[13.5px]" style={{ color: 'var(--ink-2)' }}>
                      {item.desc}
                    </p>
                  </div>
                </StaggerItem>
              )
            })}
          </StaggerGrid>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
        {/* OS Tabs & Elevated Code Block */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="seg-track inline-flex flex-wrap rounded-full p-1">
              {(Object.keys(INSTALL_SNIPPETS) as OsTab[]).map((key) => {
                const active = osTab === key
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setOsTab(key)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer sm:text-[13px] ${
                      active ? 'seg-active' : ''
                    }`}
                    style={{ color: active ? 'var(--ink)' : 'var(--muted)' }}
                  >
                    {INSTALL_SNIPPETS[key].label}
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-colors hover:bg-[var(--subtle)] cursor-pointer"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: copied ? 'var(--sage)' : 'var(--ink)' }}
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? (lang === 'id' ? 'Tersalin' : 'Copied') : lang === 'id' ? 'Salin skrip' : 'Copy snippet'}</span>
            </button>
          </div>

          <p className="mt-6 max-w-3xl text-sm sm:text-[15px]" style={{ color: 'var(--ink-2)' }}>
            {lang === 'id' ? snippet.noteId : snippet.noteEn}
          </p>

          <ParallaxFloat offset={16}>
            <pre
              className="card-elevated mt-5 overflow-x-auto rounded-[22px] p-6 font-mono text-xs leading-[1.8] sm:text-sm"
              style={{ backgroundColor: 'var(--code-bg)', color: 'var(--ink)' }}
            >
              <code>{snippet.code}</code>
            </pre>
          </ParallaxFloat>
        </section>

        {/* 10 External Go Security Tools Card */}
        <section className="mt-24 border-t pt-16" style={{ borderColor: 'var(--border)' }}>
          <h2 className="text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
            {lang === 'id' ? '10 Binary Go Eksternal & Degradasi Jujur' : '10 External Go Binaries & Honest Degradation'}
          </h2>
          <div className="card-elevated mt-8 overflow-x-auto rounded-[22px] p-3 sm:p-5">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
                  <th className="py-3.5 pr-6 pl-3 font-medium">Tool</th>
                  <th className="py-3.5 pr-6 font-medium">Impact if Missing</th>
                  <th className="py-3.5 pr-6 font-medium">Role</th>
                  <th className="py-3.5 pr-3 font-medium">Fallback</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
                {EXTERNAL_GO_TOOLS.map((t) => (
                  <tr key={t.name} className="transition-colors hover:bg-[var(--subtle)]/50">
                    <td className="py-4 pr-6 pl-3 font-mono text-xs font-semibold sm:text-[13px]" style={{ color: 'var(--ink)' }}>{t.name}</td>
                    <td
                      className="py-4 pr-6 font-mono text-xs capitalize"
                      style={{ color: t.impact === 'behavior' ? 'var(--accent)' : t.impact === 'coverage' ? 'var(--warn)' : 'var(--sage)' }}
                    >
                      {t.impact}
                    </td>
                    <td className="py-4 pr-6" style={{ color: 'var(--ink-2)' }}>{pick(t.role, lang)}</td>
                    <td className="py-4 pr-3" style={{ color: 'var(--muted)' }}>{pick(t.fallbackNote, lang)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 18-Vector Attack Surface Table Card */}
        <section className="mt-24 border-t pt-16" style={{ borderColor: 'var(--border)' }}>
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                <h2 className="text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
                  {lang === 'id' ? 'Cakupan Attack Surface (18 Vektor Utama)' : 'Attack Surface Coverage (18 Primary Vectors)'}
                </h2>
              </div>
              <p className="mt-1.5 text-xs sm:text-[13.5px]" style={{ color: 'var(--muted)' }}>
                104 CVSS v3.1 catalog · 105 OWASP Top 10:2021 mappings
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {(['ALL', 'Critical', 'High', 'Medium'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSevFilter(s)}
                  className="rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                  style={{
                    backgroundColor: sevFilter === s ? 'var(--btn-bg)' : 'var(--surface)',
                    borderColor: sevFilter === s ? 'var(--btn-bg)' : 'var(--border)',
                    color: sevFilter === s ? 'var(--btn-fg)' : 'var(--ink-2)',
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute top-3 left-4 h-4 w-4" style={{ color: 'var(--muted)' }} />
              <input
                type="text"
                value={surfaceQuery}
                onChange={(e) => setSurfaceQuery(e.target.value)}
                placeholder={lang === 'id' ? 'Filter SQLi, SSRF, JWT, OWASP...' : 'Filter SQLi, SSRF, JWT, OWASP...'}
                className="w-full rounded-full border py-2.5 pr-4 pl-11 text-xs sm:text-sm outline-none"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
              />
            </div>
            <div className="font-mono text-xs" style={{ color: 'var(--muted)' }}>
              {lang === 'id' ? `Menampilkan ${vectors.length} dari ${ATTACK_SURFACE_VECTORS.length} vektor` : `Showing ${vectors.length} of ${ATTACK_SURFACE_VECTORS.length} vectors`}
            </div>
          </div>

          <div className="card-elevated mt-6 overflow-x-auto rounded-[22px] p-3 sm:p-5">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
                  <th className="py-3.5 pr-6 pl-3 font-medium">Vulnerability</th>
                  <th className="py-3.5 pr-6 font-medium">CVSS</th>
                  <th className="py-3.5 pr-6 font-medium">OWASP</th>
                  <th className="py-3.5 pr-3 font-medium">Verification Method</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
                {vectors.map((v) => (
                  <tr key={v.id} className="transition-colors hover:bg-[var(--subtle)]/50">
                    <td className="py-4 pr-6 pl-3 font-medium" style={{ color: 'var(--ink)' }}>{v.name}</td>
                    <td
                      className="tabular py-4 pr-6 whitespace-nowrap font-mono text-xs font-semibold"
                      style={{ color: v.severity === 'Critical' ? 'var(--danger)' : v.severity === 'High' ? 'var(--accent)' : 'var(--warn)' }}
                    >
                      {v.severity} ({v.cvss})
                    </td>
                    <td className="py-4 pr-6 whitespace-nowrap font-mono text-xs" style={{ color: 'var(--muted)' }}>{v.owasp}</td>
                    <td className="py-4 pr-3" style={{ color: 'var(--ink-2)' }}>{v.verification}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}
