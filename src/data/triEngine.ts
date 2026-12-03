import type { BilingualText } from '../i18n/translations'

export interface EngineSpec {
  id: 'python' | 'rust' | 'go'
  name: string
  version: string
  role: BilingualText
  tagline: BilingualText
  badge: string
  highlights: { title: BilingualText; detail: BilingualText; codeRef: string }[]
  codeSampleTitle: string
  codeSample: string
}

export const HERO_KPIS: { value: string; label: BilingualText; sub: BilingualText }[] = [
  {
    value: '37.84×',
    label: { id: 'Peak Rust Speedup', en: 'Peak Rust Speedup' },
    sub: { id: 'HTML Surface + 64-bit SimHash (59.9× clean scan)', en: 'HTML Surface + 64-bit SimHash (59.9× clean scan)' },
  },
  {
    value: '72.4K+',
    label: { id: 'Baris Kode Produksi', en: 'Lines of Production Code' },
    sub: { id: 'Python 3.15 · Rust · Go · TCSS', en: 'Python 3.15 · Rust · Go · TCSS' },
  },
  {
    value: '1,615+',
    label: { id: 'Automated Unit Tests', en: 'Automated Unit Tests' },
    sub: { id: '117 file test + 35 Rust + 4 pkg Go (≥85% cov)', en: '117 test files + 35 Rust + 4 Go pkgs (≥85% cov)' },
  },
  {
    value: '8 / 7',
    label: { id: 'Pilar & Mode Pipeline', en: 'Pillars & Scan Modes' },
    sub: { id: 'Arsitektur 8 Pilar · 7 Pipeline Taktis', en: '8-Pillar Architecture · 7 Tactical Pipelines' },
  },
  {
    value: '104 / 105',
    label: { id: 'Katalog CVSS & OWASP', en: 'CVSS & OWASP Catalog' },
    sub: { id: '104 CVSS v3.1 · 105 mapping OWASP 2021', en: '104 CVSS v3.1 · 105 OWASP 2021 mappings' },
  },
  {
    value: '14 / 11',
    label: { id: 'WAF Fingerprint & Hygiene', en: 'WAF Fingerprint & Hygiene' },
    sub: { id: '14 vendor header · 11 challenge cleaner', en: '14 header vendors · 11 challenge cleaners' },
  },
]

