import type { BilingualText } from '../i18n/translations'

export interface VulnVector {
  id: string
  name: string
  category: 'Server-Side' | 'Client-Side' | 'API & Auth' | 'Infra & Recon'
  severity: 'Critical' | 'High' | 'Medium'
  cvss: string
  owasp: string
  verification: string
  indicator: BilingualText
}

export const ATTACK_SURFACE_VECTORS: VulnVector[] = [
  {
    id: 'sqli',
    name: 'Error / Boolean / Time-Based Blind SQLi',
    category: 'Server-Side',
    severity: 'Critical',
    cvss: '9.8',
    owasp: 'A03:2021',
    verification: 'Dual-Baseline + Tri-Sample Timing',
    indicator: {
      id: '6 regex error DBMS + 4-gate boolean diff DynamicMask + kontrol waktu 5s/0s/2s + ekstraksi metadata Phase 4.5.',
      en: '6 DBMS error regexes + 4-gate DynamicMask boolean diff + 5s/0s/2s timing control + Phase 4.5 metadata extraction.',
    },
  },
  {
    id: 'rce',
    name: 'RCE / OS Command Injection',
    category: 'Server-Side',
    severity: 'Critical',
    cvss: '9.8',
    owasp: 'A03:2021',
    verification: 'Parallel Baseline Diff + OOB',
    indicator: {
      id: '12 payload injeksi shell WAF-aware + guard baseline paralel untuk marker uid=/gid=/NT AUTHORITY\\SYSTEM & callback OOB.',
      en: '12 WAF-aware shell payloads + parallel baseline guard for uid=/gid=/NT AUTHORITY\\SYSTEM markers & OOB callbacks.',
    },
  },
  {
    id: 'ssti',
    name: 'Server-Side Template Injection (SSTI)',
    category: 'Server-Side',
    severity: 'Critical',
    cvss: '9.8',
    owasp: 'A03:2021',
    verification: 'Deterministic Math Eval',
    indicator: {
      id: '10 ekspresi lintas Jinja2/Twig/Freemarker/Mako/Velocity memverifikasi hasil evaluasi 1337×7331 = 9801547.',
      en: '10 expressions across Jinja2/Twig/Freemarker/Mako/Velocity verifying server-side evaluation 1337×7331 = 9801547.',
    },
  },
  {
    id: 'ssrf',
    name: 'SSRF (Cloud Metadata & Blind OOB)',
    category: 'Server-Side',
    severity: 'High',
    cvss: '8.8',
    owasp: 'A10:2021',
    verification: 'Interactsh OOB / --authorize-internal',
    indicator: {
      id: 'Default callback DNS/HTTP OOB; probe AWS/GCP metadata & localhost digate eksplisit oleh --authorize-internal.',
      en: 'Defaults to Interactsh DNS/HTTP OOB callbacks; internal/cloud metadata probes explicitly gated by --authorize-internal.',
    },
  },
  {
    id: 'sensitive-files',
    name: 'Sensitive File & Secret Exposure',
    category: 'Infra & Recon',
    severity: 'High',
    cvss: '7.5–9.1',
    owasp: 'A05:2021',
    verification: 'Soft404Calibrator + Multi-Marker',
    indicator: {
      id: 'Audit /.env, /.git/config, backup, private key + 13 pola secret pasif + Shannon entropy dengan kontrol Soft-404.',
      en: 'Probes /.env, /.git/config, backups, private keys + 13 passive secret patterns + Shannon entropy with Soft-404 calibration.',
    },
  },
  {
    id: 'cache-poison',
    name: 'Web Cache Poisoning',
    category: 'Server-Side',
    severity: 'High',
    cvss: '8.1',
    owasp: 'A05:2021',
    verification: '3-Request Independent Cache HIT',
    indicator: {
      id: 'Kontrak 3-request wajib: baseline → unkeyed header poison (X-Forwarded-Host) → clean client independen menerima X-Cache: HIT.',
      en: 'Strict 3-request contract: baseline → unkeyed header poison (X-Forwarded-Host) → independent clean client hits poisoned cache.',
    },
  },
  {
    id: 'smuggling',
    name: 'HTTP Request Smuggling (CL.TE / TE.CL)',
    category: 'Server-Side',
    severity: 'High',
    cvss: '8.1',
    owasp: 'A05:2021',
    verification: 'Raw Socket Desync + CDN Guard',
    indicator: {
      id: 'Desync CL.TE, TE.CL, TE.TE & CL.0 via raw socket (hanya Mode 4/5; otomatis dilewati bila CDN melindungi origin).',
      en: 'CL.TE, TE.CL, TE.TE & CL.0 desync probes over raw sockets (Mode 4/5 only; auto-skipped behind CDN edges).',
    },
  },
  {
    id: 'takeover',
    name: 'Subdomain Takeover',
    category: 'Infra & Recon',
    severity: 'High',
    cvss: '8.1',
    owasp: 'A05:2021',
    verification: 'CNAME + Unclaimed Fingerprint',
    indicator: {
      id: 'Cek CNAME menggantung menuju layanan cloud unclaimed (S3, GitHub Pages, Heroku, Azure, dll.) via DoH / host.',
      en: 'Detects dangling CNAME records pointing to unclaimed cloud services (S3, GitHub Pages, Heroku, Azure, etc.).',
    },
  },
  {
    id: 'jwt',
    name: 'JWT Weakness (alg:none / Weak Secret / kid)',
    category: 'API & Auth',
    severity: 'High',
    cvss: '7.5–8.1',
    owasp: 'A07:2021',
    verification: 'Probe 200 vs Control Denied',
    indicator: {
      id: 'Uji alg:none bypass, signature stripping, cracking weak secret, & kid injection dengan kontrol 401/403 wajib.',
      en: 'Tests alg:none bypass, signature stripping, weak secret cracking, & kid injection with mandatory 401/403 control.',
    },
  },
  {
    id: 'idor',
    name: 'IDOR / BOLA (Cross-Identity Authorization)',
    category: 'API & Auth',
    severity: 'High',
    cvss: '5.3–8.1',
    owasp: 'A01:2021',
    verification: 'Two-Object Diff + Role-2 Proof',
    indicator: {
      id: 'Mutasi dua-objek id vs id+1 via Rust diff_response (≥0.10) + pembuktian lintas akun Role-1 vs Role-2 (--bearer2).',
      en: 'Two-object id vs id+1 diff via Rust diff_response (≥0.10) + cross-account Role-1 vs Role-2 (--bearer2) ownership proof.',
    },
  },
  {
    id: 'lfi',
    name: 'LFI / Path Traversal',
    category: 'Server-Side',
    severity: 'High',
    cvss: '7.5',
    owasp: 'A01:2021',
    verification: 'Parallel Baseline Diff',
    indicator: {
      id: '10 payload traversal + 12 teknik bypass WAF (double-URL, UTF-8 overlong, php://filter) memverifikasi marker OS.',
      en: '10 traversal payloads + 12 WAF encoders (double-URL, overlong UTF-8, php://filter) verifying OS file markers.',
    },
  },
  {
    id: 'xxe',
    name: 'XML External Entity (XXE & Blind XXE)',
    category: 'Server-Side',
    severity: 'High',
    cvss: '7.5',
    owasp: 'A05:2021',
    verification: 'POST-Gated Diff + OOB Callback',
    indicator: {
      id: 'Injeksi entitas eksternal pada body text/xml (terkunci allow_post / Mode 4–5) baik refleksi file maupun callback OOB.',
      en: 'External entity injection in text/xml bodies (gated by allow_post / Mode 4–5) via file reflection or OOB callback.',
    },
  },
  {
    id: 'stored-xss',
    name: 'Stored & Blind XSS',
    category: 'Client-Side',
    severity: 'High',
    cvss: '7.2',
    owasp: 'A03:2021',
    verification: 'Isolated Browser + Interactsh',
    indicator: {
      id: 'Verifikasi persistensi payload di browser terisolasi (Mode 4/5 POST-gated) serta payload Blind XSS ke callback OOB.',
      en: 'Verifies persisted payload execution in isolated browser contexts (POST-gated) plus Blind XSS OOB callbacks.',
    },
  },
  {
    id: 'host-header',
    name: 'Host Header Injection',
    category: 'Server-Side',
    severity: 'High',
    cvss: '5.3–8.1',
    owasp: 'A05:2021',
    verification: 'Reflection & Reset Poisoning',
    indicator: {
      id: 'Refleksi Host / X-Forwarded-Host palsu pada link halaman, routing override, dan password reset poisoning.',
      en: 'Detects forged Host / X-Forwarded-Host reflection in links, routing overrides, and password reset poisoning.',
    },
  },
  {
    id: 'dom-xss',
    name: 'Reflected & DOM XSS',
    category: 'Client-Side',
    severity: 'Medium',
    cvss: '6.1',
    owasp: 'A03:2021',
    verification: 'Playwright Sink Hook + Breakout',
    indicator: {
      id: 'Refleksi kontekstual 12 payload + Playwright add_init_script hooking eval, innerHTML, document.write tanpa FP.',
      en: '12-payload contextual breakout + Playwright add_init_script hooking eval, innerHTML, and document.write.',
    },
  },
  {
    id: 'proto-pollution',
    name: 'Client-Side Prototype Pollution',
    category: 'Client-Side',
    severity: 'Medium',
    cvss: '6.5',
    owasp: 'A03:2021',
    verification: 'Playwright Runtime Probe',
    indicator: {
      id: 'Injeksi __proto__ / constructor.prototype di URL & verifikasi runtime Object.prototype tampering di Chromium.',
      en: 'Injects __proto__ / constructor.prototype payloads and verifies runtime Object.prototype tampering in Chromium.',
    },
  },
  {
    id: 'cors',
    name: 'CORS Misconfiguration',
    category: 'Client-Side',
    severity: 'Medium',
    cvss: '6.1',
    owasp: 'A01:2021',
    verification: 'Cross-Origin Credentials Fetch',
    indicator: {
      id: 'Uji Origin evil.com, null, prefix/suffix + verifikasi live fetch credentials: include di browser.',
      en: 'Tests evil.com, null, prefix/suffix origins + live cross-origin browser fetch with credentials: include.',
    },
  },
  {
    id: 'crlf',
    name: 'CRLF Injection & Open Redirect',
    category: 'Server-Side',
    severity: 'Medium',
    cvss: '5.3–6.1',
    owasp: 'A03:2021',
    verification: 'Header Split + Canary Host Match',
    indicator: {
      id: 'Injeksi %0d%0a pembentuk header Set-Cookie baru & canary redir-XXXXXX.example dengan exact _location_host() match.',
      en: 'Injects %0d%0a header-splitting sequences & random redir-XXXXXX.example canaries with exact _location_host() verification.',
    },
  },
]

