import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()
const portalDist = resolve(root, 'dist')
const antaresDist = resolve(root, 'antares/dist')
const targetUpper = resolve(portalDist, 'Antares')
const targetLower = resolve(portalDist, 'antares')

if (!existsSync(portalDist)) {
  throw new Error('Portal dist/ not found — run portal build first')
}
if (!existsSync(antaresDist)) {
  throw new Error('Antares antares/dist/ not found — run antares build first')
}

rmSync(targetUpper, { recursive: true, force: true })
cpSync(antaresDist, targetUpper, { recursive: true })

// Lowercase /antares/ -> canonical /Antares/ redirect for GitHub Pages case sensitivity
rmSync(targetLower, { recursive: true, force: true })
mkdirSync(targetLower, { recursive: true })
writeFileSync(
  resolve(targetLower, 'index.html'),
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="refresh" content="0; url=https://verdamt.github.io/Antares/" />
    <link rel="canonical" href="https://verdamt.github.io/Antares/" />
    <title>Redirecting to Antares · VERDAMT</title>
    <script>
      window.location.replace('https://verdamt.github.io/Antares/' + window.location.search + window.location.hash);
    </script>
  </head>
  <body style="background:#0f0304;color:#f4efe8;font-family:sans-serif;padding:2rem;">
    <p>Redirecting to <a href="https://verdamt.github.io/Antares/" style="color:#e6d19e;">https://verdamt.github.io/Antares/</a>…</p>
  </body>
</html>
`,
  'utf8',
)

console.log('Assembled unified GitHub Pages bundle: dist/ + dist/Antares/ + dist/antares/ redirect')
