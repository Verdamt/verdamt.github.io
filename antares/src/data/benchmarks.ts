import type { BilingualText } from '../i18n/translations'

export interface MicroBenchmark {
  id: string
  category: 'v044' | 'hardening'
  engine: 'Rust' | 'Go' | 'orjson'
  name: BilingualText
  workload: string
  pythonMs: number
  nativeMs: number
  speedup: number
  speedupLabel: string
  parityNote: BilingualText
}

export const MICRO_BENCHMARKS: MicroBenchmark[] = [
  {
    id: 'dom-taint',
    category: 'v044',
    engine: 'Rust',
    name: { id: 'DOM-XSS Static Taint Surface (dom)', en: 'DOM-XSS Static Taint Surface (dom)' },
    workload: '193.5 KB JS corpus',
    pythonMs: 201.65,
    nativeMs: 2.74,
    speedup: 73.6,
    speedupLabel: '73.60×',
    parityNote: { id: '387 == 387 item identik (§15)', en: '387 == 387 identical items (§15)' },
  },
  {
    id: 'html-simhash',
    category: 'v044',
    engine: 'Rust',
    name: { id: 'HTML Surface + 64-bit SimHash', en: 'HTML Surface + 64-bit SimHash' },
    workload: '100× ~43 KB HTML',
    pythonMs: 5640.3,
    nativeMs: 149.0,
    speedup: 37.84,
    speedupLabel: '37.84×',
    parityNote: { id: '100% bit-identik SimHash', en: '100% bit-identical SimHash' },
  },
  {
    id: 'calibration-aho',
    category: 'v044',
    engine: 'Rust',
    name: { id: 'Dynamic Calibration + Aho-Corasick Mask', en: 'Dynamic Calibration + Aho-Corasick Mask' },
    workload: '50× ~50 KB HTML',
    pythonMs: 4785.8,
    nativeMs: 133.6,
    speedup: 35.83,
    speedupLabel: '35.83×',
    parityNote: { id: 'Output 100% identik (difflib parity)', en: '100% identical output (difflib parity)' },
  },
  {
    id: 'evidence-redact',
    category: 'v044',
    engine: 'Rust',
    name: { id: 'Evidence & Secret Redaction (redact)', en: 'Evidence & Secret Redaction (redact)' },
    workload: '600 docs · 418.5 KB',
    pythonMs: 299.21,
    nativeMs: 18.12,
    speedup: 16.51,
    speedupLabel: '16.51×',
    parityNote: { id: '100% byte-identik (§15)', en: '100% byte-identical (§15)' },
  },
  {
    id: 'tech-signatures',
    category: 'v044',
    engine: 'Rust',
    name: { id: 'Tech Stack Detection (signatures)', en: 'Tech Stack Detection (signatures)' },
    workload: '400 services',
    pythonMs: 104.84,
    nativeMs: 8.19,
    speedup: 12.8,
    speedupLabel: '12.80×',
    parityNote: { id: '1,467 == 1,467 deteksi (§15)', en: '1,467 == 1,467 detections (§15)' },
  },
  {
    id: 'diff-signatures',
    category: 'v044',
    engine: 'Rust',
    name: { id: 'Differential Vuln Signatures (signatures)', en: 'Differential Vuln Signatures (signatures)' },
    workload: '500 responses × 3 classes',
    pythonMs: 196.06,
    nativeMs: 21.81,
    speedup: 8.99,
    speedupLabel: '8.99×',
    parityNote: { id: '20 == 20 temuan SQLi/LFI/RCE (§15)', en: '20 == 20 SQLi/LFI/RCE matches (§15)' },
  },
  {
    id: 'waf-hygiene',
    category: 'v044',
    engine: 'Rust',
    name: { id: 'Multi-WAF Challenge Strip & URL Canon', en: 'Multi-WAF Challenge Strip & URL Canon' },
    workload: '5,000 → 21 URLs',
    pythonMs: 88.5,
    nativeMs: 12.3,
    speedup: 7.22,
    speedupLabel: '7.22×',
    parityNote: { id: '11 vendor WAF, output identik', en: '11 WAF vendors, identical output' },
  },
  {
    id: 'go-fuzz-batch',
    category: 'v044',
    engine: 'Go',
    name: { id: 'Go Proto v5 fuzz_batch Discovery', en: 'Go Proto v5 fuzz_batch Discovery' },
    workload: '50 paths (c=25)',
    pythonMs: 233.6,
    nativeMs: 39.6,
    speedup: 5.9,
    speedupLabel: '5.90×',
    parityNote: { id: 'Pooled keep-alive (−96.7% TCP) + 429 breaker', en: 'Pooled keep-alive (−96.7% TCP) + 429 breaker' },
  },
  {
    id: 'batch-dedup',
    category: 'v044',
    engine: 'Rust',
    name: { id: 'Batch URL Canonicalization & Dedupe', en: 'Batch URL Canonicalization & Dedupe' },
    workload: '10,000 → 1,500 URLs',
    pythonMs: 254.1,
    nativeMs: 88.5,
    speedup: 2.87,
    speedupLabel: '2.87×',
    parityNote: { id: 'ScopeGuard.filter_urls identik', en: 'Identical to ScopeGuard.filter_urls' },
  },
  {
    id: 'clean-200k',
    category: 'hardening',
    engine: 'Rust',
    name: { id: 'Clean HTML Secret Scan (0 secrets)', en: 'Clean HTML Secret Scan (0 secrets)' },
    workload: '200 KB clean body',
    pythonMs: 13.0,
    nativeMs: 0.22,
    speedup: 59.9,
    speedupLabel: '59.9×',
    parityNote: { id: '−98% wall time (SIMD Teddy prefilter)', en: '−98% wall time (SIMD Teddy prefilter)' },
  },
  {
    id: 'chunked-5m5',
    category: 'hardening',
    engine: 'Rust',
    name: { id: 'Chunked 5.5 MB Secret Scan (Boundary Split)', en: 'Chunked 5.5 MB Secret Scan (Boundary Split)' },
    workload: '5.5 MB + boundary secret',
    pythonMs: 421.12,
    nativeMs: 18.25,
    speedup: 23.1,
    speedupLabel: '23.1×',
    parityNote: { id: '0 false negative & 0 overlap dupes (1:1)', en: '0 false negatives & 0 overlap dupes (1:1)' },
  },
  {
    id: 'js-extract-200k',
    category: 'hardening',
    engine: 'Rust',
    name: { id: 'JS Endpoint Extraction (15 Regexes)', en: 'JS Endpoint Extraction (15 Regexes)' },
    workload: '200 KB JS bundle',
    pythonMs: 117.67,
    nativeMs: 8.3,
    speedup: 14.2,
    speedupLabel: '14.2×',
    parityNote: { id: '−93% wall time, deterministic order', en: '−93% wall time, deterministic order' },
  },
  {
    id: 'dirty-200k',
    category: 'hardening',
    engine: 'Rust',
    name: { id: 'Dirty Corpus Secret Scan (>30 Secrets)', en: 'Dirty Corpus Secret Scan (>30 Secrets)' },
    workload: '200 KB dirty corpus',
    pythonMs: 12.88,
    nativeMs: 1.15,
    speedup: 11.2,
    speedupLabel: '11.2×',
    parityNote: { id: '−91% wall time, catch_unwind active', en: '−91% wall time, catch_unwind active' },
  },
  {
    id: 'rfc3986-10k',
    category: 'hardening',
    engine: 'Rust',
    name: { id: 'RFC 3986 Batch URL Canonicalizer', en: 'RFC 3986 Batch URL Canonicalizer' },
    workload: '10,000 URLs RFC 3986',
    pythonMs: 200.2,
    nativeMs: 20.5,
    speedup: 9.8,
    speedupLabel: '9.8×',
    parityNote: { id: '−90% wall time, 1:1 RFC 3986 parity', en: '−90% wall time, 1:1 RFC 3986 parity' },
  },
  {
    id: 'orjson-dumps',
    category: 'hardening',
    engine: 'orjson',
    name: { id: 'JSON Serialization (core.state.jsonio)', en: 'JSON Serialization (core.state.jsonio)' },
    workload: '15× pack 300 structs',
    pythonMs: 21.65,
    nativeMs: 2.35,
    speedup: 9.21,
    speedupLabel: '9.2× (−89%)',
    parityNote: { id: 'Auto-fallback stdlib json', en: 'Auto-fallback to stdlib json' },
  },
]