export const ENGINE_SPECS: EngineSpec[] = [
  {
    id: 'python',
    name: 'Python 3.15+ AsyncIO Core',
    version: 'Python 3.15.2 · httpx HTTP/2 · curl_cffi',
    badge: 'ORCHESTRATION BRAIN',
    role: {
      id: 'Otak Orkestrasi, Transport HTTP/2, TLS Spoofing, Policy & Hybrid TUI',
      en: 'Orchestration Brain, HTTP/2 Transport, TLS Spoofing, Policy & Hybrid TUI',
    },
    tagline: {
      id: 'Memanfaatkan langsung 6 PEP terbaru Python 3.15+ (PEP 810, 814, 784, 750, 734, 799) tanpa compatibility shims kuno.',
      en: 'Natively adopts 6 modern Python 3.15+ PEPs (PEP 810, 814, 784, 750, 734, 799) with zero legacy pre-3.14 compatibility shims.',
    },
    highlights: [
      {
        title: { id: 'PEP 810 Explicit Lazy Imports & PEP 814 frozendict', en: 'PEP 810 Explicit Lazy Imports & PEP 814 frozendict' },
        detail: {
          id: 'Startup CLI & launcher kilat lewat lazy import httpx/yaml/zstd/snipe_rs_bridge, serta katalog immutable frozendict untuk CVSS_DB, OWASP_TOP_10, dan BROWSER_TARGETS.',
          en: 'Instant CLI startup via lazy import of httpx/yaml/zstd/snipe_rs_bridge, paired with immutable frozendict catalogs for CVSS_DB, OWASP_TOP_10, and BROWSER_TARGETS.',
        },
        codeRef: 'core/engine/client.py · reports/catalog.py',
      },
      {
        title: { id: 'PEP 784 Stdlib Zstd & PEP 750 Template Strings', en: 'PEP 784 Stdlib Zstd & PEP 750 Template Strings' },
        detail: {
          id: 'Kompresi otomatis compression.zstd untuk checkpoint .state ≥ 256 KB, serta PEP 750 t-strings dengan HTML auto-escape default untuk Findings Index report.',
          en: 'Transparent compression.zstd for .state checkpoints ≥ 256 KB, plus PEP 750 t-strings with default HTML auto-escaping in the Findings Index renderer.',
        },
        codeRef: 'core/state/project.py · reports/_py314_tstrings.py',
      },
      {
        title: { id: 'PEP 734 Subinterpreters & PEP 799 SampleProfiler', en: 'PEP 734 Subinterpreters & PEP 799 SampleProfiler' },
        detail: {
          id: 'InterpreterPoolExecutor melepas beban regex/DOM-XSS ≥ 48 KB ke per-interpreter GIL; profiling.sampling menangkap stack statistik runtime.',
          en: 'InterpreterPoolExecutor offloads ≥ 48 KB regex/DOM-XSS workloads onto per-interpreter GILs; profiling.sampling captures statistical runtime stacks.',
        },
        codeRef: 'core/telemetry/scan_cpu.py · runtime_info.py',
      },
      {
        title: { id: 'JA3/JA4 TLS Impersonation (curl_cffi)', en: 'JA3/JA4 TLS Impersonation (curl_cffi)' },
        detail: {
          id: 'Meniru handshake browser asli (chrome152, safari270, firefox155, edge101) dan otomatis memilih profil tor145 saat mendeteksi proxy Tor port 9050/9150.',
          en: 'Forges authentic browser TLS fingerprints (chrome152, safari270, firefox155, edge101) and auto-selects tor145 when routing via Tor ports 9050/9150.',
        },
        codeRef: 'core/engine/http/curl_cffi_transport.py',
      },
    ],
    codeSampleTitle: 'core/engine/http/curl_cffi_transport.py — PEP 814 Browser Profiles',
    codeSample: `BROWSER_TARGETS: frozendict[str, tuple[str, ...]] = frozendict({
    "chrome":  ("chrome152", "chrome151", "chrome150", "chrome146", "chrome142"),
    "safari":  ("safari270", "safari2601", "safari260", "safari184", "safari180"),
    "firefox": ("firefox155", "firefox154", "firefox153", "firefox147", "firefox135"),
    "tor":     ("tor145",),   # Auto-selected on socks5h://127.0.0.1:9050|9150
    "edge":    ("edge101",),
})`,
  },
  {
    id: 'rust',
    name: 'Rust snipe-rs Native Core',
    version: 'snipe-rs v0.4.2 · Edition 2024 · PyO3 0.30.1 ABI3',
    badge: 'CPU HOT-PATH MUSCLE',
    role: {
      id: '26 Fungsi Ekspor Bebas-GIL untuk Regex, HTML/SimHash, Calibration & WAF Hygiene',
      en: '26 GIL-Free Exported Functions for Regex, HTML/SimHash, Calibration & WAF Hygiene',
    },
    tagline: {
      id: 'Data tebal masuk satu kali, proses zero-alloc di sisi Rust (py.detach), hasil ramping keluar dengan paritas 100% terhadap mirror Python.',
      en: 'Thick payload enters once, zero-alloc processing runs GIL-free in Rust (py.detach), lean results return with 100% parity against pure-Python mirrors.',
    },
    highlights: [
      {
        title: { id: '1-Pass HTML Surface + 64-bit FNV-1a SimHash (37.84×)', en: '1-Pass HTML Surface + 64-bit FNV-1a SimHash (37.84×)' },
        detail: {
          id: 'Menetralkan crawler-trap lewat 2-tier defense: path-skeleton ({int}/{uuid}/{hex}) + 64-bit FNV-1a SimHash berbobot (tag bobot 2, kata bobot 1) yang bit-identik dengan Python.',
          en: 'Neutralizes crawler traps via 2-tier defense: path-skeleton ({int}/{uuid}/{hex}) + weighted 64-bit FNV-1a SimHash (tags weight 2, words weight 1) bit-identical to Python.',
        },
        codeRef: 'src/html_extract.rs · src/simhash.rs',
      },
      {
        title: { id: 'Generation-Stamped Gestalt & Aho-Corasick Masker (35.83×)', en: 'Generation-Stamped Gestalt & Aho-Corasick Masker (35.83×)' },
        detail: {
          id: 'Paritas eksak CPython difflib.SequenceMatcher(autojunk=True) dengan flat DP array ber-epoch u32 + AhoCorasick 1-pass O(N) untuk masking 512 token dinamis.',
          en: 'Exact CPython difflib.SequenceMatcher(autojunk=True) parity using wrapping u32 epoch flat DP buffers + O(N) 1-pass AhoCorasick masking of 512 volatile tokens.',
        },
        codeRef: 'src/calibration.rs',
      },
      {
        title: { id: '5 MiB UTF-8 Chunker, Hybrid PCRE Router & Pre-Quota Filter', en: '5 MiB UTF-8 Chunker, Hybrid PCRE Router & Pre-Quota Filter' },
        detail: {
          id: 'Memindai 13 pola secret + KV entropy dengan overlap 4 KiB anti-split batas UTF-8, membuang dummy token SEBELUM kuota 1.000, serta routing otomatis rule PCRE vs Rust.',
          en: 'Scans 13 secret patterns + KV entropy with UTF-8-safe 4 KiB overlap, filters dummy tokens BEFORE the 1,000 cap, and auto-routes PCRE vs Rust custom rules.',
        },
        codeRef: 'src/lib.rs · core/native/snipe_rs_bridge.py',
      },
      {
        title: { id: 'FFI Panic Guard 2-Lapis, Kill-Switch & Prometheus', en: 'Two-Layer FFI Panic Guard, Kill-Switch & Prometheus' },
        detail: {
          id: 'panic="unwind" + std::panic::catch_unwind mencegah crash proses Python tanpa menelan KeyboardInterrupt. Rollback instan via SNIP_RS=off & metrik export_prometheus().',
          en: 'panic="unwind" + std::panic::catch_unwind stops panics at the C-ABI without swallowing KeyboardInterrupt. Instant rollback via SNIP_RS=off & export_prometheus().',
        },
        codeRef: 'Cargo.toml · src/lib.rs · snipe_rs_bridge.py',
      },
    ],
    codeSampleTitle: 'core/native/rust/snipe-rs/Cargo.toml — ABI3 Release & Rollback',
    codeSample: `[package]
name = "snipe-rs"
version = "0.4.2"
edition = "2024"

[dependencies]
pyo3 = { version = "0.30.1", features = ["extension-module", "abi3-py312"] }
regex = "1.13.2"
aho-corasick = "1.1.5"
memchr = "2.8.3"

[profile.release]
opt-level = 3
lto = "fat"
codegen-units = 1
panic = "unwind"   # Caught cleanly at FFI boundary via ffi_guard()`,
  },
  {
    id: 'go',
    name: 'Go verdamt-engine Native Daemon',
    version: 'verdamt-engine v0.4.2 · Proto v4 · Zero 3rd-Party Deps',
    badge: 'HIGH-SPEED UDS I/O',
    role: {
      id: 'Daemon JSON-over-UDS Murni Go Stdlib untuk Batch Probe, Fuzzing, DNS, TLS & JS Scan',
      en: 'Pure Go-Stdlib JSON-over-UDS Daemon for Batch Probing, Fuzzing, DNS, TLS & JS Scanning',
    },
    tagline: {
      id: '0 dependensi eksternal (go.mod hanya 3 baris), lengkap dengan custom binary dialer SOCKS4/4a/5/5h, atomic 429 breaker, dan pemulihan socket stale otomatis.',
      en: 'Zero third-party dependencies (3-line go.mod), featuring hand-rolled RFC SOCKS4/4a/5/5h binary dialers, lock-free atomic 429 breaker, and stale-socket recovery.',
    },
    highlights: [
      {
        title: { id: '7 Perintah IPC UDS Lockstep Proto v4', en: '7 Lockstep Proto v4 UDS IPC Commands' },
        detail: {
          id: 'ping, probe_batch, fuzz_batch (5.90×), js_scan_batch, js_fetch_scan, dns_batch, dan tls_probe_batch melalui Unix socket 0700 dengan buffer scanner 10 MiB.',
          en: 'ping, probe_batch, fuzz_batch (5.90×), js_scan_batch, js_fetch_scan, dns_batch, and tls_probe_batch over a 0700 Unix socket with a 10 MiB frame scanner.',
        },
        codeRef: 'core/native/go/cmd/engine/main.go',
      },
      {
        title: { id: 'Zero-Round-Trip js_fetch_scan + SSR Forwarding', en: 'Zero-Round-Trip js_fetch_scan + SSR Forwarding' },
        detail: {
          id: 'Mengunduh & memindai bundel JS (14 pola secret + 15 endpoint) langsung di dalam goroutine Go sehingga megabyte kode JS tak pernah melintasi UDS; hanya meneruskan 9 marker SSR.',
          en: 'Downloads & scans JS bundles (14 secret + 15 endpoint patterns) inside Go goroutines so megabytes of raw JS never cross UDS; forwards only 9 SSR hydration markers.',
        },
        codeRef: 'pkg/jsscanner/fetch_scan.go',
      },
      {
        title: { id: 'Atomic 429 Breaker + Exact Budget Refund', en: 'Atomic 429 Breaker + Exact Budget Refund' },
        detail: {
          id: 'FuzzBatch memutus worker seketika saat 429 ≥ StopOn429 (default 3) via atomic.Int32 dan hanya mengembalikan target tereksekusi agar Python merefund sisa kuota tepat sasaran.',
          en: 'FuzzBatch halts workers immediately on 429 ≥ StopOn429 (default 3) via atomic.Int32 and returns executed-only records so Python refunds the exact unused request budget.',
        },
        codeRef: 'pkg/prober/prober.go · go_bridge.py',
      },
      {
        title: { id: 'Custom RFC 1928/1929 SOCKS & OPSEC Fail-Closed', en: 'Custom RFC 1928/1929 SOCKS & OPSEC Fail-Closed' },
        detail: {
          id: 'Dialer biner SOCKS5/5h & SOCKS4/4a murni stdlib; blokir redirect SSRF/CGNAT 100.64.0.0/10; dns_batch & tls_probe_batch otomatis mundur ke Python saat proxy/strict-DoH aktif.',
          en: 'Stdlib-only binary SOCKS5/5h & SOCKS4/4a dialer; blocks SSRF/CGNAT 100.64.0.0/10 redirects; dns_batch & tls_probe_batch defer to Python whenever proxy/strict-DoH is active.',
        },
        codeRef: 'pkg/prober/proxy.go · dnsprobe.go · tlsprobe.go',
      },
    ],
    codeSampleTitle: 'core/native/go/cmd/engine/main.go — Proto v4 Lockstep & IPC Actions',
    codeSample: `const PROTO_VERSION = 4
const ENGINE_VERSION = "0.4.2"

switch req.Action {
case "ping":            sendSuccess(conn, nil)
case "probe_batch":     // Concurrent GET + WS upgrade + 5-hop SSRF/scope guard
case "fuzz_batch":      // High-speed fuzz + atomic.Int32 HTTP 429 circuit breaker
case "js_scan_batch":   // 32-worker regex engine: 14 secrets + 15 endpoint patterns
case "js_fetch_scan":   // Zero UDS body copy + trailing SourceMap + 9 SSR markers
case "dns_batch":       // 2-probe randomized wildcard filter (OPSEC fail-closed)
case "tls_probe_batch": // Direct-IP SNI leaf cert SHA-256 baseline comparator
}`,
  },
]

