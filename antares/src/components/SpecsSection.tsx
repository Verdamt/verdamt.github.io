import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useApp } from '../context/AppContext'
import { MICRO_BENCHMARKS } from '../data/benchmarks'
import { SCAN_MODES } from '../data/modes'
import { EIGHT_PILLARS, ENGINE_SPECS } from '../data/triEngine'
import {
  CornerTicks,
  PedimentRule,
  Reveal,
  SectionDivider,
  SectionEyebrow,
  SpotlightCard,
} from './MotionPrimitives'
import {
  BenchmarkSpeedupChart,
  MemoryDumbbellChart,
  ModePerfDualChart,
  PipelineDagGraph,
  RateLimitRecoveryChart,
  TriEngineArchGraph,
} from './ObservatoryGraphs'

type SpecTab = 'benchmarks' | 'modes' | 'engines' | 'pillars'

const SHORT_NOTES = [
  {
    tag: 'BENCHMARKS §14.2',
    metric: '0.217ms vs 0.603ms',
    title: { id: 'SNIP_RS_AHO Default OFF', en: 'SNIP_RS_AHO Default OFF' },
    brief: {
      id: 'Regex SIMD Teddy bawaan sudah lebih cepat daripada prefilter Aho-Corasick tambahan.',
      en: 'Built-in SIMD Teddy regex prefilters beat an extra Aho-Corasick pass on 200 KB HTML.',
    },
  },
  {
    tag: 'BENCHMARKS §12.1',
    metric: '±0.3–0.4 µs / str',
    title: { id: 'Lantai Boundary PyO3', en: 'PyO3 Boundary Floor' },
    brief: {
      id: 'Kirim buffer besar sekali ke Rust (10×–59.9×), bukan string kecil per-item.',
      en: 'Pass large buffers once into Rust (10×–59.9×) instead of per-item micro strings.',
    },
  },
  {
    tag: 'BENCHMARKS §13',
    metric: '591 = 591 req · 0 FP',
    title: { id: 'Budget Netral Mode 3', en: 'Mode 3 Budget Neutral' },
    brief: {
      id: 'Request tetap sama persis, 6 FP SSRF hilang & 6 IDOR dua-objek terbukti nyata.',
      en: 'Identical request budget, 6 SSRF FPs eliminated & 6 real two-object IDORs proven.',
    },
  },
]

const ENGINE_BULLETS: Record<string, { id: string[]; en: string[] }> = {
  python: {
    id: ['6 PEP modern native (810/814/784/750/734/799)', 'Orkestrator ScopeGuard, ScanPolicy & TUI', 'Fallback Python murni berparitas 100%'],
    en: ['6 native PEPs (810/814/784/750/734/799)', 'ScopeGuard, ScanPolicy & TUI brain', '100% parity pure-Python fallbacks'],
  },
  rust: {
    id: ['12 fitur Cargo ABI3 · 41 ekspor bebas-GIL', 'DOM Taint 73.60× · SIMD Secret 59.9×', 'SimHash 37.84× · Redact 16.51×'],
    en: ['12 ABI3 features · 41 GIL-free exports', 'DOM Taint 73.60× · SIMD Secret 59.9×', 'SimHash 37.84× · Redact 16.51×'],
  },
  go: {
    id: ['0 dependency eksternal (3-line go.mod)', 'Pooled keep-alive 60→2 TCP (−96.7%)', 'Dialer RFC SOCKS4/4a/5/5h & 429 breaker'],
    en: ['0 third-party deps (3-line go.mod)', 'Pooled keep-alive 60→2 TCP (−96.7%)', 'RFC SOCKS4/4a/5/5h & 429 breaker'],
  },
}