export interface ModePerformanceRow {
  mode: string
  flag: string
  avgTime: string
  peakRps: number
  avgRps: number
  memoryMb: number
  cpuPct: number
}

export const MODE_PERFORMANCE: ModePerformanceRow[] = [
  { mode: 'Recon Light', flag: '--recon-light', avgTime: '1–3 min', peakRps: 200, avgRps: 120, memoryMb: 150, cpuPct: 25 },
  { mode: 'Recon', flag: '--recon', avgTime: '3–8 min', peakRps: 180, avgRps: 100, memoryMb: 250, cpuPct: 35 },
  { mode: 'App Analysis', flag: '--app', avgTime: '5–12 min', peakRps: 150, avgRps: 80, memoryMb: 400, cpuPct: 45 },
  { mode: 'Assault', flag: '--assault', avgTime: '10–20 min', peakRps: 120, avgRps: 60, memoryMb: 500, cpuPct: 55 },
  { mode: 'Full Pipeline', flag: '--full', avgTime: '15–30 min', peakRps: 100, avgRps: 50, memoryMb: 600, cpuPct: 60 },
  { mode: 'Poisoning', flag: '--poisoning', avgTime: '10–25 min', peakRps: 80, avgRps: 40, memoryMb: 800, cpuPct: 65 },
  { mode: 'Full + Turbo', flag: '--full --turbo', avgTime: '5–12 min', peakRps: 350, avgRps: 200, memoryMb: 1200, cpuPct: 85 },
]

