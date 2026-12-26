import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Lock,
  Search,
  Terminal,
} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useApp } from '../context/AppContext'
import { CLI_FLAGS, type CliFlagDef } from '../data/cliFlags'
import { DOCTOR_CHECKS, type DoctorCheckItem } from '../data/tuiDoctor'
import { GITHUB_PROFILE_URL, PORTAL_URL, SSH_CLONE_URL, WORKSPACE_VERSION } from '../i18n/translations'
import {
  CornerTicks,
  PedimentRule,
  Reveal,
  SectionDivider,
  SectionEyebrow,
} from './MotionPrimitives'
import { DoctorHealthChart, FlagCategoryChart } from './ObservatoryGraphs'

type InstallTab = 'linux' | 'minimal' | 'manual' | 'windows'
type FlagCat = 'All' | CliFlagDef['category']

const FORMATS: Record<
  InstallTab,
  { label: string; shell: string; code: string }
> = {
  linux: {
    label: 'Linux / macOS',
    shell: 'bash',
    code: `git clone ${SSH_CLONE_URL} && cd Antares
bash install/setup.sh
antares --doctor`,
  },
  minimal: {
    label: 'Minimal',
    shell: 'bash',
    code: `git clone ${SSH_CLONE_URL} && cd Antares
bash install/setup.sh --minimal
antares --doctor`,
  },
  manual: {
    label: 'uv + Engine',
    shell: 'bash',
    code: `git clone ${SSH_CLONE_URL} && cd Antares
uv venv --python 3.15 .venv && uv pip install -r requirements.txt
.venv/bin/playwright install chromium && bash install/install-engine.sh
./snipe --doctor`,
  },
  windows: {
    label: 'Windows',
    shell: 'powershell',
    code: `git clone ${SSH_CLONE_URL}; cd Antares
powershell -ExecutionPolicy Bypass -File install\\setup.ps1
.\\.venv\\Scripts\\python.exe verd.py --doctor`,
  },
}

