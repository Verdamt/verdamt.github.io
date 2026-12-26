import type { BilingualText } from '../i18n/translations'

export interface PipelineStage {
  name: string
  conditional?: 'waf' | 'corpus'
  parallel?: boolean
  detail: BilingualText
}

export interface ScanModeSpec {
  id: number
  cliFlag: string
  shortcut: string
  pipelineKey: string
  name: BilingualText
  defaultRisk: 'passive' | 'active' | 'writes'
  passiveAllowed: boolean
  avgDuration: string
  peakRps: string
  memoryRss: string
  tagline: BilingualText
  stages: PipelineStage[]
  keyModules: string[]
  boundaries: BilingualText
}

export const SCAN_MODES: ScanModeSpec[] = [
  {
    id: 1,
    cliFlag: '--recon',
    shortcut: 'snipe 1',
    pipelineKey: 'recon',
    name: { id: 'Passive Recon & Intel', en: 'Passive Recon & Intel' },
    defaultRisk: 'active',
    passiveAllowed: true,
    avgDuration: '~3–8 min',
    peakRps: '~180 RPS',
    memoryRss: '~250 MB',
    tagline: {
      id: 'Pengumpulan intelijen arsip historis, mining rahasia bundel JavaScript, dorking, cek subdomain takeover, dan audit baseline keamanan.',
      en: 'Historical archive mining, JavaScript bundle secret/endpoint extraction, dorking, subdomain takeover checks, and security header baselines.',
    },
    stages: [
      { name: 'Phase 0: Surface', detail: { id: 'Subfinder + Naabu port scan + HTTPX probing', en: 'Subfinder + Naabu port scan + HTTPX probing' } },
      { name: 'GAU ∥ Wayback ∥ Dork', parallel: true, detail: { id: 'Mining arsip historis & ekspor query dork', en: 'Historical archive mining & dork export' } },
      { name: 'Takeover ∥ JSScanner', parallel: true, detail: { id: 'CNAME takeover + Go js_fetch_scan 0-copy', en: 'CNAME takeover + Go zero-copy js_fetch_scan' } },
      { name: 'Baseline Audit', detail: { id: 'Config (.env/.git), Security Headers, CORS & PHP advisories', en: 'Config (.env/.git), Security Headers, CORS & PHP advisories' } },
      { name: 'Go Probe Validation', detail: { id: 'Validasi status HTTP konkret (chunk 250 URL/IPC)', en: 'Concrete HTTP status validation (250 URL/IPC chunks)' } },
    ],
    keyModules: ['subfinder', 'gau', 'waybackurls', 'JSScanner', 'GoogleDorker', 'TakeoverChecker', 'PHP Advisories'],
    boundaries: {
      id: 'Pasif + arsip & baseline saja. Tanpa active crawl, tanpa param bruteforce, tanpa payload injeksi. Kompatibel penuh dengan --passive.',
      en: 'Passive archives & security baselines only. No active crawling, no param bruteforcing, no injection payloads. Fully compatible with --passive.',
    },
  },
  {
    id: 2,
    cliFlag: '--app',
    shortcut: 'snipe 2',
    pipelineKey: 'app',
    name: { id: 'App Analysis & SPA Audit', en: 'App Analysis & SPA Audit' },
    defaultRisk: 'active',
    passiveAllowed: false,
    avgDuration: '~5–12 min',
    peakRps: '~150 RPS',
    memoryRss: '~400 MB',
    tagline: {
      id: 'Pemetaan aplikasi mendalam via DeepCrawler (SimHash 37.84×), ingestion OpenAPI/GraphQL, Arjun param discovery, dan 10 modul Playwright Chromium.',
      en: 'Deep application mapping via DeepCrawler (37.84× SimHash), OpenAPI/GraphQL spec ingestion, Arjun param discovery, and the 10-module Playwright Chromium suite.',
    },
    stages: [
      { name: 'WAF / Origin Hunt', conditional: 'waf', detail: { id: '17 metode OSINT + SSL SHA-256 bila WAF terdeteksi', en: '17 OSINT methods + SSL SHA-256 when WAF detected' } },
      { name: 'OpenAPI / Swagger', detail: { id: 'Auto-probe 13 path spec JSON/YAML lintas host', en: 'Auto-probes 13 JSON/YAML spec paths across hosts' } },
      { name: 'DeepCrawler ∥ SPA', parallel: true, detail: { id: 'DeepCrawler + BrowserRecon + SPACrawler + Common Discovery', en: 'DeepCrawler + BrowserRecon + SPACrawler + Common Discovery' } },
      { name: 'Param Discovery', detail: { id: 'ParamExtractor + AsyncParamBruteforcer (Arjun + Go fuzz_batch)', en: 'ParamExtractor + AsyncParamBruteforcer (Arjun + Go fuzz_batch)' } },
      { name: 'Playwright 10-Suite ∥ API', parallel: true, detail: { id: 'DOM XSS, CSRF, CORS, PostMessage, Proto Pollution, OAuth, WS, GraphQL, AuthTester', en: 'DOM XSS, CSRF, CORS, PostMessage, Proto Pollution, OAuth, WS, GraphQL, AuthTester' } },
    ],
    keyModules: ['DeepCrawler', 'BrowserRecon', 'SPACrawler', 'OpenAPIParser', 'Arjun', 'DOMXSSScanner', 'GraphQLProfiler', 'AuthTester', 'Playwright 10-Suite'],
    boundaries: {
      id: 'TIDAK menjalankan Katana berat, arsip GAU/Wayback, atau payload eksploitasi server-side — fokus murni pada peta aplikasi & kerentanan client-side/API.',
      en: 'Does NOT run heavy Katana crawling, archive scraping, or server-side exploitation payloads — focused strictly on app mapping & client-side/API auditing.',
    },
  },
  {
    id: 3,
    cliFlag: '--assault',
    shortcut: 'snipe 3',
    pipelineKey: 'assault',
    name: { id: 'Directed Vuln Assault', en: 'Directed Vuln Assault' },
    defaultRisk: 'active',
    passiveAllowed: false,
    avgDuration: '~10–20 min',
    peakRps: '~120 RPS',
    memoryRss: '~500 MB',
    tagline: {
      id: 'Serangan terarah berbasis Param Triage (Rust param_score) + Directed Salvo (AsyncVulnEngine), Nuclei v3 (+ Pass-2 DAST), DalFox, OOB, dan fokus modul web.',
      en: 'Param-directed vulnerability assault powered by Rust param_score triage, AsyncVulnEngine Directed Salvo, Nuclei v3 (+ Pass-2 DAST), DalFox, OOB, and focused web modules.',
    },
    stages: [
      { name: 'Auto-Recon → Katana → Auto-App', conditional: 'corpus', detail: { id: 'Auto-enrich resmi hanya bila korpus URL/param masih kosong', en: 'Official auto-enrich only when URL/param corpus is empty' } },
      { name: 'WAF / Origin Hunt', conditional: 'waf', detail: { id: 'Passthrough Origin IP + header Host mapping vhost-safe', en: 'Vhost-safe Origin IP passthrough + Host header mapping' } },
      { name: 'Param Triage & Salvo', parallel: true, detail: { id: 'AsyncVulnEngine 12 cek + Nuclei v3 (-dast) + DalFox + OOB', en: 'AsyncVulnEngine 12 checks + Nuclei v3 (-dast) + DalFox + OOB' } },
      { name: 'Focused Web Modules', parallel: true, detail: { id: 'JWT Hunter, Dual-Role IDOR, CRLF, Host Header, Custom Plugins', en: 'JWT Hunter, Dual-Role IDOR, CRLF, Host Header, Custom Plugins' } },
      { name: 'Phase 4 Verify Gate', detail: { id: 'Re-probe fail-closed verdamt.evidence/v1 + Blind SQLi (4.5)', en: 'Fail-closed verdamt.evidence/v1 re-probe + Blind SQLi (4.5)' } },
    ],
    keyModules: ['Katana', 'AsyncVulnEngine', 'Nuclei v3 + DAST', 'DalFox', 'OOBDetector', 'JWTHunter', 'IDOR', 'CRLF', 'HostHeader'],
    boundaries: {
      id: 'Default GET-only (allow_post=False). Probe SSRF internal terkunci kecuali --authorize-internal. Mendukung Focus Mode (-j, -id, -c, -hi) untuk audit bedah cepat.',
      en: 'Default GET-only (allow_post=False). Internal SSRF canaries stay locked unless --authorize-internal is set. Supports Focus Mode (-j, -id, -c, -hi) for surgical audits.',
    },
  },
  {
    id: 4,
    cliFlag: '--poisoning',
    shortcut: 'snipe 4',
    pipelineKey: 'poison',
    name: { id: 'Adaptive Wave Poisoning', en: 'Adaptive Wave Poisoning' },
    defaultRisk: 'writes',
    passiveAllowed: false,
    avgDuration: '~10–25 min',
    peakRps: '~80 RPS',
    memoryRss: '~800 MB',
    tagline: {
      id: 'Orkestrator event-driven multi-wave adaptif dengan self-feeding state: 3-request Web Cache Poisoning, HTTP Smuggling, ffuf brute, payload flood, POST-body & Blind XSS.',
      en: 'Event-driven adaptive multi-wave orchestrator with self-feeding state: 3-request Web Cache Poisoning, HTTP Smuggling, ffuf brute, payload flood, POST-body & Blind XSS.',
    },
    stages: [
      { name: 'WAF Bypass Pipeline', conditional: 'waf', detail: { id: 'Origin IP + 9 kategori bypass header untuk wave berikutnya', en: 'Origin IP + 9 bypass header categories fed into waves' } },
      { name: 'Katana Seed Crawl', conditional: 'corpus', detail: { id: 'Seed cepat bila korpus tipis (di luar jam wave)', en: 'Fast seeding when corpus is thin (outside wave clock)' } },
      { name: 'Block A: Discovery', parallel: true, detail: { id: 'Arjun ∥ ffuf brute ∥ 3-req Cache Poison ∥ Smuggling ∥ Conn Exhaust (CDN Guard)', en: 'Arjun ∥ ffuf brute ∥ 3-req Cache Poison ∥ Smuggling ∥ Conn Exhaust (CDN Guard)' } },
      { name: 'Block B/C/D Waves', parallel: true, detail: { id: 'OOB + Payload Flood + Assault (allow_post=True) + Blind XSS + Plugins', en: 'OOB + Payload Flood + Assault (allow_post=True) + Blind XSS + Plugins' } },
      { name: 'Convergence Stop', detail: { id: 'Berhenti dini otomatis bila 2 wave stagnan / semua host di balik WAF wall', en: 'Auto early-stop after 2 stagnant waves or when all hosts sit behind WAF walls' } },
    ],
    keyModules: ['CachePoison (3-req)', 'HTTP Smuggling', 'ffuf Flood', 'ConnectionExhaust', 'BlindSQLiExtractor', 'SSRFScanner', 'StoredXSS', 'BlindXSS'],
    boundaries: {
      id: 'Mode khusus --risk writes (allow_post=True). CDN Guard (_edge_shields_origin) melewati exhaust/smuggling bila edge CDN melindungi origin. Ekstraksi SQLi non-destruktif (dilarang DROP/DELETE).',
      en: 'Dedicated --risk writes mode (allow_post=True). CDN Guard (_edge_shields_origin) skips exhaust/smuggling behind CDN edges. Strictly non-destructive SQLi metadata extraction (no DROP/DELETE).',
    },
  },
  {
    id: 5,
    cliFlag: '--full',
    shortcut: 'snipe 5',
    pipelineKey: 'full',
    name: { id: 'Full Deduplicated Pipeline', en: 'Full Deduplicated Pipeline' },
    defaultRisk: 'writes',
    passiveAllowed: false,
    avgDuration: '~15–30 min',
    peakRps: '~100 RPS (350 --turbo)',
    memoryRss: '~600 MB (1.2 GB --turbo)',
    tagline: {
      id: 'Komposisi end-to-end 1 → WAF/Origin → Katana → 2 → 3 → 4 tanpa kerja ganda: validasi delta URL, zero duplicate Katana/Arjun/DOMXSS/OOB, dan checkpoint per-fase.',
      en: 'End-to-end composition 1 → WAF/Origin → Katana → 2 → 3 → 4 with zero duplicate work: delta URL validation, no repeated Katana/Arjun/DOMXSS/OOB, and per-phase checkpoints.',
    },
    stages: [
      { name: '1. Recon Intel', detail: { id: 'Validasi delta URL (already_validated) + checkpoint', en: 'Delta URL validation (already_validated) + checkpoint' } },
      { name: '1b. WAF / Origin Hunt', detail: { id: 'Dijalankan SEBELUM Katana & App agar seluruh fase downstream terbantu', en: 'Runs AHEAD of Katana & App so all downstream stages benefit' } },
      { name: '2. Katana + App', detail: { id: 'Seed corpus tunggal + arjun_scanned_sink + completed_flags', en: 'Single corpus seed + arjun_scanned_sink + completed_flags' } },
      { name: '3. Vuln Assault', detail: { id: 'skip_domxss otomatis + budget slice + prioritas URL temuan', en: 'Automatic skip_domxss + budget slicing + finding URL prioritization' } },
      { name: '4. Poison Waves + 5. Report', detail: { id: 'katana_done/oob_done + convergence stop → Verify → HTML/PDF/SARIF', en: 'katana_done/oob_done + convergence stop → Verify → HTML/PDF/SARIF' } },
    ],
    keyModules: ['All 1–4 Modules', 'already_validated Delta', 'WAF-Wall Short-Circuit', 'ProjectState (.state Zstd)', 'Phase 4.5 + ReportEngine'],
    boundaries: {
      id: 'Mengalokasikan budget --max-time secara proporsional antar tahap dengan salvage parsial otomatis saat timeout. Fase tidak pernah ditandai selesai bila budget request = 0.',
      en: 'Allocates --max-time proportionally across stages with automatic partial salvage on timeout. Never marks phase_done_* = True if skipped due to 0 remaining request budget.',
    },
  },
  {
    id: 6,
    cliFlag: '--recon-light',
    shortcut: 'snipe 6',
    pipelineKey: 'recon_light',
    name: { id: 'Fast Recon Light (<60s)', en: 'Fast Recon Light (<60s)' },
    defaultRisk: 'active',
    passiveAllowed: true,
    avgDuration: '~1–3 min (<60s core)',
    peakRps: '~200 RPS',
    memoryRss: '~150 MB',
    tagline: {
      id: 'Crawl link homepage cepat, validasi endpoint, dan audit baseline keamanan dasar tanpa tool eksternal — ideal untuk CI/CD dan VPS RAM 2 GB.',
      en: 'Fast homepage link crawl, endpoint validation, and core security baseline audit without external tools — ideal for CI/CD gates and 2 GB RAM VPS.',
    },
    stages: [
      { name: 'Phase 0: Surface', detail: { id: 'Resolusi host & probing HTTP/2 ringan', en: 'Host resolution & lightweight HTTP/2 probing' } },
      { name: 'Homepage Link Crawl', detail: { id: 'Ekstraksi tautan lxml + regex fallback', en: 'lxml link extraction + regex fallback' } },
      { name: 'Fast Validation', detail: { id: 'Validasi status HTTP URL in-scope', en: 'In-scope HTTP URL validation' } },
      { name: 'Baseline Checks', detail: { id: 'Headers, CORS, & sensitive config files', en: 'Headers, CORS, & sensitive config files' } },
    ],
    keyModules: ['Internal Link Crawler', 'ScopeGuard', 'Header/Config/CORS Baseline'],
    boundaries: {
      id: 'Zero external binary dependencies (tanpa GAU, Wayback, Dork, Takeover, JSScanner, Katana). Aman dipakai bersama --passive untuk pipeline CI/CD.',
      en: 'Zero external binary dependencies (no GAU, Wayback, Dork, Takeover, JSScanner, Katana). Safe with --passive for CI/CD pipelines.',
    },
  },
  {
    id: 7,
    cliFlag: '--nuclei',
    shortcut: 'snipe 7',
    pipelineKey: 'nuclei',
    name: { id: 'Nuclei v3 Template Engine', en: 'Nuclei v3 Template Engine' },
    defaultRisk: 'active',
    passiveAllowed: false,
    avgDuration: '~2–5 min',
    peakRps: '~150 RPS',
    memoryRss: '~220 MB',
    tagline: {
      id: 'Eksekusi Nuclei v3 murni ber-policy: tech-tag otomatis (58 mapping) + baseline tags (exposure/misconfig/kev), Pass-2 -dast, honeypot filter, dan auth config 0600.',
      en: 'Policy-governed pure Nuclei v3 execution: 58 auto tech-tag mappings + baseline tags (exposure/misconfig/kev), Pass-2 -dast, honeypot suppression, and 0600 temp auth configs.',
    },
    stages: [
      { name: 'Target Resolution', detail: { id: 'Ekstraksi live host & tech fingerprint dari Phase 0', en: 'Extract live hosts & tech fingerprints from Phase 0' } },
      { name: 'Pass 1: Tech & Baseline', detail: { id: 'Cap 40 URL host-fair, strip static assets, -hpd -shp -lna', en: 'Host-fair 40 URL cap, static asset filter, -hpd -shp -lna' } },
      { name: 'Pass 2: Auto -dast', detail: { id: 'Hingga 25 bentuk URL berparameter saat budget ≥ 400', en: 'Up to 25 parameterized URL shapes when budget ≥ 400' } },
      { name: 'JSONL v3 + Evidence', detail: { id: 'Ekstrak CVSS asli, CVE/CWE, curl teredaksi & verdamt.evidence/v1', en: 'Extracts native CVSS, CVE/CWE, redacted curl & verdamt.evidence/v1' } },
    ],
    keyModules: ['Nuclei v3', '58 Tech Tag Mappings', 'Honeypot Filter (-hpd -shp)', 'Auto -dast Pass 2', 'Exact Stats Debit (-sj)'],
    boundaries: {
      id: 'Diblokir keras pada --passive. Membutuhkan binary nuclei + nuclei -ut (template lokal nuclei-templates/ otomatis ikut dimuat).',
      en: 'Hard-blocked under --passive. Requires nuclei binary + nuclei -ut (repo-local nuclei-templates/ are automatically loaded alongside official templates).',
    },
  },
]
