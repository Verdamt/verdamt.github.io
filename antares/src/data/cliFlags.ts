import type { BilingualText } from '../i18n/translations'

export interface CliFlagDef {
  flag: string
  alias?: string
  category: 'Performance & Pipeline' | 'OPSEC & Proxy' | 'Scope & Guardrails' | 'Auth & RBAC' | 'Focus Modules' | 'TUI, Replay & Diagnostics'
  defaultVal: string
  modes: string
  desc: BilingualText
}

export const CLI_FLAGS: CliFlagDef[] = [
  { flag: '--pipeline <name>', category: 'Performance & Pipeline', defaultVal: 'auto', modes: '1–5', desc: { id: 'Sumbu 1: pilih fase kerja eksplisit (recon | app | assault | poison | full).', en: 'Axis 1: explicitly select execution pipeline (recon | app | assault | poison | full).' } },
  { flag: '--risk <level>', category: 'Performance & Pipeline', defaultVal: 'auto', modes: '1–7', desc: { id: 'Sumbu 2: tingkat agresivitas (passive | active | writes; alias low/medium/high).', en: 'Axis 2: aggressiveness tolerance (passive | active | writes; aliases low/medium/high).' } },
  { flag: '--stealth', alias: '-s', category: 'Performance & Pipeline', defaultVal: 'off', modes: '1–7', desc: { id: 'Ghost Mode: jitter acak 0.5–3s, CamouflageBrowser warm-up, konkurensi rendah.', en: 'Ghost Mode: random 0.5–3s jitter, CamouflageBrowser warm-up, low concurrency.' } },
  { flag: '--turbo', alias: '-t', category: 'Performance & Pipeline', defaultVal: 'off', modes: '1–7', desc: { id: 'Throughput maksimal: 50 vuln threads, matikan delay pacing, konkurensi tinggi.', en: 'Maximum throughput: 50 vuln threads, disables pacing delays, high concurrency.' } },
  { flag: '--max-requests <N>', category: 'Performance & Pipeline', defaultVal: '30000', modes: '1–7', desc: { id: 'Hard cap total request HTTP (termasuk debit & refund tool eksternal).', en: 'Hard cap on total HTTP requests (including external tool debits & refunds).' } },
  { flag: '--max-time <sec>', category: 'Performance & Pipeline', defaultVal: 'unlimited', modes: '1–7', desc: { id: 'Anggaran waktu global; hasil parsial & .state tetap disimpan saat habis.', en: 'Global wall-clock budget; partial findings & .state are salvaged on expiry.' } },
  { flag: '--max-concurrency <N>', category: 'Performance & Pipeline', defaultVal: '100', modes: '1–7', desc: { id: 'Batas semaphore koneksi asinkron paralel AsyncNetworkEngine.', en: 'Parallel async connection semaphore cap in AsyncNetworkEngine.' } },
  { flag: '--depth <light|full>', category: 'Performance & Pipeline', defaultVal: 'full', modes: '1, 5', desc: { id: 'Kedalaman Recon: light (<60s baseline) atau full (arsip, dork, JS scan).', en: 'Recon depth: light (<60s baseline) or full (archives, dorking, JS scan).' } },
  { flag: '--resume <path>', alias: '-r', category: 'Performance & Pipeline', defaultVal: 'none', modes: '2–5', desc: { id: 'Lanjutkan scan terputus dari checkpoint .state (mendukung kompresi Zstd).', en: 'Resume interrupted scans from .state checkpoints (transparent Zstd support).' } },
  { flag: '--target-list <file>', alias: '-l', category: 'Performance & Pipeline', defaultVal: 'none', modes: '1–7', desc: { id: 'Batch scan multi-target berurutan (host, URL, atau CIDR maks 256 IP).', en: 'Sequential multi-target batch scan from file (hosts, URLs, or bounded CIDRs).' } },
  { flag: '--config <toml|json>', category: 'Performance & Pipeline', defaultVal: 'none', modes: '1–7', desc: { id: 'Muat profil engagement TOML/JSON; flag CLI eksplisit tetap menang.', en: 'Load TOML/JSON engagement profile; explicit CLI flags always override.' } },
  { flag: '--openapi <src>', category: 'Performance & Pipeline', defaultVal: 'none', modes: '2–5', desc: { id: 'Impor spesifikasi OpenAPI/Swagger (JSON/YAML) atau Postman sebagai seed.', en: 'Explicitly ingest OpenAPI/Swagger (JSON/YAML) or Postman specs as scan seeds.' } },

  { flag: '--proxy <url>', alias: '-p', category: 'OPSEC & Proxy', defaultVal: 'direct', modes: '1–7', desc: { id: 'Fail-closed proxy egress (socks5h://, socks5://, socks4a://, http://, https://).', en: 'Fail-closed proxy egress (socks5h://, socks5://, socks4a://, http://, https://).' } },
  { flag: '--proxy-list / --proxy-rotate', category: 'OPSEC & Proxy', defaultVal: 'none', modes: '1–7', desc: { id: 'Rotasi pool proxy otomatis setiap N request + dead-proxy tracking.', en: 'Automatic rotating proxy pool every N requests + dead-proxy tracking.' } },
  { flag: '--strict-doh', category: 'OPSEC & Proxy', defaultVal: 'False', modes: '1–7', desc: { id: 'Paksa seluruh DNS via DoH (Cloudflare/Google/Quad9), 0 fallback DNS OS lokal.', en: 'Forces all DNS through DoH (Cloudflare/Google/Quad9) with zero local OS fallback.' } },
  { flag: '--impersonate <browser>', alias: '-i', category: 'OPSEC & Proxy', defaultVal: 'auto', modes: '1–7', desc: { id: 'Penyamaran TLS JA3/JA4 curl_cffi (chrome, safari, firefox, edge, tor).', en: 'curl_cffi JA3/JA4 TLS fingerprint impersonation (chrome, safari, firefox, edge, tor).' } },
  { flag: '--opsec-verify', category: 'OPSEC & Proxy', defaultVal: 'exit', modes: 'Diag', desc: { id: 'Cek kebocoran IP publik, DNS leak, Firefox WebRTC, & kesehatan proxy.', en: 'Audits public IP leak, DNS leak, Firefox WebRTC, & proxy reachability.' } },
  { flag: '--no-proxy', category: 'OPSEC & Proxy', defaultVal: 'False', modes: '1–7', desc: { id: 'Abaikan env VERDAMT_PROXY/HTTP_PROXY & Auto-Tor; paksa koneksi direct.', en: 'Ignores VERDAMT_PROXY/HTTP_PROXY & Auto-Tor; forces direct connections.' } },

  { flag: '--allowed-hosts <H1,H2>', category: 'Scope & Guardrails', defaultVal: 'target', modes: '1–7', desc: { id: 'Whitelist eksplisit domain/IP terotorisasi di ScopeGuard.', en: 'Explicitly whitelisted authorized domains/IPs enforced by ScopeGuard.' } },
  { flag: '--allowed-ports <p1,p2>', category: 'Scope & Guardrails', defaultVal: '80,443', modes: '1–7', desc: { id: 'Kunci port TCP sah; jika tak diset, port web terbuka naabu otomatis diotorisasi.', en: 'Lock permitted TCP ports; otherwise open web ports from naabu auto-authorize.' } },
  { flag: '--ports <spec> / --no-port-scan', category: 'Scope & Guardrails', defaultVal: 'top-100', modes: '1–7', desc: { id: 'Cakupan port Phase 0 naabu (top-100, top-1000, full, range) atau matikan.', en: 'Phase 0 naabu port scope (top-100, top-1000, full, range) or disable.' } },
  { flag: '--passive', category: 'Scope & Guardrails', defaultVal: 'False', modes: '1, 6', desc: { id: 'Batasi metode aman (GET/HEAD/OPTIONS) & blokir mode aktif 2–5, 7.', en: 'Restricts to safe methods (GET/HEAD/OPTIONS) & blocks active modes 2–5, 7.' } },
  { flag: '--dry-run', category: 'Scope & Guardrails', defaultVal: 'False', modes: '1–7', desc: { id: 'Validasi policy, scope & payload tanpa mengirim paket fisik ke jaringan target.', en: 'Validates policy, scope & payloads without transmitting packets to the target.' } },
  { flag: '--authorize-internal', category: 'Scope & Guardrails', defaultVal: 'False', modes: '3–5', desc: { id: 'Buka guardrail SSRF lab (localhost & 169.254.169.254). Default OFF.', en: 'Unlocks lab SSRF canaries (localhost & 169.254.169.254). Default OFF.' } },

  { flag: '--bearer / --bearer-file', category: 'Auth & RBAC', defaultVal: 'none', modes: '2–5, 7', desc: { id: 'Kredensial Role-1; dukung env:VAR & file:PATH agar tak bocor di ps aux.', en: 'Role-1 Bearer token; supports env:VAR & file:PATH to avoid ps aux / history leaks.' } },
  { flag: '--bearer2 / --cookie2', category: 'Auth & RBAC', defaultVal: 'none', modes: '3–5', desc: { id: 'Kredensial Role-2 (identitas pembanding) untuk pembuktian IDOR/BOLA.', en: 'Role-2 secondary credentials for cross-account IDOR/BOLA proof.' } },
  { flag: '--auth-profile <spec|json>', category: 'Auth & RBAC', defaultVal: 'none', modes: '2–5', desc: { id: 'Profil multi-role RBAC kompleks dari file JSON atau role:token.', en: 'Complex multi-role RBAC profiles from JSON file or role:token syntax.' } },
  { flag: '-H / -H2 "K: V"', category: 'Auth & RBAC', defaultVal: 'none', modes: '2–5', desc: { id: 'Header HTTP kustom untuk Role-1 (-H) dan Role-2 (-H2).', en: 'Custom HTTP headers injected for Role-1 (-H) and Role-2 (-H2).' } },

  { flag: '--jwt', alias: '-j', category: 'Focus Modules', defaultVal: 'auto', modes: '3–5', desc: { id: 'Focus Mode: audit JWT (alg:none, weak secret, kid injection).', en: 'Focus Mode: JWT auditing (alg:none, weak secrets, kid injection).' } },
  { flag: '--idor', alias: '-id', category: 'Focus Modules', defaultVal: 'auto', modes: '3–5', desc: { id: 'Focus Mode: IDOR dua-objek & validasi lintas identitas Role-2.', en: 'Focus Mode: two-object IDOR & Role-2 cross-identity authorization proof.' } },
  { flag: '--crlf / --host-inject', alias: '-c / -hi', category: 'Focus Modules', defaultVal: 'auto', modes: '3–5', desc: { id: 'Focus Mode: injeksi CRLF (%0d%0a) atau Host Header poisoning.', en: 'Focus Mode: CRLF (%0d%0a) response splitting or Host Header poisoning.' } },
  { flag: '--stored-xss / --all-focus', alias: '-x / -a', category: 'Focus Modules', defaultVal: 'auto', modes: '3–5', desc: { id: 'Focus Mode Stored XSS (butuh POST/writes) atau aktifkan kelima fokus sekaligus.', en: 'Stored XSS focus (requires POST/writes) or enable all 5 focus modules at once.' } },
  { flag: '--with-nuclei', category: 'Focus Modules', defaultVal: 'auto 3–5', modes: '3–5, 7', desc: { id: 'Pertahankan Nuclei v3 tetap menyala saat Focus Mode aktif.', en: 'Keeps Nuclei v3 enabled alongside Focus Mode flags.' } },

  { flag: '--tui <textual|classic>', category: 'TUI, Replay & Diagnostics', defaultVal: 'textual', modes: '1–7', desc: { id: 'Hybrid Textual Cockpit 30 FPS atau fallback Rich Live klasik.', en: '30 FPS Hybrid Textual Cockpit or classic Rich Live fallback.' } },
  { flag: '--theme <name>', category: 'TUI, Replay & Diagnostics', defaultVal: 'zen', modes: '1–7', desc: { id: 'Tema WCAG-AA Cockpit: zen (default) atau antares (switch live via T; Zen Focus via Z).', en: 'WCAG-AA Cockpit theme: zen (default) or antares (live switch via T; Zen Focus via Z).' } },
  { flag: '--inspect-run <id> [--graph|--delta|--chains|--compare]', category: 'TUI, Replay & Diagnostics', defaultVal: 'none', modes: 'Post', desc: { id: 'Inspeksi SQLite v3 Asset Graph, delta permukaan lintas-run, atau kandidat attack-path (--json).', en: 'Inspect SQLite v3 Asset Graph, cross-run surface deltas, or attack-path chains (--json).' } },
  { flag: '--no-hold', category: 'TUI, Replay & Diagnostics', defaultVal: 'False', modes: '1–7', desc: { id: 'Langsung keluar saat scan selesai (cocok untuk CI/CD non-interaktif).', en: 'Exits immediately on scan completion (ideal for non-interactive CI/CD).' } },
  { flag: '--replay <path> [--replay-id]', category: 'TUI, Replay & Diagnostics', defaultVal: 'none', modes: 'Post', desc: { id: 'Putar ulang temuan (.state/SARIF/JSONL) → STILL_VULNERABLE / REMEDIATED.', en: 'Re-tests recorded findings (.state/SARIF/JSONL) → STILL_VULNERABLE / REMEDIATED.' } },
  { flag: '--doctor [--json]', category: 'TUI, Replay & Diagnostics', defaultVal: 'exit', modes: 'Diag', desc: { id: 'Audit kesiapan Python 3.15+, Tri-Engine, Chromium, 10 Go tools & wordlists.', en: 'Zero-network readiness audit of Python 3.15+, Tri-Engine, Chromium, 10 Go tools & wordlists.' } },
  { flag: '--list-plugins / --plugins-dir', category: 'TUI, Replay & Diagnostics', defaultVal: 'custom/', modes: '3–5', desc: { id: 'Daftar plugin BasePlugin aktif/nonaktif atau override folder plugin.', en: 'Lists active/disabled BasePlugin modules or overrides the plugin directory.' } },
]

