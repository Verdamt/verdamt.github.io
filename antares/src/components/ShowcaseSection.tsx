import { useMemo, useState } from 'react'
import { Check, Copy, Eye, Terminal, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useApp } from '../context/AppContext'
import { DOCTOR_CHECKS, SAMPLE_EVIDENCE_JSON, SIMULATED_FINDINGS } from '../data/tuiDoctor'
import { WORKSPACE_VERSION } from '../i18n/translations'
import {
  CornerTicks,
  PedimentRule,
  Reveal,
  SectionEyebrow,
  SpotlightCard,
} from './MotionPrimitives'
import { EvidenceGateFlowGraph } from './ObservatoryGraphs'

const QUICK_MODES = [
  { id: 1, label: 'Recon', flag: '--recon' },
  { id: 2, label: 'App', flag: '--app' },
  { id: 3, label: 'Assault', flag: '--assault' },
  { id: 5, label: 'Full', flag: '--full' },
] as const

export function ShowcaseSection() {
  const { lang } = useApp()
  const [showDoctorCapture, setShowDoctorCapture] = useState(false)

  // Streamlined Tactical CLI Builder — core value only
  const [target, setTarget] = useState('app.example')
  const [mode, setMode] = useState<number>(5)
  const [pacing, setPacing] = useState<'balanced' | 'stealth' | 'turbo'>('stealth')
  const [useTor, setUseTor] = useState(true)
  const [strictDoh, setStrictDoh] = useState(true)
  const [passive, setPassive] = useState(false)
  const [dualIdor, setDualIdor] = useState(false)
  const [copied, setCopied] = useState(false)

  const builtCmd = useMemo(() => {
    const parts = ['antares', String(mode), target.trim() || 'example.com']
    if (pacing === 'stealth') parts.push('-s')
    if (pacing === 'turbo') parts.push('-t')
    if (useTor) parts.push('--proxy socks5h://127.0.0.1:9050')
    if (strictDoh) parts.push('--strict-doh')
    if (passive) parts.push('--passive')
    if (dualIdor) parts.push('-id --bearer env:R1 --bearer2 env:R2')
    return parts.join(' ')
  }, [mode, target, pacing, useTor, strictDoh, passive, dualIdor])

  const copyCmd = async () => {
    try {
      await navigator.clipboard.writeText(builtCmd)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      // ignore clipboard errors
    }
  }

  const doctorMarquee = [...DOCTOR_CHECKS, ...DOCTOR_CHECKS]
  const openCount = SIMULATED_FINDINGS.filter((f) => f.replayVerdict === 'STILL_VULNERABLE').length
  const fixedCount = SIMULATED_FINDINGS.filter((f) => f.replayVerdict === 'REMEDIATED').length

  return (
    <section id="showcase" className="section-band pt-24 pb-18 sm:pt-30 sm:pb-24">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-10 lg:px-14">
        <Reveal className="text-center">
          <SectionEyebrow
            roman="I"
            label={lang === 'id' ? 'SHOWCASE & CLI' : 'SHOWCASE & CLI'}
          />
          <h2 className="font-serif mt-5 text-[clamp(2.2rem,4.6vw,3.65rem)] leading-[1.04] font-normal">
            {lang === 'id' ? (
              <>
                Operasikan seluruh pipeline,{' '}
                <em className="italic" style={{ color: 'var(--gold-bright)' }}>
                  secara langsung.
                </em>
              </>
            ) : (
              <>
                Inspect every artifact,{' '}
                <em className="italic" style={{ color: 'var(--gold-bright)' }}>
                  live.
                </em>
              </>
            )}
          </h2>
          <p className="mx-auto mt-4 max-w-[600px] text-[14.5px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>
            {lang === 'id'
              ? 'Cockpit 30 FPS dan laporan HTML/PDF/SARIF berdampingan dengan bukti verdamt.evidence/v1 fail-closed.'
              : '30 FPS TUI cockpit and HTML/PDF/SARIF reports alongside the fail-closed verdamt.evidence/v1 proof contract.'}
          </p>
          <PedimentRule />
        </Reveal>

        {/* 2-Card Showcase: Left (Cockpit + Report stacked) · Right (Evidence JSON + Flow) */}
        <Reveal delay={0.08} className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 1 (Left): Cockpit (Top) + Report (Bottom) */}
          <SpotlightCard className="crest-frame flex min-w-0 flex-col justify-between overflow-hidden rounded-xl p-4 sm:p-5 lg:col-span-7">
            <CornerTicks />
            <div className="space-y-4">
              {/* Top sub-container: Cockpit */}
              <div
                className="overflow-hidden rounded-lg border p-3"
                style={{ backgroundColor: 'rgba(14, 3, 5, 0.86)', borderColor: 'var(--border)' }}
              >
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em] uppercase">
                  <span className="flex items-center gap-2" style={{ color: 'var(--gold-bright)' }}>
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ backgroundColor: 'var(--sage-bright)' }} />
                    <span>01 · TUI COCKPIT</span>
                  </span>
                  <span style={{ color: 'var(--sage-bright)' }}>30 FPS · 4 Tabs · 26 Cmds</span>
                </div>
                <div className="overflow-hidden rounded-md border" style={{ borderColor: 'rgba(200, 174, 116, 0.2)' }}>
                  <img
                    src="./assets/antares_cockpit_v044_r2.webp"
                    alt="Antares v0.4.4 Hybrid Textual TUI Cockpit"
                    width={1440}
                    height={864}
                    loading="lazy"
                    decoding="async"
                    className="block w-full object-cover"
                  />
                </div>
              </div>

              {/* Bottom sub-container: Report */}
              <div
                className="overflow-hidden rounded-lg border p-3"
                style={{ backgroundColor: 'rgba(14, 3, 5, 0.86)', borderColor: 'var(--border)' }}
              >
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em] uppercase">
                  <span style={{ color: 'var(--gold-bright)' }}>02 · REPORT ENGINE</span>
                  <span style={{ color: 'var(--sage-bright)' }}>PEP 750 HTML · PDF · SARIF v2.1.0</span>
                </div>
                <div className="overflow-hidden rounded-md border" style={{ borderColor: 'rgba(200, 174, 116, 0.2)' }}>
                  <img
                    src="./assets/antares_report_v044_r2.webp"
                    alt="Antares v0.4.4 Interactive HTML Security Report"
                    width={1440}
                    height={960}
                    loading="lazy"
                    decoding="async"
                    className="block w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2 (Right): Evidence JSON + Fail-Closed Flow */}
          <SpotlightCard className="crest-frame flex min-w-0 flex-col overflow-hidden rounded-xl p-4 sm:p-5 lg:col-span-5">
            <CornerTicks />
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b pb-3 font-mono text-[10px] tracking-[0.12em] uppercase" style={{ borderColor: 'var(--border)' }}>
              <span style={{ color: 'var(--gold-bright)' }}>03 · EVIDENCE JSON</span>
              <span style={{ color: 'var(--sage-bright)' }}>verdamt.evidence/v1</span>
            </div>

            <EvidenceGateFlowGraph lang={lang} />

            <pre
              className="mt-3 flex-1 overflow-x-auto rounded-lg border p-3.5 font-mono text-[10.5px] leading-[1.62] sm:text-[11px]"
              style={{
                backgroundColor: 'var(--code-bg)',
                borderColor: 'var(--border-strong)',
                color: 'var(--sage-bright)',
              }}
            >
              <code>{SAMPLE_EVIDENCE_JSON}</code>
            </pre>

            <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[10px]">
              <div className="rounded-md border px-2.5 py-2 text-center" style={{ backgroundColor: 'rgba(15, 3, 4, 0.76)', borderColor: 'var(--border)' }}>
                <div className="text-[9px]" style={{ color: 'var(--muted)' }}>REDACT</div>
                <div className="mt-0.5 font-semibold" style={{ color: 'var(--gold-bright)' }}>16.51× Rust</div>
              </div>
              <div className="rounded-md border px-2.5 py-2 text-center" style={{ backgroundColor: 'rgba(15, 3, 4, 0.76)', borderColor: 'var(--border)' }}>
                <div className="text-[9px]" style={{ color: 'var(--muted)' }}>REPLAY</div>
                <div className="mt-0.5 font-semibold" style={{ color: '#e79aa0' }}>{openCount} OPEN</div>
              </div>
              <div className="rounded-md border px-2.5 py-2 text-center" style={{ backgroundColor: 'rgba(15, 3, 4, 0.76)', borderColor: 'var(--border)' }}>
                <div className="text-[9px]" style={{ color: 'var(--muted)' }}>VERIFIED</div>
                <div className="mt-0.5 font-semibold" style={{ color: 'var(--sage-bright)' }}>{fixedCount} FIXED</div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Doctor 21/21 Sponsor-Style Running Strip (+ toggleable live capture) */}
        <Reveal delay={0.1} className="mt-5">
          <div
            className="crest-frame overflow-hidden rounded-xl"
            style={{ backgroundColor: 'rgba(18, 4, 6, 0.88)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2 font-mono text-[10px] tracking-[0.14em] uppercase" style={{ borderColor: 'var(--border)' }}>
              <span className="flex items-center gap-2" style={{ color: 'var(--sage-bright)' }}>
                <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ backgroundColor: 'var(--sage-bright)' }} />
                <span>antares --doctor · {DOCTOR_CHECKS.length}/{DOCTOR_CHECKS.length} READY · ZERO-NETWORK</span>
              </span>
              <button
                type="button"
                onClick={() => setShowDoctorCapture((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded border px-2.5 py-0.5 font-mono text-[9.5px] transition-colors hover:border-[var(--gold-bright)] cursor-pointer"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--gold-bright)' }}
              >
                {showDoctorCapture ? <X className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                <span>{showDoctorCapture ? (lang === 'id' ? 'Tutup' : 'Close') : (lang === 'id' ? 'Lihat Capture' : 'View Capture')}</span>
              </button>
            </div>

            <div className="marquee-mask overflow-hidden py-3.5">
              <div className="marquee-track marquee-track-slow items-center gap-8 pr-8">
                {doctorMarquee.map((chk, idx) => (
                  <div key={`${chk.id}-${idx}`} className="flex shrink-0 items-center gap-2.5 font-mono text-[11px]">
                    <span className="h-1.5 w-1.5 rotate-45" style={{ backgroundColor: idx % 2 === 0 ? 'var(--sage-bright)' : 'var(--gold)' }} />
                    <span className="font-semibold" style={{ color: 'var(--ink)' }}>{chk.name}</span>
                    <span className="text-[9.5px]" style={{ color: 'var(--sage-bright)' }}>OK</span>
                  </div>
                ))}
              </div>
            </div>

            <AnimatePresence>
              {showDoctorCapture && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24 }}
                  className="border-t p-4"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'rgba(12, 3, 4, 0.92)' }}
                >
                  <img
                    src="./assets/antares_doctor_v044_r2.webp"
                    alt={`Antares v${WORKSPACE_VERSION} Pre-Flight Doctor`}
                    width={1440}
                    height={1245}
                    loading="lazy"
                    decoding="async"
                    className="mx-auto block w-full max-w-[820px] rounded-lg border object-cover"
                    style={{ borderColor: 'rgba(200, 174, 116, 0.22)' }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Compact, Essential CLI Builder (1 clean card) */}
        <Reveal delay={0.12} className="mt-5">
          <div className="crest-frame overflow-hidden rounded-xl p-4 sm:p-5">
            <CornerTicks />
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-2 font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase" style={{ color: 'var(--gold-bright)' }}>
                <Terminal className="h-3.5 w-3.5" />
                <span>{lang === 'id' ? 'Quick CLI Builder' : 'Quick CLI Builder'}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  placeholder="app.example"
                  aria-label="Target domain"
                  className="w-[155px] rounded-md border px-2.5 py-1 font-mono text-[11px] outline-none"
                  style={{
                    backgroundColor: 'var(--code-bg)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--ink)',
                  }}
                />

                {QUICK_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id)}
                    className="rounded border px-2 py-1 font-mono text-[10px] transition-colors cursor-pointer"
                    style={{
                      backgroundColor: mode === m.id ? 'var(--gold-soft)' : 'transparent',
                      borderColor: mode === m.id ? 'var(--gold-ring)' : 'var(--border)',
                      color: mode === m.id ? 'var(--gold-bright)' : 'var(--muted)',
                    }}
                  >
                    {m.id} {m.label}
                  </button>
                ))}

                <span aria-hidden="true" className="hidden h-4 w-px sm:inline-block" style={{ backgroundColor: 'var(--border)' }} />

                {(['balanced', 'stealth', 'turbo'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPacing(p)}
                    className="rounded border px-2 py-1 font-mono text-[10px] uppercase transition-colors cursor-pointer"
                    style={{
                      backgroundColor: pacing === p ? 'var(--sage-soft)' : 'transparent',
                      borderColor: pacing === p ? 'var(--sage-ring)' : 'var(--border)',
                      color: pacing === p ? 'var(--sage-bright)' : 'var(--muted)',
                    }}
                  >
                    {p}
                  </button>
                ))}

                <span aria-hidden="true" className="hidden h-4 w-px sm:inline-block" style={{ backgroundColor: 'var(--border)' }} />

                {[
                  { label: 'Tor', active: useTor, toggle: () => setUseTor((v) => !v) },
                  { label: 'DoH', active: strictDoh, toggle: () => setStrictDoh((v) => !v) },
                  { label: 'Passive', active: passive, toggle: () => setPassive((v) => !v) },
                  { label: 'Role-2 IDOR', active: dualIdor, toggle: () => setDualIdor((v) => !v) },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={opt.toggle}
                    className="rounded border px-2 py-1 font-mono text-[10px] transition-colors cursor-pointer"
                    style={{
                      backgroundColor: opt.active ? 'var(--sage-soft)' : 'transparent',
                      borderColor: opt.active ? 'var(--sage-ring)' : 'var(--border)',
                      color: opt.active ? 'var(--sage-bright)' : 'var(--muted)',
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              className="mt-3.5 flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5"
              style={{ backgroundColor: 'var(--code-bg)', borderColor: 'var(--gold-ring)' }}
            >
              <code
                className="min-w-0 overflow-x-auto whitespace-nowrap font-mono text-[12px] no-scrollbar"
                style={{ color: 'var(--sage-bright)' }}
              >
                $ {builtCmd}
              </code>
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={copyCmd}
                className="inline-flex shrink-0 items-center gap-1.5 rounded border px-2.5 py-1 font-mono text-[10px] transition-colors cursor-pointer"
                style={{
                  borderColor: copied ? 'var(--sage-ring)' : 'var(--border-strong)',
                  backgroundColor: copied ? 'var(--sage-soft)' : 'transparent',
                  color: copied ? 'var(--sage-bright)' : 'var(--gold-bright)',
                }}
              >
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                <span>{copied ? (lang === 'id' ? 'Tersalin' : 'Copied') : 'Copy'}</span>
              </motion.button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