export interface PillarItem {
  num: string
  dir: string
  title: BilingualText
  locHint: string
  summary: BilingualText
  keyFiles: { path: string; note: BilingualText }[]
}

export const EIGHT_PILLARS: PillarItem[] = [
  {
    num: '01',
    dir: 'cli/',
    title: { id: 'Pintu Masuk CLI, Doctor & Hybrid Textual TUI', en: 'CLI Entrypoint, Doctor & Hybrid Textual TUI' },
    locHint: '40 files · ~12.8K LOC',
    summary: {
      id: 'Menangani parsing bendera 2-sumbu (--pipeline & --risk), profil TOML/JSON (--config), diagnostik pre-flight --doctor, dan Cockpit 30 FPS Textual + Rich dengan 3 tema WCAG-AA.',
      en: 'Handles dual-axis flag parsing (--pipeline & --risk), TOML/JSON engagement profiles (--config), zero-network --doctor diagnostics, and the 30 FPS Textual + Rich Cockpit with 3 WCAG-AA themes.',
    },
    keyFiles: [
      { path: 'cli/parser.py', note: { id: 'Grammar CLI, env:/file: secret resolver & --auth-profile', en: 'CLI grammar, env:/file: secret resolver & --auth-profile' } },
      { path: 'cli/doctor.py', note: { id: '21 cek diagnostik pre-flight (--doctor / --doctor --json)', en: '21 pre-flight diagnostic checks (--doctor / --doctor --json)' } },
      { path: 'cli/tui/textual_app/app.py', note: { id: 'VerdamtScanApp + AdaptiveFrameGovernor (30→15→8 FPS)', en: 'VerdamtScanApp + AdaptiveFrameGovernor (30→15→8 FPS)' } },
      { path: 'cli/tui/textual_app/themes.py', note: { id: '3 palet WCAG-AA: graphite, glassmorph, antares', en: '3 WCAG-AA palettes: graphite, glassmorph, antares' } },
    ],
  },
  {
    num: '02',
    dir: 'core/',
    title: { id: 'Mesin Inti, Native Tri-Engine, Policy, OPSEC & Verifier', en: 'Core Runtime, Native Tri-Engine, Policy, OPSEC & Verifier' },
    locHint: '64 files · ~21.7K LOC',
    summary: {
      id: 'Pondasi framework: AsyncNetworkEngine HTTP/2 + curl_cffi, SharedBrowserPool, crate Rust snipe-rs, daemon Go verdamt-engine, ScopeGuard/ScanPolicy, Auto-Tor/DoH, AuditLogger, dan fail-closed VulnVerifier.',
      en: 'Framework foundation: AsyncNetworkEngine HTTP/2 + curl_cffi, SharedBrowserPool, Rust snipe-rs crate, Go verdamt-engine daemon, ScopeGuard/ScanPolicy, Auto-Tor/DoH, AuditLogger, and fail-closed VulnVerifier.',
    },
    keyFiles: [
      { path: 'core/orchestrator.py', note: { id: 'async_main, crash-safety wrapper & batch isolation', en: 'async_main, crash-safety wrapper & batch isolation' } },
      { path: 'core/engine/client.py', note: { id: 'AsyncNetworkEngine, 429 breaker & passive secret sink', en: 'AsyncNetworkEngine, 429 breaker & passive secret sink' } },
      { path: 'core/native/{rust,go}/', note: { id: 'snipe-rs v0.4.2 (PyO3) & verdamt-engine v0.4.2 (Proto v4)', en: 'snipe-rs v0.4.2 (PyO3) & verdamt-engine v0.4.2 (Proto v4)' } },
      { path: 'core/verifier/_evidence_gate.py', note: { id: 'Gerbang bukti fail-closed verdamt.evidence/v1', en: 'Fail-closed verdamt.evidence/v1 proof gate' } },
    ],
  },
  {
    num: '03',
    dir: 'modes/',
    title: { id: '7 Pipeline Taktis (Recon, App, Assault, Poison & Full)', en: '7 Tactical Pipelines (Recon, App, Assault, Poison & Full)' },
    locHint: '45 files · ~19.9K LOC',
    summary: {
      id: 'Router pusat modes/dispatcher.py bersama modul serangan & analisis terisolasi: Recon OSINT/JS/Takeover, App + 10 modul Playwright + API/Auth, Assault terarah, Poison multi-wave, dan Full terdeduplikasi.',
      en: 'Central modes/dispatcher.py plus isolated scan pipelines: Recon OSINT/JS/Takeover, App + 10 Playwright modules + API/Auth, directed Assault, adaptive Poison waves, and deduplicated Full.',
    },
    keyFiles: [
      { path: 'modes/dispatcher.py', note: { id: 'Router mode 1–7, passive policy lock & CoverageLedger', en: 'Mode 1–7 router, passive policy lock & CoverageLedger' } },
      { path: 'modes/full/orchestrate.py', note: { id: 'Komposisi end-to-end dengan delta validation & resume', en: 'End-to-end composition with delta validation & resume' } },
      { path: 'modes/app/client/', note: { id: '10 modul Playwright browser + DOM XSS taint & SPA crawler', en: '10 Playwright browser modules + DOM XSS taint & SPA crawler' } },
      { path: 'modes/poison/orchestrate.py', note: { id: 'Adaptive 4-block wave loop, CDN guard & convergence stop', en: 'Adaptive 4-block wave loop, CDN guard & convergence stop' } },
    ],
  },
  {
    num: '04',
    dir: 'shared/',
    title: { id: 'Gudang Detektor Lintas-Mode, WAF & Plugin', en: 'Cross-Mode Detectors, WAF Evasion & Plugin System' },
    locHint: '27 files · ~10.8K LOC',
    summary: {
      id: 'AsyncVulnEngine (12+ cek), OOB Interactsh, param corpus/triage, Origin IP Hunter (17 metode OSINT), 21 signature WAF & 5 encoder payload, wrapper 10 binary Go eksternal, serta custom BasePlugin.',
      en: 'AsyncVulnEngine (12+ checks), OOB Interactsh, param corpus/triage, Origin IP Hunter (17 OSINT methods), 21 WAF signatures & 5 payload encoders, 10 Go tool wrappers, and custom BasePlugin.',
    },
    keyFiles: [
      { path: 'shared/engines/vuln_engine.py', note: { id: 'AsyncVulnEngine: XSS, SQLi diff/time, LFI, RCE, SSTI, IDOR, SSRF', en: 'AsyncVulnEngine: XSS, SQLi diff/time, LFI, RCE, SSTI, IDOR, SSRF' } },
      { path: 'shared/waf/origin_hunter.py', note: { id: '17 metode OSINT + verifikasi sertifikat SSL SHA-256', en: '17 OSINT methods + SSL SHA-256 certificate matching' } },
      { path: 'shared/tools/external_tools.py', note: { id: 'Nuclei v3 2-pass (-dast), Katana, Dalfox, Subfinder, HTTPX', en: 'Nuclei v3 2-pass (-dast), Katana, Dalfox, Subfinder, HTTPX' } },
      { path: 'shared/plugins/loader.py', note: { id: 'PluginManager (--list-plugins / --plugins-dir)', en: 'PluginManager (--list-plugins / --plugins-dir)' } },
    ],
  },
  {
    num: '05',
    dir: 'reports/',
    title: { id: 'Mesin Pelaporan Kepatuhan (HTML, PDF & SARIF v2.1.0)', en: 'Compliance Reporting Engine (HTML, PDF & SARIF v2.1.0)' },
    locHint: '11 files · ~3.2K LOC',
    summary: {
      id: 'Katalog 104 CVSS v3.1, 105 mapping OWASP Top 10:2021, 6-step Kill-Chain PoC, ContextAwareFixGenerator untuk 6 framework, HTML interaktif berbasis PEP 750 t-strings, PDF offline WeasyPrint, dan SARIF v2.1.0.',
      en: '104 CVSS v3.1 catalog, 105 OWASP Top 10:2021 mappings, 6-step Kill-Chain PoCs, ContextAwareFixGenerator for 6 frameworks, PEP 750 t-string interactive HTML, offline WeasyPrint PDF, and SARIF v2.1.0.',
    },
    keyFiles: [
      { path: 'reports/engine.py', note: { id: 'ReportEngine facade + WeasyPrint offline URL fetcher', en: 'ReportEngine facade + WeasyPrint offline URL fetcher' } },
      { path: 'reports/catalog.py', note: { id: '104 CVSS_DB + 23 TYPE_IMPACT (immutable frozendict)', en: '104 CVSS_DB + 23 TYPE_IMPACT (immutable frozendict)' } },
      { path: 'reports/poc.py & remediation.py', note: { id: '6-step Kill-Chain PoC & fix kode 6 framework', en: '6-step Kill-Chain PoC & 6-framework code remediation' } },
      { path: 'reports/sarif.py', note: { id: 'Eksportir OASIS SARIF v2.1.0 siap CI/CD (VDMT-*)', en: 'CI/CD-ready OASIS SARIF v2.1.0 exporter (VDMT-*)' } },
    ],
  },
  {
    num: '06',
    dir: 'data/',
    title: { id: 'Aset Statis Terisolasi (Wordlists, Secret Rules, Templates)', en: 'Isolated Static Assets (Wordlists, Secret Rules, Templates)' },
    locHint: 'data/{wordlists,payloads,templates}/',
    summary: {
      id: 'Memisahkan data statis dari kode eksekusi: aturan deteksi rahasia JSON dinamis (secret_rules.json), kamus wordlist SecLists/Assetnote via --setup-wordlists, dan aset template.',
      en: 'Clean separation of static data from executable code: dynamic JSON secret rules (secret_rules.json), SecLists/Assetnote wordlists via --setup-wordlists, and report templates.',
    },
    keyFiles: [
      { path: 'data/payloads/secret_rules.json', note: { id: 'Rule secret dinamis untuk Hybrid Rust/PCRE router', en: 'Dynamic secret rules for the Hybrid Rust/PCRE router' } },
      { path: 'data/wordlists/', note: { id: 'Kamus discovery + fallback tertanam tanpa jaringan', en: 'Discovery wordlists + zero-network embedded fallback' } },
    ],
  },
  {
    num: '07',
    dir: 'install/ & .github/',
    title: { id: 'Bootstrap Multi-OS, SHA-256 Installer & Release CI', en: 'Multi-OS Bootstrap, SHA-256 Installer & Release CI' },
    locHint: 'Linux · macOS · Windows · CI/CD',
    summary: {
      id: 'Skrip bootstrap 1-perintah untuk Linux/macOS (setup.sh) & Windows (setup.ps1), installer binary native berchecksum SHA-256 (install-engine.sh), dan pipeline release cross-compile GitHub Actions.',
      en: 'One-command bootstrappers for Linux/macOS (setup.sh) & Windows (setup.ps1), SHA-256 verified native binary installer (install-engine.sh), and GitHub Actions cross-compile release pipeline.',
    },
    keyFiles: [
      { path: 'install/setup.sh & setup.ps1', note: { id: 'Auto-provision Python 3.15 via uv, Chromium, Tri-Engine & 10 Go tools', en: 'Auto-provisions Python 3.15 via uv, Chromium, Tri-Engine & 10 Go tools' } },
      { path: 'install/install-engine.sh', note: { id: 'Download & verifikasi SHA-256 Go binary + Rust ABI3 wheel', en: 'Downloads & SHA-256 verifies Go binary + Rust ABI3 wheel' } },
      { path: '.github/workflows/{ci,release}.yml', note: { id: 'CI Python 3.15 (-W error::ResourceWarning) + Rust + Go -race', en: 'CI Python 3.15 (-W error::ResourceWarning) + Rust + Go -race' } },
    ],
  },
  {
    num: '08',
    dir: 'tests/',
    title: { id: 'Suite QA 1:1 (1.615+ Python Tests + Rust + Go + Bench)', en: '1:1 QA Suite (1,615+ Python Tests + Rust + Go + Bench)' },
    locHint: '117 test files · ≥85% coverage gate',
    summary: {
      id: 'Mencerminkan struktur 8 pilar secara 1:1 termasuk tes paritas anti-drift Rust↔Python, lockstep versi Tri-Engine, golden corpus precision gate, integrasi kill -9 Go daemon, dan harness micro-benchmark.',
      en: 'Mirrors the 8-pillar layout 1:1 including Rust↔Python anti-drift parity locks, Tri-Engine version lockstep checks, golden corpus precision gates, kill -9 Go daemon tests, and benchmark harnesses.',
    },
    keyFiles: [
      { path: 'tests/core/test_snipe_rs.py', note: { id: 'Perisai anti-drift pola Rust↔Python & FFI panic tests', en: 'Rust↔Python pattern anti-drift shield & FFI panic tests' } },
      { path: 'tests/core/test_go_bridge.py', note: { id: 'Uji PROTO_VERSION=4 lockstep & respawn kill -9 daemon', en: 'PROTO_VERSION=4 lockstep & kill -9 daemon respawn tests' } },
      { path: 'tests/bench/{gc,triage,mode3}_bench.py', note: { id: 'Harness benchmark resmi di balik docs/guides/BENCHMARKS.md', en: 'Official benchmark harnesses backing docs/guides/BENCHMARKS.md' } },
    ],
  },
]