export const RATE_LIMIT_CURVE: { time: string; rps: number; phase: 'ramp' | 'steady' | 'hit429' | 'backoff' | 'recover'; note: BilingualText }[] = [
  { time: '0s', rps: 20, phase: 'ramp', note: { id: 'Inisialisasi koneksi HTTP/2 & warm-up', en: 'HTTP/2 pool init & warm-up' } },
  { time: '10s', rps: 70, phase: 'ramp', note: { id: 'Ramp-up konkurensi asinkron', en: 'Async concurrency ramp-up' } },
  { time: '20s', rps: 140, phase: 'ramp', note: { id: 'Multiplexing stream aktif', en: 'Active stream multiplexing' } },
  { time: '30s', rps: 180, phase: 'steady', note: { id: 'Steady state ~180 RPS', en: 'Steady state ~180 RPS' } },
  { time: '40s', rps: 180, phase: 'steady', note: { id: 'Latensi target stabil', en: 'Target latency stable' } },
  { time: '50s', rps: 70, phase: 'hit429', note: { id: 'HTTP 429 Hit → 50% drop instan + jitter', en: 'HTTP 429 Hit → instant 50% drop + jitter' } },
  { time: '60s', rps: 40, phase: 'backoff', note: { id: 'Exponential backoff (2s→4s→8s, cap 60s)', en: 'Exponential backoff (2s→4s→8s, 60s cap)' } },
  { time: '70s', rps: 60, phase: 'recover', note: { id: 'Jendela aman >30s → recovery bertahap', en: 'Safe window >30s → gradual recovery' } },
  { time: '80s', rps: 100, phase: 'recover', note: { id: 'Additive increase (+10–25% per jendela)', en: 'Additive increase (+10–25% per window)' } },
  { time: '90s', rps: 150, phase: 'recover', note: { id: 'Mendekati throughput optimal tanpa 429', en: 'Approaching optimal throughput without 429' } },
  { time: '100s', rps: 160, phase: 'steady', note: { id: 'Steady state baru bebas blokir WAF', en: 'New steady state free of WAF blocks' } },
]

export const MEMORY_PROFILE = [
  { component: 'Python 3.15 Runtime', idleMb: 30, activeMb: 50, peakMb: 80 },
  { component: 'httpx / curl_cffi Pool', idleMb: 20, activeMb: 80, peakMb: 150 },
  { component: 'Playwright SharedPool', idleMb: 0, activeMb: 200, peakMb: 400 },
  { component: 'Go verdamt-engine UDS', idleMb: 0, activeMb: 50, peakMb: 100 },
  { component: 'Textual + Rich TUI', idleMb: 10, activeMb: 20, peakMb: 30 },
  { component: 'Findings & State Store', idleMb: 1, activeMb: 10, peakMb: 50 },
]

export const FALLBACK_VS_GO = [
  { task: 'Subdomain Enum', py: 'SubdomainFinder (~15s)', go: 'subfinder (~3s)', speedup: '5×', coverage: '~70% fallback' },
  { task: 'HTTP Probing', py: 'HTTPProber (~8s/100)', go: 'httpx-go (~2s/100)', speedup: '4×', coverage: '~85% tech detect' },
  { task: 'Deep Crawling', py: 'DeepCrawler (~20s)', go: 'katana (~6s)', speedup: '3×', coverage: '~75% dynamic JS' },
  { task: 'Template Scan', py: 'AsyncVulnEngine (~30s)', go: 'nuclei (~10s)', speedup: '3×', coverage: 'AST vs async regex' },
  { task: 'XSS Scan', py: 'Internal XSS (~15s)', go: 'dalfox (~5s)', speedup: '3×', coverage: 'Comparable + DOM' },
  { task: 'URL Archive', py: 'WaybackCollector (~10s)', go: 'gau (~4s)', speedup: '2.5×', coverage: '~60% (no OTX/URLScan)' },
]

