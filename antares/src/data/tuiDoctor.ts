import type { BilingualText } from '../i18n/translations'

export interface SimulatedFinding {
  id: string
  severity: 'Critical' | 'High' | 'Medium' | 'Low'
  cvss: string
  title: string
  type: string
  url: string
  param: string
  confidence: 'confirmed' | 'suspected'
  verificationBadge: string
  impact: string
  curlPoc: string
  replayVerdict: 'STILL_VULNERABLE' | 'REMEDIATED'
  replayNote: BilingualText
}

export const SIMULATED_FINDINGS: SimulatedFinding[] = [
  {
    id: 'F-01',
    severity: 'High',
    cvss: '8.1',
    title: 'Cross-Account IDOR / BOLA on Invoice Export',
    type: 'idor',
    url: 'https://api.app.example/v2/invoices?invoice_id=1042',
    param: 'invoice_id',
    confidence: 'confirmed',
    verificationBadge: 'AuthZ Role-2 Proven',
    impact: 'Unauthorized disclosure of Role-2 billing record (diff_response=0.64)',
    curlPoc: "curl -sk -H 'Authorization: Bearer <redacted>' 'https://api.app.example/v2/invoices?invoice_id=1043'",
    replayVerdict: 'STILL_VULNERABLE',
    replayNote: {
      id: 'Replay ulang HTTP 200 (body_sha256 cocok 100%, milik Role-2 masih terekspos).',
      en: 'Re-probed HTTP 200 (exact body_sha256 match, Role-2 object still accessible).',
    },
  },
  {
    id: 'F-02',
    severity: 'High',
    cvss: '8.1',
    title: 'Web Cache Poisoning via Unkeyed X-Forwarded-Host',
    type: 'cache_poisoning',
    url: 'https://app.example/assets/bootstrap.js?cb=9f2a',
    param: 'X-Forwarded-Host',
    confidence: 'confirmed',
    verificationBadge: '3-Req Cache HIT',
    impact: 'Independent clean client received X-Cache: HIT containing attacker host',
    curlPoc: "curl -sk -H 'X-Forwarded-Host: canary.example' 'https://app.example/assets/bootstrap.js?cb=9f2a'",
    replayVerdict: 'REMEDIATED',
    replayNote: {
      id: 'Replay ulang menerima X-Cache: MISS tanpa refleksi X-Forwarded-Host.',
      en: 'Re-probed response returned X-Cache: MISS without X-Forwarded-Host reflection.',
    },
  },
  {
    id: 'F-03',
    severity: 'Medium',
    cvss: '6.1',
    title: 'Permissive CORS Origin Reflection with Credentials',
    type: 'cors_misconfig',
    url: 'https://api.app.example/v2/profile',
    param: 'Origin',
    confidence: 'confirmed',
    verificationBadge: 'Browser Verified',
    impact: 'Cross-origin authenticated read with Access-Control-Allow-Credentials: true',
    curlPoc: "curl -sk -H 'Origin: https://evil.example' -H 'Cookie: <redacted>' 'https://api.app.example/v2/profile'",
    replayVerdict: 'STILL_VULNERABLE',
    replayNote: {
      id: 'Header ACAO: https://evil.example + ACAC: true masih terpantul aktif.',
      en: 'ACAO: https://evil.example + ACAC: true headers still actively reflected.',
    },
  },
  {
    id: 'F-04',
    severity: 'Medium',
    cvss: '6.1',
    title: 'DOM XSS Sink Execution via postMessage innerHTML',
    type: 'dom_xss',
    url: 'https://app.example/embed#next=vsnipe',
    param: 'postMessage.html',
    confidence: 'confirmed',
    verificationBadge: 'Playwright Sink Hook',
    impact: 'Unvalidated event.origin reached Element.prototype.innerHTML sink in Chromium',
    curlPoc: "# Browser PoC (Playwright verified): window.postMessage({html:'<svg/onload=...>'}, '*')",
    replayVerdict: 'STILL_VULNERABLE',
    replayNote: {
      id: 'Sink innerHTML tetap terpicu di konteks Chromium terisolasi.',
      en: 'innerHTML sink still fires inside isolated Chromium browser context.',
    },
  },
]