export interface PlaywrightModule {
  num: string
  name: string
  file: string
  desc: BilingualText
}

export const PLAYWRIGHT_MODULES: PlaywrightModule[] = [
  { num: '01', name: 'DOM XSS PoC Verifier', file: 'modes/app/client/dom/dom_xss.py', desc: { id: 'Taint analysis + hooking live sink JS (eval, innerHTML, document.write).', en: 'Taint analysis + live JS sink hooking (eval, innerHTML, document.write).' } },
  { num: '02', name: 'SPA Recon Engine', file: 'modes/app/client/browser_recon.py', desc: { id: 'Intersepsi XHR/Fetch, parsing rute SPA dinamis & ekstraksi token LocalStorage.', en: 'XHR/Fetch interception, dynamic SPA route parsing & LocalStorage token extraction.' } },
  { num: '03', name: 'CSRF Live Verifier', file: 'modes/app/client/csrf.py', desc: { id: 'Simulasi form cross-origin dengan kredensial sesi aktif + bukti perubahan state.', en: 'Cross-origin form submission simulation with active session + state-change proof.' } },
  { num: '04', name: 'PostMessage Inspector', file: 'modes/app/client/dom/postmessage.py', desc: { id: 'Interseptor window.postMessage(), audit validasi event.origin & kebocoran wildcard *.', en: 'window.postMessage() interceptor, event.origin validation audit & wildcard * leak checks.' } },
  { num: '05', name: 'Clickjacking Inspector', file: 'modes/app/client/clickjacking.py', desc: { id: 'Uji render iframe langsung + evaluasi X-Frame-Options & CSP frame-ancestors.', en: 'Live iframe rendering checks + X-Frame-Options & CSP frame-ancestors evaluation.' } },
  { num: '06', name: 'WebSocket Sniffer', file: 'modes/app/api/websocket_recon.py', desc: { id: 'Merekam handshake wss:// / ws://, header otentikasi & streaming frame.', en: 'Captures wss:// / ws:// handshakes, authentication headers & streaming frames.' } },
  { num: '07', name: 'Proto Pollution Verifier', file: 'modes/app/client/dom/proto_pollution.py', desc: { id: 'Injeksi __proto__ dinamis & deteksi modifikasi Object.prototype di runtime browser.', en: 'Dynamic __proto__ injection & runtime Object.prototype tampering verification.' } },
  { num: '08', name: 'OAuth / OIDC Auditor', file: 'modes/app/api/oauth_auditor.py', desc: { id: 'Inspeksi rantai redirect_uri, state/PKCE, & kebocoran token via Referer.', en: 'Redirect URI chain inspection, state/PKCE checks & token leakage via Referer.' } },
  { num: '09', name: 'CORS Live Verifier', file: 'modes/app/client/cors.py', desc: { id: 'Uji fetch cross-origin live dari origin terisolasi dengan credentials: include.', en: 'Live cross-origin fetch testing from isolated domains with credentials: include.' } },
  { num: '10', name: 'Dynamic SPA Crawler', file: 'modes/app/client/spa_crawler.py', desc: { id: 'Simulasi klik tombol interaktif, pengisian form & navigasi router SPA otomatis.', en: 'Interactive button clicks, form filling & automatic SPA client-router navigation.' } },
]