export const PROFILE_COMPARISON = [
  { aspect: { id: 'Request Jitter', en: 'Request Jitter' }, normal: 'None', stealth: '0.5 – 2.0s random', turbo: 'None' },
  { aspect: { id: 'Header Rotation', en: 'Header Rotation' }, normal: 'Coherent UA', stealth: 'Rotating UA + Camouflage', turbo: 'Fixed UA' },
  { aspect: { id: 'Concurrency', en: 'Concurrency' }, normal: '100', stealth: '3 – 25', turbo: '200+' },
  { aspect: { id: 'Avg RPS', en: 'Avg RPS' }, normal: '~80 RPS', stealth: '~15 RPS', turbo: '~300 RPS' },
  { aspect: { id: 'WAF Detection Risk', en: 'WAF Detection Risk' }, normal: 'Medium', stealth: 'Low', turbo: 'High' },
  { aspect: { id: 'Full Scan Time', en: 'Full Scan Time' }, normal: '~20 min', stealth: '~60 min', turbo: '~8 min' },
  { aspect: { id: 'Memory (RSS)', en: 'Memory (RSS)' }, normal: '~600 MB', stealth: '~400 MB', turbo: '~1.2 GB' },
]

export const HONEST_ENGINEERING_NOTES: { tag: string; title: BilingualText; body: BilingualText }[] = [
  {
    tag: 'BENCHMARKS §14.2',
    title: {
      id: 'Mengapa SNIP_RS_AHO Default OFF (0.217 ms vs 0.603 ms)',
      en: 'Why SNIP_RS_AHO Defaults OFF (0.217 ms vs 0.603 ms)',
    },
    body: {
      id: 'Pengukuran empiris membuktikan crate regex 1.13 sudah memakai internal SIMD Teddy / memmem prefilter. Menambah pass Aho-Corasick case-insensitive di depan 13 pola justru menambah ~0.38 ms overhead pada 200 KB HTML bersih (2.8× lebih lambat). Keputusan berbasis bukti: default OFF, tetap tersedia via SNIP_RS_AHO=1 bila rule tumbuh ke ratusan.',
      en: 'Empirical profiling proved Rust regex 1.13 already runs internal SIMD Teddy / memmem literal prefilters. Prepending an external case-insensitive Aho-Corasick pass added ~0.38 ms overhead on clean 200 KB HTML (2.8× slower). Evidence-based choice: default OFF, opt-in via SNIP_RS_AHO=1 for future multi-hundred rule sets.',
    },
  },
  {
    tag: 'BENCHMARKS §12.1',
    title: {
      id: 'Lantai Marshalling PyO3 (±0.3–0.4 µs/string)',
      en: 'PyO3 String-Boundary Marshalling Floor (±0.3–0.4 µs/string)',
    },
    body: {
      id: 'Untuk fungsi string mikro per-item (mutate_payloads, param_score), mirror Python sudah C-level sehingga Rust memberi 1.2–2.8× (bukan 10×). Rust bersinar 10×–59.9× ketika data besar (puluhan KB–MB) masuk sekali dan diproses penuh di sisi Rust — prinsip desain utama Tri-Engine.',
      en: 'For per-item micro-string helpers (mutate_payloads, param_score), Python mirrors already execute at C-speed, so Rust yields 1.2–2.8× rather than 10×. Rust achieves 10×–59.9× when large buffers (tens of KB–MB) cross the FFI boundary once and stay inside Rust.',
    },
  },
  {
    tag: 'BENCHMARKS §13',
    title: {
      id: 'Netralitas Budget Mode 3 M3 (591 = 591 Request, 0 FP SSRF)',
      en: 'Mode 3 M3 Budget Neutrality (591 = 591 Requests, 0 SSRF FPs)',
    },
    body: {
      id: 'Benchmark interleaved A/B pada 30 pasangan param menunjukkan request identik persis (591 = 591, rasio waktu median B/A ≈ 0.973), namun menghilangkan 6 false-positive SSRF massal dan membuktikan 6 IDOR dua-objek nyata yang sebelumnya gagal terdeteksi.',
      en: 'Interleaved A/B benchmarking across 30 param pairs proved exact request-budget neutrality (591 = 591, median B/A time ratio ≈ 0.973) while eliminating 6 mass SSRF false positives and confirming 6 real two-object IDOR findings.',
    },
  },
]