export interface CliPreset {
  id: string
  label: BilingualText
  desc: BilingualText
  config: {
    target: string
    mode: 1 | 2 | 3 | 4 | 5 | 6 | 7
    pacing: 'balanced' | 'stealth' | 'turbo'
    impersonate: '' | 'chrome' | 'safari' | 'firefox' | 'tor'
    useTor: boolean
    strictDoh: boolean
    passive: boolean
    dryRun: boolean
    authorizeInternal: boolean
    bearer1: boolean
    bearer2: boolean
    focus: { jwt: boolean; idor: boolean; crlf: boolean; host: boolean; storedXss: boolean }
    withNuclei: boolean
    maxRequests: string
    maxTime: string
    theme: 'zen' | 'antares'
    noHold: boolean
  }
}

export const CLI_PRESETS: CliPreset[] = [
  {
    id: 'bug-bounty',
    label: { id: 'Bug Bounty Full (Stealth + Chrome TLS)', en: 'Bug Bounty Full (Stealth + Chrome TLS)' },
    desc: { id: 'Mode 5 end-to-end dengan TLS impersonation Chrome, Tor SOCKS5h & Strict DoH', en: 'End-to-end Mode 5 with Chrome TLS spoofing, Tor SOCKS5h & Strict DoH' },
    config: {
      target: 'app.example', mode: 5, pacing: 'stealth', impersonate: 'chrome', useTor: true, strictDoh: true,
      passive: false, dryRun: false, authorizeInternal: false, bearer1: false, bearer2: false,
      focus: { jwt: false, idor: false, crlf: false, host: false, storedXss: false }, withNuclei: false,
      maxRequests: '15000', maxTime: '1800', theme: 'antares', noHold: false,
    },
  },
  {
    id: 'dual-idor',
    label: { id: 'Dual-Role IDOR & JWT Audit', en: 'Dual-Role IDOR & JWT Audit' },
    desc: { id: 'Mode 3 focus audit lintas akun Role-1 vs Role-2 pakai env: secrets aman', en: 'Mode 3 cross-account Role-1 vs Role-2 focus audit using safe env: secrets' },
    config: {
      target: 'api.app.example', mode: 3, pacing: 'balanced', impersonate: 'chrome', useTor: false, strictDoh: false,
      passive: false, dryRun: false, authorizeInternal: false, bearer1: true, bearer2: true,
      focus: { jwt: true, idor: true, crlf: false, host: false, storedXss: false }, withNuclei: true,
      maxRequests: '5000', maxTime: '600', theme: 'zen', noHold: false,
    },
  },
  {
    id: 'cicd-passive',
    label: { id: 'CI/CD DevSecOps Passive Gate', en: 'CI/CD DevSecOps Passive Gate' },
    desc: { id: 'Mode 6 Recon Light non-invasif (<60s), --passive, --no-hold untuk pipeline CI', en: 'Non-invasive Mode 6 Recon Light (<60s), --passive, --no-hold for CI pipelines' },
    config: {
      target: 'staging.app.example', mode: 6, pacing: 'balanced', impersonate: '', useTor: false, strictDoh: false,
      passive: true, dryRun: false, authorizeInternal: false, bearer1: false, bearer2: false,
      focus: { jwt: false, idor: false, crlf: false, host: false, storedXss: false }, withNuclei: false,
      maxRequests: '1000', maxTime: '120', theme: 'zen', noHold: true,
    },
  },
  {
    id: 'corp-dryrun',
    label: { id: 'Corporate RoE Dry-Run Check', en: 'Corporate RoE Dry-Run Check' },
    desc: { id: 'Validasi scope & policy Mode 5 tanpa mengirim satu pun paket jaringan', en: 'Validate Mode 5 scope & policy without transmitting a single packet' },
    config: {
      target: 'portal.corp.example', mode: 5, pacing: 'balanced', impersonate: 'firefox', useTor: false, strictDoh: false,
      passive: false, dryRun: true, authorizeInternal: false, bearer1: true, bearer2: false,
      focus: { jwt: false, idor: false, crlf: false, host: false, storedXss: false }, withNuclei: false,
      maxRequests: '3000', maxTime: '900', theme: 'zen', noHold: true,
    },
  },
  {
    id: 'lab-poison',
    label: { id: 'Authorized Lab Poisoning (Turbo)', en: 'Authorized Lab Poisoning (Turbo)' },
    desc: { id: 'Mode 4 wave-loop dengan --turbo, --authorize-internal & Stored XSS aktif', en: 'Mode 4 wave-loop with --turbo, --authorize-internal & Stored XSS enabled' },
    config: {
      target: 'http://lab.local:8080', mode: 4, pacing: 'turbo', impersonate: '', useTor: false, strictDoh: false,
      passive: false, dryRun: false, authorizeInternal: true, bearer1: true, bearer2: false,
      focus: { jwt: false, idor: false, crlf: false, host: true, storedXss: true }, withNuclei: true,
      maxRequests: '30000', maxTime: '900', theme: 'antares', noHold: false,
    },
  },
]