export const SIMULATED_LIVE_EVENTS = [
  { ts: '04:46:40', kind: 'info', msg: 'Starting Mode 5 FULL scan on app.example (budget=30000, policy=writes)' },
  { ts: '04:46:41', kind: 'ok', msg: 'Pre-Flight: Rust v0.4.4 (12 feat) ✓ | Go v0.4.4 Proto v5 ✓ | Chromium ✓ | Tools 10/10' },
  { ts: '04:46:41', kind: 'ok', msg: 'TLS Impersonation active: chrome152 via curl_cffi · Tor SOCKS5h :9050' },
  { ts: '04:46:43', kind: 'ok', msg: 'Phase 0 Surface locked 14 live hosts across app.example (naabu top-100)' },
  { ts: '04:46:45', kind: 'stage', msg: 'WAF / ORIGIN HUNT: Cloudflare detected → running 17 OSINT + Go tls_probe_batch' },
  { ts: '04:46:48', kind: 'info', msg: 'WAF hygiene: stripped 42 challenge tokens via snipe-rs v0.4.4 (7.22×)' },
  { ts: '04:46:51', kind: 'info', msg: 'DeepCrawler + Katana mapped 128 endpoints & 36 params (SimHash dedupe 37.84×)' },
  { ts: '04:46:55', kind: 'warn', msg: 'High · Cross-Account IDOR / BOLA · https://api.app.example/v2/invoices?invoice_id=1042' },
  { ts: '04:46:58', kind: 'warn', msg: 'High · 3-Req Cache Poisoning · https://app.example/assets/bootstrap.js' },
  { ts: '04:47:01', kind: 'warn', msg: 'Medium · Permissive CORS Reflection · https://api.app.example/v2/profile' },
  { ts: '04:47:04', kind: 'ok', msg: 'Phase 4 Evidence Gate: 4/4 confirmed (verdamt.evidence/v1) · 2 probable refuted & dropped' },
]

export const SIMULATED_SURFACE = [
  { endpoint: 'https://api.app.example/v2/invoices', method: 'GET', status: 200, latency: '54ms', params: 4, findings: 1 },
  { endpoint: 'https://api.app.example/v2/profile', method: 'GET', status: 200, latency: '41ms', params: 2, findings: 1 },
  { endpoint: 'https://app.example/assets/bootstrap.js', method: 'GET', status: 200, latency: '28ms', params: 1, findings: 1 },
  { endpoint: 'https://app.example/embed', method: 'GET', status: 200, latency: '79ms', params: 3, findings: 1 },
  { endpoint: 'https://api.app.example/graphql', method: 'POST', status: 200, latency: '63ms', params: 5, findings: 0 },
  { endpoint: 'https://admin.app.example/login', method: 'POST', status: 403, latency: '92ms', params: 2, findings: 0 },
]

export interface DoctorCheckItem {
  id: string
  category: 'Core Runtime' | 'Native Engines' | 'Browser Suite' | 'External Go Tools' | 'Data & OS Utils'
  name: string
  okDetail: string
  missingDetail: string
  missingStatus: 'missing' | 'degraded' | 'optional'
  missingImpact: 'blocker' | 'behavior' | 'coverage' | 'fallback' | 'speed' | 'output' | 'none'
  fix: string
  toggleable: boolean
}

