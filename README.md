# Verdamt-Snipe v0.4.2 ANTARES — Minimalist Web Showcase

Standalone Apple-style minimalist product website for **Verdamt-Snipe v0.4.2 ANTARES**, built with **Vite + React 19 + TypeScript + Tailwind CSS v4**.

## Design & Structure
- **Crisp Light Mode *(default)* + Calm Dark Toggle** with restrained terracotta & sage accents derived from the Spider-V brand mark (`public/assets/logo.jpeg`).
- **Bilingual ID / EN** live toggle.
- **5 Clean Hash-Routed Pages** (zero crowding, generous whitespace, zero cyber-HUD gimmicks):
  - `#/` **Overview** — Centered hero, breathing v0.4.2 screenshot showcase (`TUI Cockpit`, `snipe --doctor`, `HTML Report`), 3 editorial KPIs, 3 feature pillars.
  - `#/architecture` **Architecture** — Tri-Engine (`Python 3.15+`, `Rust snipe-rs`, `Go Proto v4`), 8-pillar directory accordion, Playwright 10-Module Suite, Multi-WAF Hygiene & Fail-Closed OPSEC / `verdamt.evidence/v1`.
  - `#/benchmarks` **Benchmarks** — Speedup bars, Adaptive 429 SVG curve, hairline comparison tables, and candid empirical notes.
  - `#/cli` **CLI & Modes** — 7 Scan Modes stepper, minimalist CLI Builder with `ScanPolicy` guardrail validation, searchable Flag Reference, and interactive `snipe --doctor` simulator.
  - `#/install` **Install** — Linux/macOS, Manual `uv`, Windows PowerShell, SHA-256 Tri-Engine tabs, 10 Go Tools degradation table, and 18-vector Attack Surface reference.

## Commands

```bash
npm install
npm run dev        # Local dev server (http://localhost:5173)
npm run typecheck  # Strict TypeScript check
npm run build      # Static production bundle in dist/ (base: './')
npm run preview    # Preview production bundle
```