export const WAF_FINGERPRINT_VENDORS = [
  'Cloudflare', 'Akamai', 'CloudFront', 'AWS WAF', 'Imperva / Incapsula', 'Fastly', 'Sucuri',
  'F5 BIG-IP', 'ModSecurity', 'DataDome', 'Vercel WAF', 'PerimeterX / HUMAN', 'Kasada', 'DDoS-Guard',
]

export const WAF_HYGIENE_VENDORS = [
  'Cloudflare', 'AWS WAF', 'Vercel Checkpoint', 'DataDome', 'Akamai (bm-verify+pow)',
  'Imperva', 'PerimeterX', 'Kasada', 'Sucuri', 'DDoS-Guard', 'Alibaba WAF (acw_sc__)',
]

export const ORIGIN_HUNTER_METHODS = [
  'crt.sh IPs', 'crt.sh Subdomains', 'AlienVault OTX', 'SecurityTrails DNS',
  'Favicon mmh3 / Shodan', 'SSL Cert Search', 'Censys Certs', 'Fofa Assets',
  'Wayback History', 'MX / TXT / SPF / DMARC', 'Reverse DNS / PTR', 'ASN / BGP Ranges',
  'WordPress Pingback', 'HTTP Header Leaks', 'DNS AXFR Zone Transfer', 'Subdomain Takeover Leads',
  'Leaked Config Headers',
]

export const PAYLOAD_ENCODERS = [
  { name: 'XSS Encoder', count: '5 categories', detail: 'Mixed case, tab/newline/slash separators, double-URL, alt event tags, base64 wrapper' },
  { name: 'SQLi Encoder', count: '11 techniques', detail: 'Inline/nested comments, MySQL /*!50000*/, hex literals, CHAR(), split keywords, %09' },
  { name: 'LFI Encoder', count: '12 techniques', detail: 'Traversal variants, double-URL, overlong UTF-8, null bytes, backslash, php://filter' },
  { name: 'RCE Encoder', count: '10 techniques', detail: 'Backtick/$(), ANSI-C hex $\'\\x..\', base64 pipe, ${IFS}/{,}, quote splitting' },
  { name: 'SSTI Encoder', count: '8 tiers', detail: 'Delimiter swap, Jinja2 MRO/attr()/hex, Mako, Twig, Freemarker, Velocity' },
]