export const DOCTOR_CHECKS: DoctorCheckItem[] = [
  { id: 'python_runtime', category: 'Core Runtime', name: 'Python 3.15+', okDetail: 'Python 3.15.2 (venv active)', missingDetail: 'Python <3.15 detected', missingStatus: 'missing', missingImpact: 'blocker', fix: 'bash install/setup.sh  (uses uv to provision Python 3.15)', toggleable: false },
  { id: 'python_deps', category: 'Core Runtime', name: 'Python Dependencies', okDetail: '11/11 core packages installed', missingDetail: 'Missing core runtime dependencies', missingStatus: 'missing', missingImpact: 'blocker', fix: 'uv pip install --python .venv/bin/python -r requirements.txt', toggleable: false },
  { id: 'rust_engine', category: 'Native Engines', name: 'Rust snipe-rs', okDetail: 'snipe-rs v0.4.4 (12 features active)', missingDetail: 'Pure-Python fallback (7–74× slower on DOM taint/SimHash/redact)', missingStatus: 'degraded', missingImpact: 'speed', fix: 'bash install/install-engine.sh', toggleable: true },
  { id: 'go_engine', category: 'Native Engines', name: 'Go verdamt-engine', okDetail: 'verdamt-engine v0.4.4 (Proto v5 pooled)', missingDetail: 'Python AsyncIO fallback (5.9× slower fuzz_batch, no TCP pooling)', missingStatus: 'degraded', missingImpact: 'speed', fix: 'bash install/install-engine.sh', toggleable: true },
  { id: 'playwright_chromium', category: 'Browser Suite', name: 'Playwright Chromium', okDetail: 'Chromium ready (chrome-linux64)', missingDetail: 'Chromium binary missing — 10 browser modules skipped', missingStatus: 'missing', missingImpact: 'behavior', fix: '.venv/bin/playwright install chromium', toggleable: true },
  { id: 'tool_nuclei', category: 'External Go Tools', name: 'nuclei', okDetail: '~/go/bin/nuclei', missingDetail: 'Not found — CVE/KEV/Exposure & Pass-2 DAST scanning', missingStatus: 'missing', missingImpact: 'behavior', fix: 'go install -v github.com/projectdiscovery/nuclei/v3/cmd/nuclei@latest', toggleable: true },
  { id: 'tool_ffuf', category: 'External Go Tools', name: 'ffuf', okDetail: '~/go/bin/ffuf', missingDetail: 'Not found — Directory, backup, 3xx, auth & VHost bruteforce', missingStatus: 'missing', missingImpact: 'behavior', fix: 'go install -v github.com/ffuf/ffuf/v2@latest', toggleable: true },
  { id: 'tool_naabu', category: 'External Go Tools', name: 'naabu', okDetail: '~/go/bin/naabu', missingDetail: 'Not found — Phase 0 port & network service discovery', missingStatus: 'missing', missingImpact: 'behavior', fix: 'go install -v github.com/projectdiscovery/naabu/v2/cmd/naabu@latest', toggleable: true },
  { id: 'tool_katana', category: 'External Go Tools', name: 'katana', okDetail: '~/go/bin/katana', missingDetail: 'Not found — Headless/JS deep crawling & param extraction', missingStatus: 'missing', missingImpact: 'coverage', fix: 'go install -v github.com/projectdiscovery/katana/cmd/katana@latest', toggleable: true },
  { id: 'tool_dalfox', category: 'External Go Tools', name: 'dalfox', okDetail: '~/go/bin/dalfox', missingDetail: 'Not found — Specialized XSS fuzzing & DOM verification', missingStatus: 'missing', missingImpact: 'coverage', fix: 'go install -v github.com/hahwul/dalfox/v2@latest', toggleable: true },
  { id: 'tool_gau', category: 'External Go Tools', name: 'gau', okDetail: '~/go/bin/gau', missingDetail: 'Not found — Historical URL mining (Wayback/OTX/URLScan)', missingStatus: 'missing', missingImpact: 'coverage', fix: 'go install -v github.com/lc/gau/v2/cmd/gau@latest', toggleable: true },
  { id: 'tool_waybackurls', category: 'External Go Tools', name: 'waybackurls', okDetail: '~/go/bin/waybackurls', missingDetail: 'Not found — Wayback Machine archive URL mining', missingStatus: 'missing', missingImpact: 'coverage', fix: 'go install -v github.com/tomnomnom/waybackurls@latest', toggleable: true },
  { id: 'tool_subfinder', category: 'External Go Tools', name: 'subfinder', okDetail: '~/go/bin/subfinder', missingDetail: 'Not found — Built-in SubdomainFinder() fallback active', missingStatus: 'degraded', missingImpact: 'fallback', fix: 'go install -v github.com/projectdiscovery/subfinder/v2/cmd/subfinder@latest', toggleable: true },
  { id: 'tool_httpx', category: 'External Go Tools', name: 'httpx', okDetail: '~/go/bin/httpx', missingDetail: 'Not found — Built-in HTTPProber() fallback active', missingStatus: 'degraded', missingImpact: 'fallback', fix: 'go install -v github.com/projectdiscovery/httpx/cmd/httpx@latest', toggleable: true },
  { id: 'tool_gf', category: 'External Go Tools', name: 'gf', okDetail: '~/go/bin/gf', missingDetail: 'Not found — Pattern-based param classification', missingStatus: 'missing', missingImpact: 'coverage', fix: 'go install -v github.com/tomnomnom/gf@latest', toggleable: true },
  { id: 'nuclei_templates', category: 'External Go Tools', name: 'nuclei-templates', okDetail: '~/nuclei-templates', missingDetail: 'Templates missing/empty (scanner passes -duc)', missingStatus: 'missing', missingImpact: 'behavior', fix: 'nuclei -ut', toggleable: true },
  { id: 'wordlists', category: 'Data & OS Utils', name: 'Discovery Wordlists', okDetail: 'common.txt (4,751 entries) + 3 categories', missingDetail: 'Using tiny embedded fallback (139 dirs / 69 params)', missingStatus: 'degraded', missingImpact: 'coverage', fix: './snipe --setup-wordlists', toggleable: true },
  { id: 'os_curl', category: 'Data & OS Utils', name: 'curl (Origin SNI / DoH)', okDetail: '/usr/bin/curl', missingDetail: 'Missing — Origin IP --resolve & --strict-doh unavailable', missingStatus: 'missing', missingImpact: 'coverage', fix: 'Install curl via OS package manager (apt/brew)', toggleable: true },
  { id: 'os_host', category: 'Data & OS Utils', name: 'host (CNAME Takeover)', okDetail: '/usr/bin/host', missingDetail: 'Missing — non-DoH CNAME lookup degraded', missingStatus: 'degraded', missingImpact: 'coverage', fix: 'Install bind9-dnsutils / dnsutils (or use --strict-doh)', toggleable: true },
  { id: 'weasyprint_pdf', category: 'Data & OS Utils', name: 'WeasyPrint PDF', okDetail: 'HTML, SARIF & PDF export ready', missingDetail: 'HTML & SARIF ok; PDF skipped (GTK/Pango unavailable)', missingStatus: 'degraded', missingImpact: 'output', fix: 'Install OS Pango/Cairo libs (libpango-1.0-0 libcairo2)', toggleable: true },
  { id: 'os_tor', category: 'Data & OS Utils', name: 'tor (Optional OPSEC)', okDetail: '/usr/sbin/tor', missingDetail: 'Optional — install for built-in Auto-Tor routing', missingStatus: 'optional', missingImpact: 'none', fix: '', toggleable: true },
]

