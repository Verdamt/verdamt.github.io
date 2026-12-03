import { useState } from 'react'
import { Activity, Cpu, Lock, ShieldAlert, ShieldCheck } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useApp } from '../context/AppContext'
import { RevealInView, StaggerGrid, StaggerItem } from './MotionPrimitives'

function LiquidToggle<T extends string>({
  id,
  options,
  value,
  onChange,
}: {
  id: string
  options: { value: T; label: string }[]
  value: T
  onChange: (next: T) => void
}) {
  return (
    <div className="seg-track inline-flex shrink-0 rounded-full p-0.5 text-[11px] font-medium">
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className="relative rounded-full px-2.5 py-1 transition-colors cursor-pointer"
            style={{ color: active ? 'var(--ink)' : 'var(--muted)' }}
          >
            {active && (
              <motion.span
                layoutId={id}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="seg-active absolute inset-0 rounded-full"
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export function BehaviourBoxes() {
  const { lang } = useApp()

  const [proxyMode, setProxyMode] = useState<'healthy' | 'dropped'>('healthy')
  const [httpCode, setHttpCode] = useState<'403' | '429'>('429')
  const [proofMode, setProofMode] = useState<'heuristic' | 'verified'>('verified')
  const [engineMode, setEngineMode] = useState<'native' | 'fallback'>('native')

  const proxyBroken = proxyMode === 'dropped'
  const is429 = httpCode === '429'
  const hasProof = proofMode === 'verified'
  const rustOff = engineMode === 'fallback'

  return (
    <section className="border-t py-20 sm:py-28" style={{ borderColor: 'var(--border)' }}>
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <RevealInView className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold"
              style={{ backgroundColor: 'var(--sage-soft)', color: 'var(--sage)' }}
            >
              {lang === 'id' ? 'Simulasi Interaktif' : 'Interactive Runtime Behaviour'}
            </span>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl" style={{ color: 'var(--ink)' }}>
              {lang === 'id'
                ? 'Lihat bagaimana mesin bereaksi di lapangan.'
                : 'See how the engine behaves under real pressure.'}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
            {lang === 'id'
              ? 'Klik sakelar pada setiap kotak perilaku untuk menguji langsung guard fail-closed, circuit breaker, dan fallback Tri-Engine.'
              : 'Toggle each behaviour box below to test fail-closed guards, circuit breaking, and Tri-Engine fallbacks live.'}
          </p>
        </RevealInView>

        <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2">
          {/* BOX 1: Fail-Closed Proxy & Tor Guard */}
          <StaggerItem>
            <div className="card-elevated flex h-full flex-col justify-between rounded-[22px] p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors"
                      style={{
                        backgroundColor: proxyBroken ? 'var(--warn-soft)' : 'var(--sage-soft)',
                        color: proxyBroken ? 'var(--warn)' : 'var(--sage)',
                      }}
                    >
                      <Lock className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold" style={{ color: 'var(--ink)' }}>
                        {lang === 'id' ? 'Fail-Closed Proxy & Tor Guard' : 'Fail-Closed Proxy & Tor Guard'}
                      </h3>
                      <div className="truncate font-mono text-[11px]" style={{ color: 'var(--muted)' }}>
                        core/security/opsec/proxy_manager.py
                      </div>
                    </div>
                  </div>

                  <LiquidToggle
                    id="beh-proxy"
                    value={proxyMode}
                    onChange={setProxyMode}
                    options={[
                      { value: 'healthy', label: 'Healthy' },
                      { value: 'dropped', label: 'Dropped' },
                    ]}
                  />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={proxyMode}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="mt-6 rounded-2xl border p-4"
                    style={{
                      backgroundColor: proxyBroken ? 'var(--warn-soft)' : 'var(--sage-soft)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-semibold">
                      <span style={{ color: proxyBroken ? 'var(--warn)' : 'var(--sage)' }}>
                        {proxyBroken ? '● _FailClosedProxyClient ACTIVE' : '● Tor SOCKS5h :9050 ROUTED'}
                      </span>
                      <span style={{ color: 'var(--ink)' }}>0 IP Leak</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed sm:text-[13px]" style={{ color: 'var(--ink-2)' }}>
                      {proxyBroken
                        ? lang === 'id'
                          ? 'Proxy terputus → seluruh egress langsung diblokir tanpa pernah jatuh ke IP asli operator. DNS lokal juga dikunci oleh --strict-doh.'
                          : 'Proxy unreachable → all egress halts immediately via _FailClosedProxyClient. Never falls back to host IP; --strict-doh blocks OS DNS.'
                        : lang === 'id'
                          ? 'Seluruh trafik HTTP, Playwright, dan resolusi hostname melewati socks5h://127.0.0.1:9050 dengan penyamaran TLS curl_cffi.'
                          : 'All HTTP, Playwright, and remote DNS lookups route through socks5h://127.0.0.1:9050 with curl_cffi JA3/JA4 impersonation.'}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </StaggerItem>

          {/* BOX 2: Smart 429 vs 403 Circuit Breaker */}
          <StaggerItem>
            <div className="card-elevated flex h-full flex-col justify-between rounded-[22px] p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors"
                      style={{
                        backgroundColor: is429 ? 'var(--warn-soft)' : 'var(--sage-soft)',
                        color: is429 ? 'var(--warn)' : 'var(--sage)',
                      }}
                    >
                      <Activity className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold" style={{ color: 'var(--ink)' }}>
                        {lang === 'id' ? 'Circuit Breaker 429 vs 403' : '429 vs 403 Smart Circuit Breaker'}
                      </h3>
                      <div className="truncate font-mono text-[11px]" style={{ color: 'var(--muted)' }}>
                        core/policy/host_ratelimit.py
                      </div>
                    </div>
                  </div>

                  <LiquidToggle
                    id="beh-http"
                    value={httpCode}
                    onChange={setHttpCode}
                    options={[
                      { value: '403', label: 'HTTP 403' },
                      { value: '429', label: 'HTTP 429' },
                    ]}
                  />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={httpCode}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="mt-6 rounded-2xl border p-4"
                    style={{
                      backgroundColor: is429 ? 'var(--warn-soft)' : 'var(--sage-soft)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-semibold">
                      <span style={{ color: is429 ? 'var(--warn)' : 'var(--sage)' }}>
                        {is429 ? '● BACKOFF 2s→60s · BUDGET REFUNDED' : '● STEADY CRUISE · BREAKER UNTRIPPED'}
                      </span>
                      <span style={{ color: 'var(--ink)' }}>{is429 ? '180 → 70 RPS' : '180 RPS'}</span>
                    </div>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--surface)' }}>
                      <motion.div
                        initial={{ width: is429 ? '90%' : '38%' }}
                        animate={{ width: is429 ? '38%' : '90%' }}
                        transition={{ type: 'spring', stiffness: 160, damping: 24 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: is429 ? 'var(--warn)' : 'var(--sage)' }}
                      />
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed sm:text-[13px]" style={{ color: 'var(--ink-2)' }}>
                      {is429
                        ? lang === 'id'
                          ? 'Rate-limit terdeteksi → throughput langsung turun 50% + jitter, slot budget di-refund akurat, lalu recovery bertahap setelah jendela aman >30s.'
                          : 'Rate limit hit → throughput halves instantly with jitter, budget slot is refunded, then recovers additively after a 30s clean window.'
                        : lang === 'id'
                          ? 'HTTP 403 Forbidden diperlakukan sebagai aturan WAF/ACL — circuit breaker tidak pernah terpicu keliru sehingga scan tetap lancar.'
                          : 'HTTP 403 Forbidden is treated strictly as an ACL/WAF rule — never falsely trips the rate-limit breaker, keeping scan speed intact.'}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </StaggerItem>

          {/* BOX 3: Evidence Gate (verdamt.evidence/v1) */}
          <StaggerItem>
            <div className="card-elevated flex h-full flex-col justify-between rounded-[22px] p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors"
                      style={{
                        backgroundColor: hasProof ? 'var(--sage-soft)' : 'var(--danger-soft)',
                        color: hasProof ? 'var(--sage)' : 'var(--danger)',
                      }}
                    >
                      {hasProof ? <ShieldCheck className="h-5 w-5" /> : <ShieldAlert className="h-5 w-5" />}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold" style={{ color: 'var(--ink)' }}>
                        {lang === 'id' ? 'Gerbang Bukti verdamt.evidence/v1' : 'verdamt.evidence/v1 Proof Gate'}
                      </h3>
                      <div className="truncate font-mono text-[11px]" style={{ color: 'var(--muted)' }}>
                        core/verifier/_evidence_gate.py
                      </div>
                    </div>
                  </div>

                  <LiquidToggle
                    id="beh-proof"
                    value={proofMode}
                    onChange={setProofMode}
                    options={[
                      { value: 'heuristic', label: 'Heuristic' },
                      { value: 'verified', label: 'Verified PoC' },
                    ]}
                  />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={proofMode}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="mt-6 rounded-2xl border p-4"
                    style={{
                      backgroundColor: hasProof ? 'var(--sage-soft)' : 'var(--danger-soft)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-semibold">
                      <span style={{ color: hasProof ? 'var(--sage)' : 'var(--danger)' }}>
                        {hasProof ? '● PROMOTED → CONFIRMED' : '● REJECTED → DROPPED'}
                      </span>
                      <span style={{ color: 'var(--ink)' }}>{hasProof ? 'CVSS 9.8 · Proof Attached' : '0 False Positives'}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed sm:text-[13px]" style={{ color: 'var(--ink-2)' }}>
                      {hasProof
                        ? lang === 'id'
                          ? 'Dual-baseline diff + tri-sample timing lolos. Bukti request/response teredaksi otomatis dan diekspor ke HTML, PDF, dan SARIF.'
                          : 'Dual-baseline diff and tri-sample timing passed. Secrets are auto-redacted and the proof exports to HTML, Offline PDF, and SARIF.'
                        : lang === 'id'
                          ? 'Sinyal heuristik tanpa bukti replay deterministik otomatis dibuang oleh gate sebelum masuk laporan akhir.'
                          : 'Unbacked heuristic signals without deterministic replay proof are automatically dropped before ever touching the final report.'}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </StaggerItem>

          {/* BOX 4: Tri-Engine Graceful Rollback */}
          <StaggerItem>
            <div className="card-elevated flex h-full flex-col justify-between rounded-[22px] p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors"
                      style={{
                        backgroundColor: rustOff ? 'var(--warn-soft)' : 'var(--sage-soft)',
                        color: rustOff ? 'var(--warn)' : 'var(--sage)',
                      }}
                    >
                      <Cpu className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold" style={{ color: 'var(--ink)' }}>
                        {lang === 'id' ? 'Tri-Engine & Rollback SNIP_RS=off' : 'Tri-Engine & SNIP_RS=off Rollback'}
                      </h3>
                      <div className="truncate font-mono text-[11px]" style={{ color: 'var(--muted)' }}>
                        core/native/snipe_rs_bridge.py
                      </div>
                    </div>
                  </div>

                  <LiquidToggle
                    id="beh-rust"
                    value={engineMode}
                    onChange={setEngineMode}
                    options={[
                      { value: 'native', label: 'Native v0.4.2' },
                      { value: 'fallback', label: 'SNIP_RS=off' },
                    ]}
                  />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={engineMode}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="mt-6 rounded-2xl border p-4"
                    style={{
                      backgroundColor: rustOff ? 'var(--warn-soft)' : 'var(--sage-soft)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-semibold">
                      <span style={{ color: rustOff ? 'var(--warn)' : 'var(--sage)' }}>
                        {rustOff ? '● PURE-PYTHON MIRROR ACTIVE' : '● RUST + GO PROTO v4 ACCELERATED'}
                      </span>
                      <span style={{ color: 'var(--ink)' }}>{rustOff ? '100% Bit Parity' : '37.84× / 59.9×'}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed sm:text-[13px]" style={{ color: 'var(--ink-2)' }}>
                      {rustOff
                        ? lang === 'id'
                          ? 'Seluruh 26 ekspor Rust dan daemon Go mundur mulus ke implementasi pure-Python dengan SimHash & hasil dedupe 100% identik.'
                          : 'All 26 Rust exports and Go UDS batch jobs fall back cleanly to pure-Python mirrors with 100% bit-identical SimHash and dedupe output.'
                        : lang === 'id'
                          ? 'Rust snipe-rs bebas-GIL mengeksekusi HTML+SimHash (37.84×) & secret scan (59.9×), sementara Go Proto v4 mengakselerasi fuzz_batch (5.90×).'
                          : 'GIL-free Rust snipe-rs drives HTML+SimHash (37.84×) & clean secret scans (59.9×), while Go Proto v4 accelerates fuzz_batch (5.90×).'}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </StaggerItem>
        </StaggerGrid>
      </div>
    </section>
  )
}
