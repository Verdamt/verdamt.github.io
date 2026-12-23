# Contributing to VERDAMT Portal (`verdamt.github.io`)

Thank you for your interest in contributing to the **VERDAMT** open-source portal.

## Local Development

```bash
npm ci
npm run dev        # Local Vite dev server
npm run typecheck  # Strict TypeScript validation
npm run build      # Production static bundle in dist/
```

## Contribution Guidelines

- Keep PRs focused and well-scoped (layout, copy, accessibility, or asset updates).
- Verify both desktop (`1440px`) and mobile (`360px`–`390px`) layouts with zero horizontal overflow.
- Run `npm run typecheck && npm run build` cleanly before opening a pull request.
- For issues specific to **Antares** or **ZERTA**, please open them in their respective repositories (`Verdamt/Antares` or `Verdamt/Zerta`).
- Respect our [Code of Conduct](CODE_OF_CONDUCT.md).