export function SpecsSection() {
  const { lang } = useApp()
  const [tab, setTab] = useState<SpecTab>('benchmarks')
  const [modeIdx, setModeIdx] = useState<number>(4)
  const [showRawTable, setShowRawTable] = useState(false)
  const [pillarIdx, setPillarIdx] = useState(0)

  const selectedMode = SCAN_MODES[modeIdx]
  const activePillar = EIGHT_PILLARS[pillarIdx]

  return (
    <section id="specs" className="section-band pt-2 pb-18 sm:pb-24">
      <SectionDivider />

      <div className="mx-auto max-w-[1380px] px-4 sm:px-10 lg:px-14">
        <Reveal className="text-center">
          <SectionEyebrow
            roman="III"
            label={lang === 'id' ? 'BENCHMARK & MODE' : 'BENCHMARKS & MODES'}
          />
          <h2 className="font-serif mt-5 text-[clamp(2.2rem,4.6vw,3.65rem)] leading-[1.04] font-normal">
            {lang === 'id' ? (
              <>
                Cepat karena{' '}
                <em className="italic" style={{ color: 'var(--gold-bright)' }}>
                  terukur & native.
                </em>
              </>
            ) : (
              <>
                Built for{' '}
                <em className="italic" style={{ color: 'var(--gold-bright)' }}>
                  measured speed.
                </em>
              </>
            )}
          </h2>
          <PedimentRule />
        </Reveal>

        {/* Centered 4-Tab Switcher with layoutId */}
        <Reveal delay={0.06} className="mt-10 flex justify-center">
          <div
            className="grid w-full grid-cols-2 gap-1 rounded-lg border p-1 sm:inline-flex sm:w-auto sm:gap-0"
            style={{ backgroundColor: 'rgba(22, 5, 7, 0.92)', borderColor: 'var(--border)' }}
            role="tablist"
          >
            {(
              [
                { id: 'benchmarks' as const, label: `Benchmarks (${MICRO_BENCHMARKS.length})` },
                { id: 'modes' as const, label: '7 Scan Modes' },
                { id: 'engines' as const, label: 'Tri-Engine' },
                { id: 'pillars' as const, label: '8-Pillar Repo' },
              ] as const
            ).map((t) => {
              const active = tab === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.id)}
                  className="relative shrink-0 whitespace-nowrap rounded-md px-3.5 py-2 font-mono text-[10.5px] font-medium tracking-[0.08em] transition-colors cursor-pointer sm:px-4"
                  style={{ color: active ? 'var(--gold-bright)' : 'var(--muted)' }}
                >
                  {active && (
                    <motion.span
                      layoutId="sec3-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-md"
                      style={{ backgroundColor: 'rgba(200, 174, 116, 0.16)' }}
                    />
                  )}
                  <span className="relative z-10">{t.label}</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-8">
          <AnimatePresence mode="wait">
            {/* TAB 1: GRAPHS + COLLAPSIBLE TABLE + CRISP 3 NOTES */}
            {tab === 'benchmarks' && (
              <motion.div
                key="benchmarks"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
                className="space-y-5"
              >
                <BenchmarkSpeedupChart lang={lang} />

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  <RateLimitRecoveryChart lang={lang} />
                  <ModePerfDualChart lang={lang} />
                </div>

                <MemoryDumbbellChart lang={lang} />

                {/* Compact Raw Table Accordion */}
                <div className="crest-frame overflow-hidden rounded-xl">
                  <button
                    type="button"
                    onClick={() => setShowRawTable((v) => !v)}
                    className="flex w-full items-center justify-between gap-2 px-5 py-3 text-left font-mono text-[10.5px] tracking-[0.14em] uppercase transition-colors hover:bg-[rgba(200,174,116,0.05)] cursor-pointer"
                    style={{ backgroundColor: 'rgba(18, 4, 6, 0.94)', color: 'var(--gold-bright)' }}
                  >
                    <span>
                      {showRawTable
                        ? lang === 'id' ? `Tutup Tabel (${MICRO_BENCHMARKS.length})` : `Hide Raw Table (${MICRO_BENCHMARKS.length})`
                        : lang === 'id' ? `Lihat Tabel Mentah (${MICRO_BENCHMARKS.length})` : `Raw Benchmark Table (${MICRO_BENCHMARKS.length})`}
                    </span>
                    {showRawTable ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>

                  {showRawTable && (
                    <div className="overflow-x-auto border-t" style={{ borderColor: 'var(--border)' }}>
                      <table className="w-full min-w-[540px] text-left font-mono text-[11px]">
                        <thead>
                          <tr className="border-b text-[9.5px] uppercase" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
                            <th className="px-4 py-2.5">Workload</th>
                            <th className="px-3 py-2.5">Engine</th>
                            <th className="px-3 py-2.5 text-right">Python</th>
                            <th className="px-3 py-2.5 text-right">Native</th>
                            <th className="px-4 py-2.5 text-right">Speedup</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                          {MICRO_BENCHMARKS.map((b) => (
                            <tr key={b.id} style={{ borderColor: 'var(--border-subtle)' }}>
                              <td className="px-4 py-2" style={{ color: 'var(--ink)' }}>{b.name[lang]}</td>
                              <td className="px-3 py-2" style={{ color: b.engine === 'Rust' ? 'var(--gold-bright)' : 'var(--sage-bright)' }}>{b.engine}</td>
                              <td className="px-3 py-2 text-right tabular" style={{ color: 'var(--muted)' }}>{b.pythonMs.toFixed(1)}ms</td>
                              <td className="px-3 py-2 text-right tabular" style={{ color: 'var(--ink)' }}>{b.nativeMs.toFixed(2)}ms</td>
                              <td className="px-4 py-2 text-right font-semibold tabular" style={{ color: 'var(--sage-bright)' }}>{b.speedupLabel}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Crisp 3-Card Honest Trade-Off Summary */}
                <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
                  {SHORT_NOTES.map((n) => (
                    <SpotlightCard key={n.tag} className="studio-plate rounded-xl p-4">
                      <div className="flex items-center justify-between gap-2 font-mono text-[9.5px]">
                        <span style={{ color: 'var(--gold)' }}>{n.tag}</span>
                        <span style={{ color: 'var(--sage-bright)' }}>{n.metric}</span>
                      </div>
                      <h3 className="mt-2 text-[14px] font-semibold" style={{ color: 'var(--ink)' }}>
                        {n.title[lang]}
                      </h3>
                      <p className="mt-1 text-[12px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>
                        {n.brief[lang]}
                      </p>
                    </SpotlightCard>
                  ))}
                </div>
              </motion.div>
            )}

            {/* TAB 2: 7 SCAN MODES — Crisp Header + Interactive DAG */}
            {tab === 'modes' && (
              <motion.div
                key="modes"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
                className="crest-frame overflow-hidden rounded-xl p-4 sm:p-6"
              >
                <CornerTicks />
                <div className="flex flex-wrap gap-1.5 border-b pb-4" style={{ borderColor: 'var(--border)' }}>
                  {SCAN_MODES.map((m, i) => {
                    const active = i === modeIdx
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setModeIdx(i)}
                        className="relative rounded-md border px-3 py-1.5 font-mono text-[10.5px] transition-colors cursor-pointer"
                        style={{
                          backgroundColor: active ? 'transparent' : 'rgba(15, 3, 4, 0.72)',
                          borderColor: active ? 'var(--gold-ring)' : 'var(--border)',
                          color: active ? 'var(--gold-bright)' : 'var(--ink-2)',
                        }}
                      >
                        {active && (
                          <motion.span
                            layoutId="sec3-mode-tab"
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                            className="absolute inset-0 rounded-md"
                            style={{ backgroundColor: 'rgba(200, 174, 116, 0.16)' }}
                          />
                        )}
                        <span className="relative z-10">0{m.id} {m.pipelineKey.toUpperCase()}</span>
                      </button>
                    )
                  })}
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                    <div className="min-w-0 max-w-[660px]">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
                        <span className="rounded border px-2 py-0.5" style={{ backgroundColor: 'var(--sage-soft)', borderColor: 'var(--sage-ring)', color: 'var(--sage-bright)' }}>
                          {selectedMode.cliFlag}
                        </span>
                        <span className="rounded border px-2 py-0.5 uppercase" style={{ backgroundColor: 'var(--gold-soft)', borderColor: 'var(--gold-ring)', color: 'var(--gold-bright)' }}>
                          risk: {selectedMode.defaultRisk}
                        </span>
                      </div>
                      <h3 className="font-serif mt-2.5 text-[28px] leading-tight sm:text-[32px]">
                        {selectedMode.name[lang]}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>
                        {selectedMode.tagline[lang]}
                      </p>
                    </div>

                    <div className="grid shrink-0 grid-cols-3 gap-2 font-mono text-[10px]">
                      <div className="rounded-md border px-3 py-2" style={{ backgroundColor: 'rgba(15, 3, 4, 0.72)', borderColor: 'var(--border)' }}>
                        <div className="text-[8.5px]" style={{ color: 'var(--muted)' }}>TIME</div>
                        <div className="mt-0.5" style={{ color: 'var(--ink)' }}>{selectedMode.avgDuration}</div>
                      </div>
                      <div className="rounded-md border px-3 py-2" style={{ backgroundColor: 'rgba(15, 3, 4, 0.72)', borderColor: 'var(--border)' }}>
                        <div className="text-[8.5px]" style={{ color: 'var(--muted)' }}>PEAK RPS</div>
                        <div className="mt-0.5" style={{ color: 'var(--sage-bright)' }}>{selectedMode.peakRps}</div>
                      </div>
                      <div className="rounded-md border px-3 py-2" style={{ backgroundColor: 'rgba(15, 3, 4, 0.72)', borderColor: 'var(--border)' }}>
                        <div className="text-[8.5px]" style={{ color: 'var(--muted)' }}>RAM</div>
                        <div className="mt-0.5" style={{ color: 'var(--gold-bright)' }}>{selectedMode.memoryRss}</div>
                      </div>
                    </div>
                  </div>

                  <PipelineDagGraph key={selectedMode.id} mode={selectedMode} lang={lang} />

                  <div className="flex flex-wrap gap-1.5">
                    {selectedMode.keyModules.map((km) => (
                      <span
                        key={km}
                        className="rounded border px-2 py-0.5 font-mono text-[9.5px]"
                        style={{ backgroundColor: 'rgba(15, 3, 4, 0.72)', borderColor: 'var(--border)', color: 'var(--sage-bright)' }}
                      >
                        {km}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 3: TRI-ENGINE TOPOLOGY + COMPACT ENGINE CARDS */}
            {tab === 'engines' && (
              <motion.div
                key="engines"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
              >
                <TriEngineArchGraph lang={lang} />
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                  {ENGINE_SPECS.map((eng) => {
                    const bullets = ENGINE_BULLETS[eng.id]?.[lang] ?? []
                    return (
                      <SpotlightCard key={eng.id} className="crest-frame flex min-w-0 flex-col justify-between rounded-xl p-5">
                        <CornerTicks />
                        <div>
                          <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase">
                            <span
                              className="rounded border px-2 py-0.5"
                              style={{
                                backgroundColor: eng.id === 'go' ? 'var(--sage-soft)' : 'var(--gold-soft)',
                                borderColor: eng.id === 'go' ? 'var(--sage-ring)' : 'var(--gold-ring)',
                                color: eng.id === 'go' ? 'var(--sage-bright)' : 'var(--gold-bright)',
                              }}
                            >
                              {eng.badge}
                            </span>
                            <span style={{ color: 'var(--muted)' }}>{eng.id.toUpperCase()}</span>
                          </div>
                          <h3 className="font-serif mt-3 text-[25px] leading-tight">{eng.name}</h3>
                          <ul className="mt-3 space-y-1.5 text-[12px]" style={{ color: 'var(--ink-2)' }}>
                            {bullets.map((b) => (
                              <li key={b} className="flex items-start gap-2">
                                <span style={{ color: eng.id === 'go' ? 'var(--sage-bright)' : 'var(--gold)' }}>▸</span>
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <pre
                          className="mt-4 overflow-x-auto rounded-lg border p-3 font-mono text-[10px] leading-[1.55]"
                          style={{ backgroundColor: 'var(--code-bg)', borderColor: 'var(--border)', color: 'var(--sage-bright)' }}
                        >
                          <code>{eng.codeSample}</code>
                        </pre>
                      </SpotlightCard>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {/* TAB 4: COMPACT 8-PILLAR MAP */}
            {tab === 'pillars' && (
              <motion.div
                key="pillars"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
                className="grid grid-cols-1 gap-4 lg:grid-cols-12"
              >
                <div className="grid grid-cols-2 gap-2.5 lg:col-span-6">
                  {EIGHT_PILLARS.map((pl, idx) => {
                    const isSel = idx === pillarIdx
                    return (
                      <button
                        key={pl.num}
                        type="button"
                        onClick={() => setPillarIdx(idx)}
                        className="studio-plate rounded-xl p-3.5 text-left transition-all cursor-pointer"
                        style={{
                          borderColor: isSel ? 'var(--gold-ring)' : 'var(--border)',
                          background: isSel
                            ? 'linear-gradient(135deg, rgba(44, 12, 16, 0.96) 0%, rgba(22, 5, 7, 0.98) 100%)'
                            : undefined,
                        }}
                      >
                        <div className="flex items-center justify-between gap-2 font-mono text-[9.5px]">
                          <span style={{ color: isSel ? 'var(--gold-bright)' : 'var(--muted)' }}>{pl.num}</span>
                          <span className="truncate" style={{ color: 'var(--sage-bright)' }}>{pl.locHint.split('·')[0].trim()}</span>
                        </div>
                        <div className="mt-1 font-mono text-[12px] font-semibold" style={{ color: isSel ? 'var(--gold-bright)' : 'var(--ink)' }}>
                          {pl.dir}
                        </div>
                      </button>
                    )
                  })}
                </div>

                <div className="crest-frame flex min-w-0 flex-col justify-between rounded-xl p-5 sm:p-6 lg:col-span-6">
                  <CornerTicks />
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePillar.num}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -6 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                        <span style={{ color: 'var(--gold-bright)' }}>
                          PILLAR {activePillar.num} · {activePillar.dir}
                        </span>
                        <span style={{ color: 'var(--sage-bright)' }}>{activePillar.locHint}</span>
                      </div>
                      <h3 className="font-serif mt-2.5 text-[27px] leading-tight">
                        {activePillar.title[lang]}
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>
                        {activePillar.summary[lang]}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                        {activePillar.keyFiles.map((kf) => (
                          <code
                            key={kf.path}
                            className="rounded border px-2 py-1 font-mono text-[10px]"
                            style={{ backgroundColor: 'rgba(15, 3, 4, 0.72)', borderColor: 'var(--border)', color: 'var(--sage-bright)' }}
                          >
                            {kf.path}
                          </code>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
