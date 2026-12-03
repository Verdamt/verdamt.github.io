import { useMemo, useState } from 'react'
import { Check, Copy, RotateCcw, Search, Terminal } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { CLI_FLAGS, CLI_PRESETS, type CliFlagDef, type CliPreset } from '../data/cliFlags'
import { SCAN_MODES } from '../data/modes'
import { DOCTOR_CHECKS } from '../data/tuiDoctor'
import { pick } from '../i18n/translations'

type WorkspaceTab = 'modes' | 'builder' | 'flags' | 'doctor'
type FlagCategoryFilter = 'ALL' | CliFlagDef['category']

const FLAG_CATEGORIES: FlagCategoryFilter[] = [
  'ALL',
  'Performance & Pipeline',
  'OPSEC & Proxy',
  'Scope & Guardrails',
  'Auth & RBAC',
  'Focus Modules',
  'TUI, Replay & Diagnostics',
]

const MODE_FLAG: Record<number, string> = {
  1: '--recon',
  2: '--app',
  3: '--assault',
  4: '--poisoning',
  5: '--full',
  6: '--recon-light',
  7: '--nuclei',
}

export function CliModesPage() {
  const { lang } = useApp()
  const [tab, setTab] = useState<WorkspaceTab>('modes')

  // Mode view state
  const [selectedModeId, setSelectedModeId] = useState(5)
  const mode = SCAN_MODES.find((m) => m.id === selectedModeId) ?? SCAN_MODES[4]

  // CLI Builder state
  const [activePresetId, setActivePresetId] = useState<string>(CLI_PRESETS[0].id)
  const [cfg, setCfg] = useState<CliPreset['config']>(CLI_PRESETS[0].config)
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  // Flag Search + Category state
  const [flagQuery, setFlagQuery] = useState('')
  const [flagCategory, setFlagCategory] = useState<FlagCategoryFilter>('ALL')

  // Doctor simulator state
  const [disabledIds, setDisabledIds] = useState<Record<string, boolean>>({})

  const updateCfg = (updater: (prev: CliPreset['config']) => CliPreset['config']) => {
    setActivePresetId('custom')
    setCfg(updater)
  }

  const { snipeCmd, verdCmd, warnings } = useMemo(() => {
    const t = cfg.target.trim() || 'app.example'
    const s = ['./snipe', String(cfg.mode), t]
    const v = ['.venv/bin/python', 'verd.py', t, MODE_FLAG[cfg.mode]]

    if (cfg.pacing === 'stealth') {
      s.push('-s')
      v.push('--stealth')
    } else if (cfg.pacing === 'turbo') {
      s.push('-t')
      v.push('--turbo')
    }
    if (cfg.impersonate) {
      s.push('-i', cfg.impersonate)
      v.push('--impersonate', cfg.impersonate)
    }
    if (cfg.useTor) {
      s.push('-p', 'socks5h://127.0.0.1:9050')
      v.push('--proxy', 'socks5h://127.0.0.1:9050')
    }
    if (cfg.strictDoh) {
      s.push('--strict-doh')
      v.push('--strict-doh')
    }
    if (cfg.passive) {
      s.push('--passive')
      v.push('--passive')
    }
    if (cfg.dryRun) {
      s.push('--dry-run')
      v.push('--dry-run')
    }
    if (cfg.authorizeInternal) {
      s.push('--authorize-internal')
      v.push('--authorize-internal')
    }
    if (cfg.bearer1) {
      s.push('--bearer', 'env:API_TOKEN')
      v.push('--bearer', 'env:API_TOKEN')
    }
    if (cfg.bearer2) {
      s.push('--bearer2', 'env:USER2_TOKEN')
      v.push('--bearer2', 'env:USER2_TOKEN')
    }
    if (cfg.focus.jwt) {
      s.push('-j')
      v.push('--jwt')
    }
    if (cfg.focus.idor) {
      s.push('-id')
      v.push('--idor')
    }
    if (cfg.focus.crlf) {
      s.push('-c')
      v.push('--crlf')
    }
    if (cfg.focus.host) {
      s.push('-hi')
      v.push('--host-inject')
    }
    if (cfg.focus.storedXss) {
      s.push('-x')
      v.push('--stored-xss')
    }
    if (cfg.withNuclei) {
      s.push('--with-nuclei')
      v.push('--with-nuclei')
    }
    if (cfg.maxRequests && cfg.maxRequests !== '30000') {
      s.push('--max-requests', cfg.maxRequests)
      v.push('--max-requests', cfg.maxRequests)
    }
    if (cfg.maxTime) {
      s.push('--max-time', cfg.maxTime)
      v.push('--max-time', cfg.maxTime)
    }
    if (cfg.noHold) {
      s.push('--no-hold')
      v.push('--no-hold')
    }

    const w: string[] = []
    if (cfg.passive && ![1, 6].includes(cfg.mode)) {
      w.push(
        lang === 'id'
          ? `Policy Guard: --passive memblokir Mode ${cfg.mode} (${MODE_FLAG[cfg.mode]}). Gunakan Mode 1 atau 6.`
          : `Policy Guard: --passive blocks Mode ${cfg.mode} (${MODE_FLAG[cfg.mode]}). Switch to Mode 1 or 6.`
      )
    }
    if (cfg.focus.storedXss && cfg.mode === 3) {
      w.push(
        lang === 'id'
          ? 'POST-Gate: --stored-xss membutuhkan izin POST (--risk writes atau Mode 4/5).'
          : 'POST-Gate: --stored-xss requires POST writes (--risk writes or Mode 4/5).'
      )
    }
    if (cfg.authorizeInternal) {
      w.push(
        lang === 'id'
          ? 'Lab Guardrail: --authorize-internal membuka canary SSRF internal (khusus lab berotorisasi).'
          : 'Lab Guardrail: --authorize-internal unlocks internal SSRF canaries (authorized labs only).'
      )
    }

    return { snipeCmd: s.join(' '), verdCmd: v.join(' '), warnings: w }
  }, [cfg, lang])

  const filteredFlags = useMemo(() => {
    const q = flagQuery.trim().toLowerCase()
    return CLI_FLAGS.filter((f) => {
      const catMatch = flagCategory === 'ALL' || f.category === flagCategory
      const qMatch =
        !q ||
        f.flag.toLowerCase().includes(q) ||
        (f.alias?.toLowerCase().includes(q) ?? false) ||
        f.category.toLowerCase().includes(q) ||
        f.desc.id.toLowerCase().includes(q) ||
        f.desc.en.toLowerCase().includes(q)
      return catMatch && qMatch
    })
  }, [flagQuery, flagCategory])

  const doctorRows = useMemo(() => {
    return DOCTOR_CHECKS.map((chk) => {
      const off = Boolean(disabledIds[chk.id])
      return {
        ...chk,
        status: off ? chk.missingStatus : 'ok',
        impact: off ? chk.missingImpact : 'none',
        detail: off ? chk.missingDetail : chk.okDetail,
      }
    })
  }, [disabledIds])

  const doctorCounts = useMemo(() => {
    let ok = 0
    let degraded = 0
    let missing = 0
    for (const r of doctorRows) {
      if (r.status === 'ok') ok += 1
      else if (r.status === 'degraded') degraded += 1
      else missing += 1
    }
    return { ok, degraded, missing }
  }, [doctorRows])

  const copyVal = (k: string, val: string) => {
    navigator.clipboard?.writeText(val).catch(() => {})
    setCopiedKey(k)
    setTimeout(() => setCopiedKey(null), 1500)
  }

  return (
    <div>
      <div className="hero-aura border-b" style={{ borderColor: 'var(--border)' }}>
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-22 lg:px-12">
          <header className="max-w-3xl">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>cli/parser.py · modes/dispatcher.py · cli/doctor.py</span>
            </span>
            <h1 className="mt-4 text-3xl font-semibold sm:text-5xl lg:text-[54px] lg:leading-[1.08]" style={{ color: 'var(--ink)' }}>
              {lang === 'id' ? 'Mode Pipeline, CLI Builder & Diagnostik.' : 'Scan Modes, CLI Builder & Diagnostics.'}
            </h1>
            <p className="mt-5 text-base leading-relaxed sm:text-lg" style={{ color: 'var(--ink-2)' }}>
              {lang === 'id'
                ? 'Pilih satu alat kerja di bawah — pelajari batas 7 mode scan, rakit perintah dengan validasi policy, cari flag CLI, atau simulasi degradasi jujur snipe --doctor.'
                : 'Focus on one workspace at a time — explore official 7-mode boundaries, build policy-validated commands, search flags, or test honest snipe --doctor degradation.'}
            </p>

            {/* Spacious 4-Tab Segmented Switcher */}
            <div className="seg-track mt-9 inline-flex flex-wrap rounded-full p-1">
              {(
                [
                  { id: 'modes', label: lang === 'id' ? '7 Mode Scan' : '7 Scan Modes' },
                  { id: 'builder', label: 'CLI Builder' },
                  { id: 'flags', label: lang === 'id' ? 'Kamus Flag' : 'Flags' },
                  { id: 'doctor', label: 'snipe --doctor' },
                ] as const
              ).map((item) => {
                const active = tab === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`rounded-full px-5 py-2 text-xs font-medium transition-all cursor-pointer sm:text-[13px] ${
                      active ? 'seg-active' : ''
                    }`}
                    style={{ color: active ? 'var(--ink)' : 'var(--muted)' }}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
          </header>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
        {/* TAB 1: 7 SCAN MODES */}
        {tab === 'modes' && (
          <section>
            <div className="flex flex-wrap gap-2.5">
              {SCAN_MODES.map((m) => {
                const active = m.id === selectedModeId
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedModeId(m.id)}
                    className="rounded-full border px-4 py-2 font-mono text-xs font-medium transition-colors cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--btn-bg)' : 'var(--surface)',
                      borderColor: active ? 'var(--btn-bg)' : 'var(--border)',
                      color: active ? 'var(--btn-fg)' : 'var(--ink-2)',
                    }}
                  >
                    {m.id} · {m.cliFlag}
                  </button>
                )
              })}
            </div>

            <div className="card-elevated mt-8 rounded-[24px] p-6 sm:p-9">
              <div className="flex flex-wrap items-baseline justify-between gap-5">
                <div>
                  <h2 className="text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
                    Mode {mode.id}: {pick(mode.name, lang)}
                  </h2>
                  <p className="mt-2.5 max-w-3xl text-sm leading-relaxed sm:text-[15px]" style={{ color: 'var(--ink-2)' }}>
                    {pick(mode.tagline, lang)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => copyVal(`mode-${mode.id}`, `${mode.shortcut} app.example`)}
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs transition-colors hover:bg-[var(--subtle)] cursor-pointer"
                  style={{ backgroundColor: 'var(--code-bg)', borderColor: 'var(--border)', color: 'var(--ink)' }}
                >
                  <span>{mode.shortcut} app.example</span>
                  {copiedKey === `mode-${mode.id}` ? (
                    <Check className="h-3.5 w-3.5" style={{ color: 'var(--sage)' }} />
                  ) : (
                    <Copy className="h-3.5 w-3.5" style={{ color: 'var(--muted)' }} />
                  )}
                </button>
              </div>

              {/* Sculpted Telemetry Pills */}
              <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { k: '--risk', v: mode.defaultRisk, c: 'var(--accent)' },
                  { k: 'Duration', v: mode.avgDuration, c: 'var(--ink)' },
                  { k: 'Peak RPS', v: mode.peakRps, c: 'var(--sage)' },
                  { k: 'Memory RSS', v: mode.memoryRss, c: 'var(--blue)' },
                ].map((stat) => (
                  <div key={stat.k} className="rounded-xl border px-4 py-3" style={{ backgroundColor: 'var(--code-bg)', borderColor: 'var(--border)' }}>
                    <div className="font-mono text-[11px]" style={{ color: 'var(--muted)' }}>{stat.k}</div>
                    <div className="mt-1 font-mono text-sm font-semibold" style={{ color: stat.c }}>{stat.v}</div>
                  </div>
                ))}
              </div>

              {/* Phase List */}
              <div className="mt-8 divide-y border-y" style={{ borderColor: 'var(--border)' }}>
                {mode.stages.map((st, idx) => (
                  <div key={st.name} className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:gap-8">
                    <div className="flex w-64 shrink-0 items-center gap-3">
                      <span
                        className="rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold"
                        style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-semibold sm:text-[15px]" style={{ color: 'var(--ink)' }}>
                        {st.name}
                      </span>
                    </div>
                    <div className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
                      {pick(st.detail, lang)}
                      {st.conditional && (
                        <span className="ml-2 font-mono text-xs" style={{ color: 'var(--accent)' }}>
                          ({st.conditional === 'waf' ? 'if WAF detected' : 'if corpus empty'})
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border p-5" style={{ backgroundColor: 'var(--code-bg)', borderColor: 'var(--border)' }}>
                  <div className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>
                    {lang === 'id' ? 'Modul Utama' : 'Key Modules'}
                  </div>
                  <p className="mt-2 font-mono text-xs leading-loose" style={{ color: 'var(--ink-2)' }}>
                    {mode.keyModules.join(' · ')}
                  </p>
                </div>
                <div className="rounded-2xl border p-5" style={{ backgroundColor: 'var(--accent-soft)', borderColor: 'var(--border)' }}>
                  <div className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                    {lang === 'id' ? 'Batas & Eksklusi Resmi' : 'Official Boundaries & Exclusions'}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
                    {pick(mode.boundaries, lang)}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* TAB 2: SPACIOUS CLI COMMAND BUILDER */}
        {tab === 'builder' && (
          <section>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs font-medium" style={{ color: 'var(--muted)' }}>
                  Presets:
                </span>
                {CLI_PRESETS.map((p) => {
                  const active = activePresetId === p.id
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setActivePresetId(p.id)
                        setCfg(p.config)
                      }}
                      className="rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors hover:bg-[var(--subtle)] cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--btn-bg)' : 'var(--surface)',
                        borderColor: active ? 'var(--btn-bg)' : 'var(--border)',
                        color: active ? 'var(--btn-fg)' : 'var(--ink-2)',
                      }}
                    >
                      {pick(p.label, lang)}
                    </button>
                  )
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  setActivePresetId(CLI_PRESETS[0].id)
                  setCfg(CLI_PRESETS[0].config)
                }}
                className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors hover:bg-[var(--subtle)] cursor-pointer"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--muted)' }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Form Card */}
              <div className="card-elevated min-w-0 space-y-7 rounded-[22px] p-6 sm:p-8 lg:col-span-7">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium" style={{ color: 'var(--muted)' }}>
                      Target
                    </label>
                    <input
                      type="text"
                      value={cfg.target}
                      onChange={(e) => updateCfg((c) => ({ ...c, target: e.target.value }))}
                      className="mt-2 w-full rounded-xl border px-4 py-3 font-mono text-xs sm:text-[13px] outline-none"
                      style={{ backgroundColor: 'var(--code-bg)', borderColor: 'var(--border)', color: 'var(--ink)' }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium" style={{ color: 'var(--muted)' }}>
                      Mode (1–7)
                    </label>
                    <select
                      value={cfg.mode}
                      onChange={(e) => updateCfg((c) => ({ ...c, mode: Number(e.target.value) as CliPreset['config']['mode'] }))}
                      className="mt-2 w-full rounded-xl border px-4 py-3 font-mono text-xs sm:text-[13px] outline-none"
                      style={{ backgroundColor: 'var(--code-bg)', borderColor: 'var(--border)', color: 'var(--ink)' }}
                    >
                      <option value={1}>1 · --recon</option>
                      <option value={2}>2 · --app</option>
                      <option value={3}>3 · --assault</option>
                      <option value={4}>4 · --poisoning</option>
                      <option value={5}>5 · --full</option>
                      <option value={6}>6 · --recon-light</option>
                      <option value={7}>7 · --nuclei</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-medium" style={{ color: 'var(--muted)' }}>
                      Pacing
                    </label>
                    <select
                      value={cfg.pacing}
                      onChange={(e) => updateCfg((c) => ({ ...c, pacing: e.target.value as CliPreset['config']['pacing'] }))}
                      className="mt-2 w-full rounded-xl border px-3.5 py-2.5 font-mono text-xs"
                      style={{ backgroundColor: 'var(--code-bg)', borderColor: 'var(--border)', color: 'var(--ink)' }}
                    >
                      <option value="balanced">Balanced</option>
                      <option value="stealth">--stealth (-s)</option>
                      <option value="turbo">--turbo (-t)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium" style={{ color: 'var(--muted)' }}>
                      TLS Impersonate
                    </label>
                    <select
                      value={cfg.impersonate}
                      onChange={(e) => updateCfg((c) => ({ ...c, impersonate: e.target.value as CliPreset['config']['impersonate'] }))}
                      className="mt-2 w-full rounded-xl border px-3.5 py-2.5 font-mono text-xs"
                      style={{ backgroundColor: 'var(--code-bg)', borderColor: 'var(--border)', color: 'var(--ink)' }}
                    >
                      <option value="">Default</option>
                      <option value="chrome">chrome</option>
                      <option value="safari">safari</option>
                      <option value="firefox">firefox</option>
                      <option value="tor">tor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium" style={{ color: 'var(--muted)' }}>
                      --max-requests
                    </label>
                    <input
                      type="number"
                      min={100}
                      step={500}
                      value={cfg.maxRequests}
                      onChange={(e) => updateCfg((c) => ({ ...c, maxRequests: e.target.value }))}
                      className="mt-2 w-full rounded-xl border px-3.5 py-2.5 font-mono text-xs"
                      style={{ backgroundColor: 'var(--code-bg)', borderColor: 'var(--border)', color: 'var(--ink)' }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-3 text-xs font-medium" style={{ color: 'var(--muted)' }}>
                    OPSEC, Policy & Focus Options
                  </div>
                  <div className="flex flex-wrap gap-2.5 font-mono text-xs">
                    {(
                      [
                        { key: 'useTor', label: 'Tor SOCKS5h' },
                        { key: 'strictDoh', label: '--strict-doh' },
                        { key: 'passive', label: '--passive' },
                        { key: 'dryRun', label: '--dry-run' },
                        { key: 'authorizeInternal', label: '--authorize-internal' },
                        { key: 'bearer1', label: '--bearer env:API_TOKEN' },
                        { key: 'bearer2', label: '--bearer2 env:USER2_TOKEN' },
                        { key: 'noHold', label: '--no-hold' },
                      ] as const
                    ).map((o) => {
                      const on = cfg[o.key]
                      return (
                        <button
                          key={o.key}
                          type="button"
                          onClick={() => updateCfg((c) => ({ ...c, [o.key]: !c[o.key] }))}
                          className="rounded-full border px-3.5 py-2 text-xs transition-colors cursor-pointer"
                          style={{
                            backgroundColor: on ? 'var(--accent-soft)' : 'var(--code-bg)',
                            borderColor: on ? 'var(--accent)' : 'var(--border)',
                            color: on ? 'var(--accent)' : 'var(--ink-2)',
                          }}
                        >
                          {o.label}
                        </button>
                      )
                    })}
                    {(
                      [
                        { k: 'jwt', label: '--jwt' },
                        { k: 'idor', label: '--idor' },
                        { k: 'crlf', label: '--crlf' },
                        { k: 'host', label: '--host-inject' },
                        { k: 'storedXss', label: '--stored-xss' },
                      ] as const
                    ).map((fm) => {
                      const on = cfg.focus[fm.k]
                      return (
                        <button
                          key={fm.k}
                          type="button"
                          onClick={() => updateCfg((c) => ({ ...c, focus: { ...c.focus, [fm.k]: !c.focus[fm.k] } }))}
                          className="rounded-full border px-3.5 py-2 text-xs transition-colors cursor-pointer"
                          style={{
                            backgroundColor: on ? 'var(--sage-soft)' : 'var(--code-bg)',
                            borderColor: on ? 'var(--sage)' : 'var(--border)',
                            color: on ? 'var(--sage)' : 'var(--ink-2)',
                          }}
                        >
                          {fm.label}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Sticky Live Output */}
              <div className="min-w-0 lg:col-span-5">
                <div className="space-y-5 lg:sticky lg:top-24">
                  <div className="card-elevated rounded-[22px] p-6" style={{ backgroundColor: 'var(--code-bg)' }}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold" style={{ color: 'var(--muted)' }}>Launcher (./snipe)</span>
                      <button
                        type="button"
                        onClick={() => copyVal('snipe', snipeCmd)}
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium transition-colors hover:bg-[var(--subtle)] cursor-pointer"
                        style={{ color: copiedKey === 'snipe' ? 'var(--sage)' : 'var(--ink)' }}
                      >
                        {copiedKey === 'snipe' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copiedKey === 'snipe' ? (lang === 'id' ? 'Tersalin' : 'Copied') : lang === 'id' ? 'Salin' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="mt-3 whitespace-pre-wrap break-words font-mono text-xs leading-relaxed sm:text-[13px]" style={{ color: 'var(--ink)' }}>
                      <code>{snipeCmd}</code>
                    </pre>

                    <div className="mt-6 flex items-center justify-between border-t pt-5 text-xs" style={{ borderColor: 'var(--border)' }}>
                      <span className="font-semibold" style={{ color: 'var(--muted)' }}>Direct CLI (verd.py)</span>
                      <button
                        type="button"
                        onClick={() => copyVal('verd', verdCmd)}
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium transition-colors hover:bg-[var(--subtle)] cursor-pointer"
                        style={{ color: copiedKey === 'verd' ? 'var(--sage)' : 'var(--ink)' }}
                      >
                        {copiedKey === 'verd' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copiedKey === 'verd' ? (lang === 'id' ? 'Tersalin' : 'Copied') : lang === 'id' ? 'Salin' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="mt-3 whitespace-pre-wrap break-words font-mono text-xs leading-relaxed" style={{ color: 'var(--ink-2)' }}>
                      <code>{verdCmd}</code>
                    </pre>
                  </div>

                  {warnings.length > 0 ? (
                    <div className="space-y-2.5">
                      {warnings.map((w) => (
                        <div
                          key={w}
                          className="rounded-2xl border px-5 py-4 text-xs leading-relaxed sm:text-[13px]"
                          style={{ backgroundColor: 'var(--warn-soft)', borderColor: 'var(--border)', color: 'var(--warn)' }}
                        >
                          {w}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div
                      className="rounded-2xl border px-5 py-3.5 text-xs font-medium sm:text-[13px]"
                      style={{ backgroundColor: 'var(--sage-soft)', borderColor: 'var(--border)', color: 'var(--sage)' }}
                    >
                      ✓ {lang === 'id' ? 'Konfigurasi lolos validasi ScanPolicy.' : 'Configuration passes ScanPolicy validation.'}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* TAB 3: CLEAN FLAG REFERENCE WITH CATEGORY FILTER */}
        {tab === 'flags' && (
          <section>
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="relative w-full max-w-md">
                <Search className="pointer-events-none absolute top-3 left-4 h-4 w-4" style={{ color: 'var(--muted)' }} />
                <input
                  type="text"
                  value={flagQuery}
                  onChange={(e) => setFlagQuery(e.target.value)}
                  placeholder={lang === 'id' ? 'Cari flag (--proxy, --replay, --doctor)...' : 'Search flags (--proxy, --replay, --doctor)...'}
                  className="w-full rounded-full border py-2.5 pr-4 pl-11 text-xs sm:text-sm outline-none"
                  style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
                />
              </div>

              <div className="font-mono text-xs" style={{ color: 'var(--muted)' }}>
                {filteredFlags.length} / {CLI_FLAGS.length} flags
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {FLAG_CATEGORIES.map((cat) => {
                const active = flagCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFlagCategory(cat)}
                    className="rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--btn-bg)' : 'var(--surface)',
                      borderColor: active ? 'var(--btn-bg)' : 'var(--border)',
                      color: active ? 'var(--btn-fg)' : 'var(--ink-2)',
                    }}
                  >
                    {cat === 'ALL' ? (lang === 'id' ? 'Semua' : 'All') : cat}
                  </button>
                )
              })}
            </div>

            <div className="card-elevated mt-7 overflow-x-auto rounded-[22px] p-3 sm:p-5">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
                    <th className="py-3.5 pr-6 pl-3 font-medium">Flag</th>
                    <th className="py-3.5 pr-6 font-medium">Default</th>
                    <th className="py-3.5 pr-6 font-medium">Modes</th>
                    <th className="py-3.5 pr-3 font-medium">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
                  {filteredFlags.map((f) => (
                    <tr key={f.flag} className="transition-colors hover:bg-[var(--subtle)]/50">
                      <td className="py-4 pr-6 pl-3 whitespace-nowrap font-mono text-xs font-medium" style={{ color: 'var(--ink)' }}>
                        <button
                          type="button"
                          onClick={() => copyVal(f.flag, f.flag.split(' ')[0])}
                          title={lang === 'id' ? 'Klik untuk salin flag' : 'Click to copy flag'}
                          className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                        >
                          <span>{f.flag}</span>
                          {copiedKey === f.flag && <Check className="h-3 w-3" style={{ color: 'var(--sage)' }} />}
                        </button>
                        {f.alias && <span className="ml-1.5" style={{ color: 'var(--muted)' }}>({f.alias})</span>}
                      </td>
                      <td className="py-4 pr-6 whitespace-nowrap font-mono text-xs" style={{ color: 'var(--muted)' }}>{f.defaultVal}</td>
                      <td className="py-4 pr-6 whitespace-nowrap font-mono text-xs" style={{ color: 'var(--accent)' }}>{f.modes}</td>
                      <td className="py-4 pr-3 leading-relaxed" style={{ color: 'var(--ink-2)' }}>{pick(f.desc, lang)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TAB 4: INTERACTIVE snipe --doctor SIMULATOR */}
        {tab === 'doctor' && (
          <section>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-2">
                <p className="text-sm sm:text-[15px]" style={{ color: 'var(--ink-2)' }}>
                  {lang === 'id'
                    ? 'Klik baris komponen mana saja untuk mensimulasikan kondisi tidak terpasang dan lihat dampak nyatanya.'
                    : 'Click any component row to simulate a missing binary and inspect its exact degradation impact.'}
                </p>
                <div className="flex flex-wrap gap-2.5 font-mono text-xs">
                  <span className="rounded-full px-3 py-1 font-semibold" style={{ backgroundColor: 'var(--sage-soft)', color: 'var(--sage)' }}>
                    OK: {doctorCounts.ok}
                  </span>
                  <span className="rounded-full px-3 py-1 font-semibold" style={{ backgroundColor: 'var(--warn-soft)', color: 'var(--warn)' }}>
                    Degraded: {doctorCounts.degraded}
                  </span>
                  <span className="rounded-full px-3 py-1 font-semibold" style={{ backgroundColor: 'var(--danger-soft)', color: 'var(--danger)' }}>
                    Missing: {doctorCounts.missing}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDisabledIds({})}
                className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-colors hover:bg-[var(--subtle)] cursor-pointer"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <div className="card-elevated mt-7 overflow-x-auto rounded-[22px] p-3 sm:p-5">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
                    <th className="py-3.5 pr-6 pl-3 font-medium">Component</th>
                    <th className="py-3.5 pr-6 font-medium">Status</th>
                    <th className="py-3.5 pr-6 font-medium">Impact</th>
                    <th className="py-3.5 pr-3 font-medium">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
                  {doctorRows.map((row) => (
                    <tr
                      key={row.id}
                      onClick={() => row.toggleable && setDisabledIds((p) => ({ ...p, [row.id]: !p[row.id] }))}
                      className={row.toggleable ? 'transition-colors hover:bg-[var(--subtle)]/65 cursor-pointer' : ''}
                    >
                      <td className="py-4 pr-6 pl-3 whitespace-nowrap font-medium" style={{ color: 'var(--ink)' }}>
                        {row.name}
                      </td>
                      <td
                        className="py-4 pr-6 whitespace-nowrap font-mono text-xs font-semibold uppercase"
                        style={{
                          color:
                            row.status === 'ok'
                              ? 'var(--sage)'
                              : row.status === 'degraded'
                                ? 'var(--warn)'
                                : row.status === 'missing'
                                  ? 'var(--danger)'
                                  : 'var(--muted)',
                        }}
                      >
                        {row.status}
                      </td>
                      <td className="py-4 pr-6 whitespace-nowrap font-mono text-xs" style={{ color: 'var(--muted)' }}>
                        {row.impact === 'none' ? 'Full' : row.impact}
                      </td>
                      <td className="py-4 pr-3 leading-relaxed" style={{ color: 'var(--ink-2)' }}>{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