export interface ExternalGoTool {
  name: string
  impact: 'behavior' | 'coverage' | 'fallback'
  role: BilingualText
  fallbackNote: BilingualText
}

export const EXTERNAL_GO_TOOLS: ExternalGoTool[] = [
  {
    name: 'nuclei',
    impact: 'behavior',
    role: { id: 'Template CVE/KEV/Exposure/Misconfig + Pass-2 -dast (wajib nuclei -ut)', en: 'CVE/KEV/Exposure/Misconfig templates + Pass-2 -dast (requires nuclei -ut)' },
    fallbackNote: { id: 'AsyncVulnEngine internal tetap jalan, tapi 0 template CVE', en: 'Internal AsyncVulnEngine runs, but 0 CVE templates' },
  },
  {
    name: 'ffuf',
    impact: 'behavior',
    role: { id: 'Bruteforce direktori, backup, 3xx leak, auth & VHost (Mode 4/5)', en: 'Directory, backup, 3xx leak, auth & VHost bruteforce (Mode 4/5)' },
    fallbackNote: { id: 'Dilewati dengan peringatan eksplisit once-per-run', en: 'Skipped with explicit once-per-run warning' },
  },
  {
    name: 'naabu',
    impact: 'behavior',
    role: { id: 'Phase 0 discovery port TCP & 22 layanan jaringan non-HTTP', en: 'Phase 0 TCP port & 22 non-HTTP network service discovery' },
    fallbackNote: { id: 'Probing HTTP default (80/443) tetap berjalan', en: 'Default HTTP probing (80/443) continues' },
  },
  {
    name: 'katana',
    impact: 'coverage',
    role: { id: 'Headless/JS deep crawling & ekstraksi query/body parameter', en: 'Headless/JS deep crawling & query/body param extraction' },
    fallbackNote: { id: 'Fallback ke Python DeepCrawler (lebih dangkal di JS/SPA)', en: 'Falls back to Python DeepCrawler (shallower on JS/SPA)' },
  },
  {
    name: 'dalfox',
    impact: 'coverage',
    role: { id: 'Fuzzing XSS khusus & analisis parameter refleksi JSONL', en: 'Specialized XSS fuzzing & reflection analysis in JSONL' },
    fallbackNote: { id: 'Fallback ke probe XSS internal AsyncVulnEngine', en: 'Falls back to internal AsyncVulnEngine XSS probes' },
  },
  {
    name: 'gau',
    impact: 'coverage',
    role: { id: 'Mining URL historis (Wayback, AlienVault OTX, URLScan)', en: 'Historical URL mining (Wayback, AlienVault OTX, URLScan)' },
    fallbackNote: { id: 'Fallback WaybackCollector internal (~60% cakupan)', en: 'Internal WaybackCollector fallback (~60% coverage)' },
  },
  {
    name: 'waybackurls',
    impact: 'coverage',
    role: { id: 'Mining arsip Wayback Machine dengan guard -no-subs PaaS', en: 'Wayback Machine archive mining with PaaS -no-subs guard' },
    fallbackNote: { id: 'Peringatan eksplisit saat binary tidak ditemukan', en: 'Explicit warning when binary is missing' },
  },
  {
    name: 'subfinder',
    impact: 'fallback',
    role: { id: 'Enumerasi subdomain pasif multi-sumber super cepat (~5×)', en: 'High-speed passive multi-source subdomain enum (~5×)' },
    fallbackNote: { id: 'Fallback aktif: built-in SubdomainFinder() 5 sumber', en: 'Active fallback: built-in 5-source SubdomainFinder()' },
  },
  {
    name: 'httpx',
    impact: 'fallback',
    role: { id: 'Probing HTTP masif, deteksi tech stack & banner (~4×)', en: 'Fast bulk HTTP probing, tech fingerprinting & banners (~4×)' },
    fallbackNote: { id: 'Fallback aktif: built-in HTTPProber() AsyncIO', en: 'Active fallback: built-in AsyncIO HTTPProber()' },
  },
  {
    name: 'gf',
    impact: 'coverage',
    role: { id: 'Klasifikasi pola parameter & endpoint (diverifikasi di --doctor)', en: 'Pattern-based param & endpoint classification (verified in --doctor)' },
    fallbackNote: { id: 'ParamClassifier & ParamTriage internal tetap penuh', en: 'Internal ParamClassifier & ParamTriage remain full' },
  },
]
