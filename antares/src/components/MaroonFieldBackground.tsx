import type { ReactNode } from 'react'

/**
 * Monumental Architectural Observatory Canvas spanning Sections I–IV & Footer.
 * Mirrors the exact spatial architecture of verdamt.github.io (canopy architrave,
 * louvered wing facets, celestial vault arcs, crossing elliptical orbits, side pilasters,
 * double-engraved blueprint grid, and lower meridian compass plinth) translated into
 * Antares's 70% Deep Oxblood Maroon · 15% Antique Gold · 15% Muted Sage palette.
 */
export function MaroonFieldBackground({ children }: { children: ReactNode }) {
  const lintelTicks = Array.from({ length: 41 }, (_, i) => {
    const x = 120 + i * 30
    const major = i % 5 === 0
    const center = i === 20
    return { i, x, major, center }
  })

  const flankRays = Array.from({ length: 7 }, (_, idx) => ({
    idx,
    step: idx * 44,
  }))

  const vaultTicks = Array.from({ length: 25 }, (_, i) => {
    const deg = -168 + i * 6.5
    const rad = (deg * Math.PI) / 180
    const rOuter = 540
    const rInner = i % 4 === 0 ? 516 : 528
    return {
      i,
      major: i % 4 === 0,
      x1: 720 + Math.cos(rad) * rInner,
      y1: 585 + Math.sin(rad) * rInner,
      x2: 720 + Math.cos(rad) * rOuter,
      y2: 585 + Math.sin(rad) * rOuter,
    }
  })

  return (
    <div className="relative overflow-x-clip" style={{ backgroundColor: '#0f0304' }}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        {/* 1. Continuous Dominant Deep Oxblood-Maroon Staggered Washes + Sage Counter-Balance */}
        <div
          className="absolute inset-0"
          style={{
            background: [
              /* Section I canopy wash */
              'radial-gradient(ellipse 90% 24% at 50% 4%, rgba(108, 22, 30, 0.5) 0%, rgba(56, 12, 16, 0.36) 44%, transparent 86%)',
              /* Section I -> II staggered washes (maroon + subtle sage counter-balance) */
              'radial-gradient(ellipse 72% 22% at 14% 25%, rgba(88, 18, 24, 0.42) 0%, rgba(126, 168, 140, 0.045) 48%, transparent 86%)',
              'radial-gradient(ellipse 72% 22% at 86% 39%, rgba(96, 20, 26, 0.44) 0%, rgba(200, 174, 116, 0.05) 52%, transparent 86%)',
              /* Section II -> III mid-lower washes */
              'radial-gradient(ellipse 76% 22% at 18% 60%, rgba(86, 18, 24, 0.4) 0%, rgba(126, 168, 140, 0.05) 52%, transparent 86%)',
              'radial-gradient(ellipse 76% 22% at 82% 76%, rgba(98, 20, 28, 0.42) 0%, rgba(200, 174, 116, 0.045) 52%, transparent 86%)',
              /* Section IV & Footer grounding wash */
              'radial-gradient(ellipse 84% 18% at 50% 96%, rgba(92, 18, 26, 0.44) 0%, rgba(44, 9, 13, 0.28) 56%, transparent 92%)',
              /* Deep continuous vertical oxblood-maroon base */
              'linear-gradient(180deg, #0d0203 0%, #190507 14%, #140406 38%, #180507 64%, #130405 86%, #0b0203 100%)',
            ].join(', '),
          }}
        />

        {/* 2. Sculpted Deep-Black Chiaroscuro Vignette & Recessed Plinth Shadows */}
        <div
          className="absolute inset-0"
          style={{
            background: [
              'linear-gradient(to bottom, rgba(6, 1, 2, 0.94) 0%, rgba(6, 1, 2, 0.34) 2.2%, transparent 5.5%)',
              'linear-gradient(to top, rgba(5, 1, 2, 0.92) 0%, rgba(5, 1, 2, 0.34) 3%, transparent 7%)',
              'radial-gradient(ellipse 28% 12% at 0% 0%, rgba(5, 1, 2, 0.84) 0%, transparent 74%)',
              'radial-gradient(ellipse 28% 12% at 100% 0%, rgba(5, 1, 2, 0.84) 0%, transparent 74%)',
              'radial-gradient(ellipse 52% 22% at 50% 24%, rgba(6, 1, 2, 0.46) 0%, transparent 78%)',
              'radial-gradient(ellipse 52% 22% at 50% 58%, rgba(6, 1, 2, 0.44) 0%, transparent 78%)',
              'radial-gradient(ellipse 54% 18% at 50% 88%, rgba(6, 1, 2, 0.42) 0%, transparent 78%)',
            ].join(', '),
          }}
        />

        {/* 3. Continuous Double-Engraved Antique-Gold & Shadow Blueprint Grid */}
        <div className="maroon-blueprint-grid" />

        {/* 4. Upper Monumental Architectural Observatory Canopy SVG (Section I Canopy) */}
        <div className="absolute inset-x-0 top-0 mx-auto h-[660px] max-w-[1480px]">
          <svg
            viewBox="0 0 1440 660"
            preserveAspectRatio="xMidYMin slice"
            className="h-full w-full"
            fill="none"
            shapeRendering="geometricPrecision"
          >
            <defs>
              <linearGradient id="antaresWingFade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="68%" stopColor="#ffffff" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
              <mask id="antaresWingMask">
                <rect x="0" y="28" width="1440" height="390" fill="url(#antaresWingFade)" />
              </mask>
            </defs>

            {/* Symmetrical Louvered Architectural Wing Facets */}
            <g mask="url(#antaresWingMask)">
              <polygon points="0,30 356,30 142,418 0,418" fill="#090203" fillOpacity="0.58" />
              <polygon points="1440,30 1084,30 1298,418 1440,418" fill="#090203" fillOpacity="0.58" />

              {flankRays.map((r) => (
                <g key={r.idx}>
                  <line
                    x1={24 + r.step}
                    y1="32"
                    x2={-110 + r.step}
                    y2="420"
                    stroke="#050102"
                    strokeOpacity="0.92"
                    strokeWidth="2.2"
                  />
                  <line
                    x1={24 + r.step}
                    y1="30"
                    x2={-110 + r.step}
                    y2="418"
                    stroke="#c8ae74"
                    strokeOpacity={r.idx === 0 || r.idx === 6 ? '0.28' : '0.12'}
                    strokeWidth="1"
                  />
                  <line
                    x1={1416 - r.step}
                    y1="32"
                    x2={1550 - r.step}
                    y2="420"
                    stroke="#050102"
                    strokeOpacity="0.92"
                    strokeWidth="2.2"
                  />
                  <line
                    x1={1416 - r.step}
                    y1="30"
                    x2={1550 - r.step}
                    y2="418"
                    stroke="#c8ae74"
                    strokeOpacity={r.idx === 0 || r.idx === 6 ? '0.28' : '0.12'}
                    strokeWidth="1"
                  />
                </g>
              ))}
            </g>

            {/* Carved Shadow Offset + Antique-Gold Top Architrave Double Rules */}
            <line x1="56" y1="30" x2="1384" y2="30" stroke="#050102" strokeOpacity="0.96" strokeWidth="2.5" />
            <line x1="56" y1="28" x2="1384" y2="28" stroke="#e6d19e" strokeOpacity="0.34" strokeWidth="1.2" />
            <line x1="112" y1="39" x2="1328" y2="39" stroke="#050102" strokeOpacity="0.88" strokeWidth="2" />
            <line x1="112" y1="37" x2="1328" y2="37" stroke="#c8ae74" strokeOpacity="0.16" strokeWidth="1" />

            {/* Calibrated Architectural Frieze Graduation Ticks */}
            {lintelTicks.map((t) => (
              <line
                key={t.i}
                x1={t.x}
                y1="28"
                x2={t.x}
                y2={t.center ? '50' : t.major ? '43' : '35'}
                stroke={t.center ? '#9bc0a7' : '#e6d19e'}
                strokeOpacity={t.center ? '0.8' : t.major ? '0.4' : '0.18'}
                strokeWidth={t.center ? '1.6' : t.major ? '1.2' : '0.9'}
              />
            ))}

            {/* Center Pediment Apex Diamond */}
            <polygon
              points="720,15 728,28 720,41 712,28"
              fill="#0b0203"
              stroke="#e6d19e"
              strokeOpacity="0.72"
              strokeWidth="1.35"
            />
            <circle cx="720" cy="28" r="2.2" fill="#e6d19e" fillOpacity="0.92" />

            {/* Corner Architectural L-Brackets */}
            <g stroke="#050102" strokeOpacity="0.92" strokeWidth="3">
              <path d="M 57 62 L 57 30 L 89 30" />
              <path d="M 1383 62 L 1383 30 L 1351 30" />
            </g>
            <g stroke="#e6d19e" strokeOpacity="0.46" strokeWidth="1.35">
              <path d="M 56 60 L 56 28 L 88 28" />
              <path d="M 1384 60 L 1384 28 L 1352 28" />
            </g>

            {/* Grand Celestial Vault Concentric Arcs */}
            <path d="M 180 587 A 540 540 0 0 1 1260 587" stroke="#050102" strokeOpacity="0.86" strokeWidth="3" />
            <path d="M 180 585 A 540 540 0 0 1 1260 585" stroke="#c8ae74" strokeOpacity="0.28" strokeWidth="1.35" />
            <path
              d="M 225 585 A 495 495 0 0 1 1215 585"
              stroke="#9bc0a7"
              strokeOpacity="0.16"
              strokeWidth="1.1"
              strokeDasharray="4 9"
            />
            <path d="M 305 585 A 415 415 0 0 1 1135 585" stroke="#e6d19e" strokeOpacity="0.18" strokeWidth="1.1" />

            {/* Azimuth Degree Graduation Notches */}
            {vaultTicks.map((t) => (
              <line
                key={t.i}
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke={t.major ? '#e6d19e' : '#c8ae74'}
                strokeOpacity={t.major ? '0.46' : '0.18'}
                strokeWidth={t.major ? '1.35' : '0.9'}
              />
            ))}

            {/* Twin Crossing Precision Elliptical Orbits */}
            <ellipse
              cx="720"
              cy="275"
              rx="470"
              ry="136"
              transform="rotate(-8 720 275)"
              stroke="#c8ae74"
              strokeOpacity="0.18"
              strokeWidth="1.1"
            />
            <ellipse
              cx="720"
              cy="275"
              rx="470"
              ry="136"
              transform="rotate(8 720 275)"
              stroke="#050102"
              strokeOpacity="0.72"
              strokeWidth="2.2"
            />
            <ellipse
              cx="720"
              cy="275"
              rx="470"
              ry="136"
              transform="rotate(8 720 275)"
              stroke="#9bc0a7"
              strokeOpacity="0.16"
              strokeWidth="1"
              strokeDasharray="5 9"
            />

            {/* Horizontal Horizon Datum Rule with Flanking Medallion Reticle Nodes */}
            <line x1="92" y1="277" x2="1348" y2="277" stroke="#050102" strokeOpacity="0.78" strokeWidth="2" />
            <line x1="92" y1="275" x2="1348" y2="275" stroke="#c8ae74" strokeOpacity="0.16" strokeWidth="1" />

            {[250, 1190].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy="275" r="24" fill="#0d0203" fillOpacity="0.68" stroke="#c8ae74" strokeOpacity="0.34" strokeWidth="1.2" />
                <circle cx={cx} cy="275" r="14" stroke="#9bc0a7" strokeOpacity="0.26" strokeWidth="1" strokeDasharray="2 4" />
                <line x1={cx - 34} y1="275" x2={cx + 34} y2="275" stroke="#e6d19e" strokeOpacity="0.36" strokeWidth="1" />
                <line x1={cx} y1="241" x2={cx} y2="309" stroke="#e6d19e" strokeOpacity="0.36" strokeWidth="1" />
                <polygon
                  points={`${cx},269 ${cx + 6},275 ${cx},281 ${cx - 6},275`}
                  fill="#e6d19e"
                  fillOpacity="0.86"
                />
              </g>
            ))}

            {/* Precision Crosshair Reticles & Starlight Glints */}
            {[
              [442, 118],
              [998, 118],
              [354, 198],
              [1086, 198],
              [522, 76],
              [918, 76],
            ].map(([x, y], idx) => (
              <g key={idx}>
                <circle
                  cx={x}
                  cy={y}
                  r={idx < 2 ? '2' : '1.4'}
                  fill={idx % 2 === 0 ? '#e6d19e' : '#9bc0a7'}
                  fillOpacity={idx < 2 ? '0.74' : '0.48'}
                />
                {idx < 2 && (
                  <g stroke="#c8ae74" strokeOpacity="0.32" strokeWidth="0.9">
                    <line x1={x - 7} y1={y} x2={x + 7} y2={y} />
                    <line x1={x} y1={y - 7} x2={x} y2={y + 7} />
                  </g>
                )}
              </g>
            ))}

            {/* Crisp 4-Point Engraved Zenith Star */}
            <g stroke="#050102" strokeOpacity="0.9" strokeWidth="3">
              <line x1="709" y1="74" x2="731" y2="74" />
              <line x1="720" y1="63" x2="720" y2="85" />
            </g>
            <g stroke="#e6d19e" strokeOpacity="0.84" strokeWidth="1.2">
              <line x1="710" y1="74" x2="730" y2="74" />
              <line x1="720" y1="64" x2="720" y2="84" />
            </g>
            <circle cx="720" cy="74" r="2.2" fill="#fff3cf" fillOpacity="0.94" />
          </svg>
        </div>

        {/* 5. Unbroken Full-Height Architectural Side Pilasters (Section I -> Footer) */}
        <div className="pointer-events-none absolute inset-y-0 left-1/2 w-full max-w-[1560px] -translate-x-1/2">
          <div
            className="absolute inset-y-12 left-2.5 hidden w-px xl:block"
            style={{
              background:
                'linear-gradient(to bottom, transparent, rgba(200, 174, 116, 0.3) 4%, rgba(200, 174, 116, 0.16) 50%, rgba(200, 174, 116, 0.26) 96%, transparent)',
            }}
          />
          <div
            className="absolute inset-y-12 left-[12px] hidden w-[2px] xl:block"
            style={{
              background:
                'linear-gradient(to bottom, transparent, rgba(5, 1, 2, 0.96) 5%, rgba(5, 1, 2, 0.92) 95%, transparent)',
            }}
          />
          <div
            className="absolute inset-y-24 left-[20px] hidden w-px xl:block"
            style={{
              background:
                'linear-gradient(to bottom, transparent, rgba(155, 192, 167, 0.14) 8%, rgba(155, 192, 167, 0.14) 92%, transparent)',
            }}
          />

          <div
            className="absolute inset-y-12 right-2.5 hidden w-px xl:block"
            style={{
              background:
                'linear-gradient(to bottom, transparent, rgba(200, 174, 116, 0.3) 4%, rgba(200, 174, 116, 0.16) 50%, rgba(200, 174, 116, 0.26) 96%, transparent)',
            }}
          />
          <div
            className="absolute inset-y-12 right-[12px] hidden w-[2px] xl:block"
            style={{
              background:
                'linear-gradient(to bottom, transparent, rgba(5, 1, 2, 0.96) 5%, rgba(5, 1, 2, 0.92) 95%, transparent)',
            }}
          />
          <div
            className="absolute inset-y-24 right-[20px] hidden w-px xl:block"
            style={{
              background:
                'linear-gradient(to bottom, transparent, rgba(155, 192, 167, 0.14) 8%, rgba(155, 192, 167, 0.14) 92%, transparent)',
            }}
          />
        </div>

        {/* 6. Lower-Section Celestial Meridian Compass & Grounding Plinth (Closing Footer) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[520px] max-w-[1480px] opacity-85">
          <svg
            viewBox="0 0 1440 520"
            preserveAspectRatio="xMidYMax slice"
            className="h-full w-full"
            fill="none"
            shapeRendering="geometricPrecision"
          >
            <circle cx="720" cy="488" r="410" stroke="#050102" strokeOpacity="0.8" strokeWidth="2.5" />
            <circle cx="720" cy="486" r="410" stroke="#c8ae74" strokeOpacity="0.2" strokeWidth="1.2" />
            <circle cx="720" cy="486" r="392" stroke="#9bc0a7" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="3 10" />
            <circle cx="720" cy="486" r="256" stroke="#e6d19e" strokeOpacity="0.12" strokeWidth="1" />
            <line x1="72" y1="490" x2="1368" y2="490" stroke="#050102" strokeOpacity="0.96" strokeWidth="2.6" />
            <line x1="72" y1="488" x2="1368" y2="488" stroke="#e6d19e" strokeOpacity="0.28" strokeWidth="1.15" />
            <polygon
              points="720,480 727,488 720,496 713,488"
              fill="#0b0203"
              stroke="#e6d19e"
              strokeOpacity="0.72"
              strokeWidth="1.25"
            />
            <circle cx="720" cy="488" r="1.8" fill="#9bc0a7" fillOpacity="0.88" />
          </svg>
        </div>
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  )
}