export function InstallSection() {
  const { lang } = useApp()
  const [tab, setTab] = useState<InstallTab>('linux')
  const [copied, setCopied] = useState(false)
  const [showExtras, setShowExtras] = useState<'none' | 'flags' | 'doctor'>('none')
  const [flagCat, setFlagCat] = useState<FlagCat>('All')
  const [flagQuery, setFlagQuery] = useState('')
  const [doctorCat, setDoctorCat] = useState<'All' | DoctorCheckItem['category']>('All')

  const current = FORMATS[tab]

  const filteredFlags = CLI_FLAGS.filter((f) => {
    if (flagCat !== 'All' && f.category !== flagCat) return false
    const q = flagQuery.trim().toLowerCase()
    if (!q) return true
    return (
      f.flag.toLowerCase().includes(q) ||
      (f.alias?.toLowerCase().includes(q) ?? false) ||
      f.desc[lang].toLowerCase().includes(q)
    )
  })
  const filteredDoctor =
    doctorCat === 'All' ? DOCTOR_CHECKS : DOCTOR_CHECKS.filter((d) => d.category === doctorCat)

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(current.code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <section id="install" className="section-band pt-2 pb-18 sm:pb-24">
      <SectionDivider compact />

      <div className="mx-auto max-w-4xl px-4 pt-2 sm:px-10 lg:px-12">
        {/* Centered Calm Install Plate matching ZERTA DownloadPlateSection behavior */}
        <Reveal>
          <div className="crest-frame flex flex-col items-center rounded-xl px-5 py-8 text-center sm:p-11">
            <CornerTicks />

            <SectionEyebrow
              roman="IV"
              label={lang === 'id' ? 'INSTALASI ANTARES' : 'INSTALL ANTARES'}
            />

            <h2
              className="font-serif mt-4 text-3xl leading-[1.06] font-normal sm:text-4xl lg:text-[3.1rem]"
              style={{ color: 'var(--ink)' }}
            >
              {lang === 'id' ? (
                <>
                  Antares v{WORKSPACE_VERSION} —{' '}
                  <em className="italic" style={{ color: 'var(--gold-bright)' }}>
                    siap dalam hitungan detik.
                  </em>
                </>
              ) : (
                <>
                  Antares v{WORKSPACE_VERSION} —{' '}
                  <em className="italic" style={{ color: 'var(--gold-bright)' }}>
                    ready in seconds.
                  </em>
                </>
              )}
            </h2>

            <PedimentRule />

            {/* Private Repository Notice Pill */}
            <div
              className="mt-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[10px] tracking-[0.14em] uppercase"
              style={{
                backgroundColor: 'rgba(200, 174, 116, 0.08)',
                borderColor: 'var(--border-strong)',
                color: 'var(--gold-bright)',
              }}
            >
              <Lock className="h-3 w-3 shrink-0" />
              <span>
                {lang === 'id'
                  ? 'Repo Privat · Akses SSH Terotorisasi'
                  : 'Private Repository · Authorized SSH Access'}
              </span>
            </div>

            {/* Clean Format Tabs (ZERTA style with smooth layoutId pill) */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-1.5" role="tablist">
              {(Object.keys(FORMATS) as InstallTab[]).map((key) => {
                const active = tab === key
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(key)}
                    className="relative rounded-md border px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer"
                    style={{
                      backgroundColor: active ? 'transparent' : 'rgba(15, 3, 4, 0.85)',
                      borderColor: active ? 'var(--gold-ring)' : 'var(--border)',
                      color: active ? 'var(--gold-bright)' : 'var(--ink-2)',
                      fontWeight: active ? 600 : 400,
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId="sec4-install-tab"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-md"
                        style={{ backgroundColor: 'var(--gold-soft)' }}
                      />
                    )}
                    <span className="relative z-10">{FORMATS[key].label}</span>
                  </button>
                )
              })}
            </div>

            {/* Compact Terminal Code Plate (ZERTA shell header + Copy) */}
            <div
              className="mt-5 w-full min-w-0 overflow-hidden rounded-lg border text-left"
              style={{ backgroundColor: 'var(--code-bg)', borderColor: 'var(--border-strong)' }}
            >
              <div
                className="flex items-center justify-between border-b px-4 py-2"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="flex items-center gap-2 font-mono text-[11px]" style={{ color: 'var(--muted)' }}>
                  <Terminal className="h-3.5 w-3.5" style={{ color: 'var(--gold)' }} />
                  <span>{current.shell}</span>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={copyCode}
                  className="inline-flex items-center gap-1.5 rounded border px-2.5 py-0.5 font-mono text-[10.5px] transition-colors cursor-pointer"
                  style={{
                    borderColor: copied ? 'var(--sage-ring)' : 'var(--border)',
                    color: copied ? 'var(--sage-bright)' : 'var(--ink-2)',
                  }}
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3" />
                      <span>{lang === 'id' ? 'Tersalin' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>{lang === 'id' ? 'Salin' : 'Copy'}</span>
                    </>
                  )}
                </motion.button>
              </div>
              <AnimatePresence mode="wait">
                <motion.pre
                  key={tab}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="overflow-x-auto p-4 font-mono text-[11px] leading-[1.7] sm:text-xs"
                  style={{ color: 'var(--sage-bright)' }}
                >
                  <code>{current.code}</code>
                </motion.pre>
              </AnimatePresence>
            </div>

            {/* Symmetrical ZERTA-Style Action Row */}
            <div className="mt-6 grid w-full max-w-[380px] grid-cols-2 gap-2 sm:mt-7 sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                className="col-span-2 inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-xs font-medium transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
              >
                <Lock className="h-3.5 w-3.5 shrink-0" />
                <span>{lang === 'id' ? 'Akses via @Verdamt' : 'Access via @Verdamt'}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>

              <a
                href={PORTAL_URL}
                className="inline-flex min-w-0 items-center justify-center gap-1 rounded-md border px-3 py-2.5 font-mono text-[11px] whitespace-nowrap transition-colors hover:border-[var(--gold)] hover:bg-[var(--gold-soft)] sm:px-4 sm:text-xs"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
              >
                <span>VERDAMT Portal</span>
                <ArrowUpRight className="h-3 w-3 shrink-0" style={{ color: 'var(--gold)' }} />
              </a>

              <button
                type="button"
                onClick={() => setShowExtras((cur) => (cur === 'flags' ? 'none' : 'flags'))}
                className="inline-flex min-w-0 items-center justify-center gap-1 rounded-md border px-3 py-2.5 font-mono text-[11px] whitespace-nowrap transition-colors hover:border-[var(--sage-ring)] sm:px-4 sm:text-xs cursor-pointer"
                style={{
                  borderColor: showExtras === 'flags' ? 'var(--sage-ring)' : 'var(--border)',
                  color: showExtras === 'flags' ? 'var(--sage-bright)' : 'var(--ink-2)',
                }}
              >
                <span>CLI Flags ({CLI_FLAGS.length})</span>
                {showExtras === 'flags' ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
              </button>

              <button
                type="button"
                onClick={() => setShowExtras((cur) => (cur === 'doctor' ? 'none' : 'doctor'))}
                className="col-span-2 inline-flex items-center justify-center gap-1 rounded-md border px-3 py-2.5 font-mono text-[11px] whitespace-nowrap transition-colors hover:border-[var(--sage-ring)] sm:col-span-1 sm:px-4 sm:text-xs cursor-pointer"
                style={{
                  borderColor: showExtras === 'doctor' ? 'var(--sage-ring)' : 'var(--border)',
                  color: showExtras === 'doctor' ? 'var(--sage-bright)' : 'var(--ink-2)',
                }}
              >
                <span>Doctor ({DOCTOR_CHECKS.length}/21)</span>
                {showExtras === 'doctor' ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
              </button>
            </div>
          </div>
        </Reveal>

        {/* Expandable Power-User Reference Drawers (collapsed by default for calm UX) */}
        <AnimatePresence>
          {showExtras === 'flags' && (
            <motion.div
              key="flags-drawer"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="crest-frame mt-5 overflow-hidden rounded-xl"
            >
              <div
                className="flex flex-col gap-3 border-b px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5"
                style={{ backgroundColor: 'rgba(20, 5, 7, 0.94)', borderColor: 'var(--border)' }}
              >
                <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase" style={{ color: 'var(--gold-bright)' }}>
                  CLI Flags ({filteredFlags.length}/{CLI_FLAGS.length})
                </span>
                <div className="relative w-full sm:w-[240px]">
                  <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2" style={{ color: 'var(--muted)' }} />
                  <input
                    type="text"
                    value={flagQuery}
                    onChange={(e) => setFlagQuery(e.target.value)}
                    placeholder={lang === 'id' ? 'Cari flag...' : 'Filter flags...'}
                    className="w-full rounded-md border py-1 pr-3 pl-8 font-mono text-[11px] outline-none"
                    style={{ backgroundColor: 'var(--code-bg)', borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
                  />
                </div>
              </div>
              <FlagCategoryChart activeCat={flagCat} onSelectCat={setFlagCat} lang={lang} />
              <div className="grid max-h-[340px] grid-cols-1 divide-y overflow-y-auto md:grid-cols-2 md:divide-x" style={{ borderColor: 'var(--border-subtle)' }}>
                {filteredFlags.map((f) => (
                  <div key={f.flag} className="p-3 sm:px-4" style={{ borderColor: 'var(--border-subtle)' }}>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px]">
                      <span className="font-semibold" style={{ color: 'var(--sage-bright)' }}>
                        {f.flag}{f.alias ? <span className="ml-1 font-normal" style={{ color: 'var(--gold)' }}>({f.alias})</span> : null}
                      </span>
                      <span className="text-[9px]" style={{ color: 'var(--muted)' }}>M{f.modes}</span>
                    </div>
                    <p className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-2)' }}>{f.desc[lang]}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {showExtras === 'doctor' && (
            <motion.div
              key="doctor-drawer"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="mt-5 space-y-3"
            >
              <DoctorHealthChart lang={lang} activeCat={doctorCat} onSelectCat={setDoctorCat} />
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {filteredDoctor.map((chk) => (
                  <div key={chk.id} className="crest-frame rounded-lg p-3">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
                      <span className="truncate font-semibold" style={{ color: 'var(--ink)' }}>{chk.name}</span>
                      <span style={{ color: 'var(--sage-bright)' }}>OK</span>
                    </div>
                    <div className="mt-0.5 truncate font-mono text-[9.5px]" style={{ color: 'var(--muted)' }}>{chk.category}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Compact Rebranding Lineage Strip */}
        <Reveal delay={0.12} className="mt-5">
          <div className="crest-frame flex flex-col items-center justify-between gap-4 rounded-xl px-5 py-4 sm:flex-row">
            <div className="text-center sm:text-left">
              <div className="font-mono text-[9.5px] tracking-[0.16em] uppercase" style={{ color: 'var(--gold-bright)' }}>
                {lang === 'id' ? 'Rebranding Resmi · Repo Privat' : 'Official Lineage · Private Repo'}
              </div>
              <p className="mt-1 text-[11.5px]" style={{ color: 'var(--ink-2)' }}>
                {lang === 'id'
                  ? 'Hanya untuk sistem milik sendiri atau target dengan otorisasi tertulis.'
                  : 'Authorized targets only — same codebase lineage, not a fork.'}
              </p>
            </div>
            <svg viewBox="0 0 380 86" className="block h-auto w-full max-w-[360px] shrink-0" role="img" aria-label="Antares rebranding lineage timeline">
              <defs>
                <linearGradient id="lineage-line" gradientUnits="userSpaceOnUse" x1="58" x2="322" y1="24" y2="24">
                  <stop offset="0%" stopColor="#8a7f75" />
                  <stop offset="50%" stopColor="#9bc0a7" />
                  <stop offset="100%" stopColor="#e6d19e" />
                </linearGradient>
              </defs>
              <line x1="58" y1="24" x2="322" y2="24" stroke="url(#lineage-line)" strokeWidth="2" opacity="0.4" />
              <line x1="58" y1="24" x2="322" y2="24" stroke="url(#lineage-line)" strokeWidth="2" strokeDasharray="5 5" className="flow-dash-slow" />
              {[
                { x: 58, stage: '01', name: 'Nexus 1.4.5', active: false },
                { x: 190, stage: '02', name: 'Verdamt-Snipe', active: false },
                { x: 322, stage: '03', name: `Antares v${WORKSPACE_VERSION}`, active: true },
              ].map((node) => (
                <g key={node.stage}>
                  {node.active && (
                    <>
                      <circle cx={node.x} cy="24" r="12" fill="rgba(230,209,158,0.16)" stroke="rgba(230,209,158,0.5)" strokeWidth="1" className="beacon-ring" />
                      <circle cx={node.x} cy="24" r="9.5" fill="rgba(230,209,158,0.12)" stroke="rgba(230,209,158,0.45)" strokeWidth="1" />
                    </>
                  )}
                  <circle cx={node.x} cy="24" r={node.active ? 6 : 4.5} fill={node.active ? '#e6d19e' : '#190506'} stroke={node.active ? '#fff3cf' : '#9bc0a7'} strokeWidth="1.6" />
                  <text x={node.x} y="50" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill={node.active ? '#9bc0a7' : '#8a7f75'}>{node.stage}</text>
                  <text x={node.x} y="66" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight={node.active ? '700' : '500'} fill={node.active ? '#e6d19e' : '#f4efe8'}>{node.name}</text>
                </g>
              ))}
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