export const REAL_SCREENSHOTS = [
  {
    id: 'cockpit',
    src: './assets/antares_cockpit_v044_r2.png',
    title: { id: 'Hybrid Textual + Rich TUI Cockpit (Antares v0.4.4)', en: 'Hybrid Textual + Rich TUI Cockpit (Antares v0.4.4)' },
    caption: {
      id: 'Cockpit 30 FPS adaptif dengan 4 tab (Live, Findings, Surface, Debrief), Tor :9050 status, sparkline Request Rate, HTTP Health bar, dan Pipeline Progress stepper.',
      en: 'Adaptive 30 FPS cockpit with 4 tabs (Live, Findings, Surface, Debrief), Tor :9050 indicator, Request Rate sparkline, HTTP Health bar, and Pipeline Progress stepper.',
    },
    meta: '2400 × 1440 · ANTARES v0.4.4 Cockpit',
  },
  {
    id: 'doctor',
    src: './assets/antares_doctor_v044_r2.png',
    title: { id: 'Pre-Flight Environment Doctor (--doctor)', en: 'Pre-Flight Environment Doctor (--doctor)' },
    caption: {
      id: 'Diagnostik zero-network memverifikasi Python 3.15.2, Rust native core v0.4.4 (12 fitur), Go verdamt-engine Proto v5, Chromium, 10/10 Go tools, nuclei-templates, wordlists & OS utils.',
      en: 'Zero-network diagnostics verifying Python 3.15.2, Rust native core v0.4.4 (12 features), Go verdamt-engine Proto v5, Chromium, 10/10 Go tools, nuclei-templates, wordlists & OS utils.',
    },
    meta: '1920 × 1660 · Zero-Network Audit',
  },
  {
    id: 'report',
    src: './assets/antares_report_v044_r2.png',
    title: { id: 'Interactive HTML Vulnerability Report', en: 'Interactive HTML Vulnerability Report' },
    caption: {
      id: 'Laporan 4 tab (Executive Summary, Attack Surface, Kill Chain & PoC, Recommendations) lengkap dengan panel Attack-Path (⛓), Delta lintas-run (Δ), SVG Donut, CVSS Gauge & OWASP Top 10:2021.',
      en: '4-tab interactive report (Executive Summary, Attack Surface, Kill Chain & PoC, Recommendations) with Attack-Path (⛓) & Cross-Run Delta (Δ) panels, SVG Donut, CVSS Gauge & OWASP Top 10:2021.',
    },
    meta: '2400 × 1600 · PEP 750 HTML + PDF + SARIF',
  },
]

export const SAMPLE_EVIDENCE_JSON = `{
  "schema": "verdamt.evidence/v1",
  "kind": "authz_probe",
  "timestamp": "2026-11-29T04:46:55.412Z",
  "replay": "curl -sk -H 'Authorization: Bearer <redacted>' 'https://api.app.example/v2/invoices?invoice_id=1043'",
  "request": {
    "method": "GET",
    "url": "https://api.app.example/v2/invoices?invoice_id=1043",
    "headers": {
      "Authorization": "Bearer <redacted>",
      "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) Chrome/152.0"
    }
  },
  "response": {
    "status": 200,
    "url": "https://api.app.example/v2/invoices?invoice_id=1043",
    "body_length": 1482,
    "body_sha256": "9c4e7f2b1a80d3e5f6127c44ab0913d2e84f...",
    "body_excerpt": "{\\"invoice_id\\":1043,\\"owner\\":\\"user_role2\\",\\"token\\":\\"<redacted>\\"}"
  },
  "meta": {
    "ownership_proven": true,
    "diff_response": 0.64,
    "control_denied": true,
    "engine_version": "0.4.4"
  }
}`
