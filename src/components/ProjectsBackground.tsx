const DIVIDER_TICKS = Array.from({ length: 33 }, (_, i) => {
  const x = 240 + i * 30
  const major = i % 4 === 0
  const center = i === 16
  return { i, x, major, center }
})

/**
 * Centered architectural architrave separator echoing Section I's observatory canopy:
 * carved pitch-black & crisp white double-rule, calibrated ticks, diamond apex,
 * 4-point zenith star, and subtle flanking compass arcs — aligned in DOM flow
 * so it stays pixel-perfect across desktop and mobile.
 */
export function SectionDivider({ compact = false }: { compact?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative mx-auto w-full max-w-[1480px] select-none overflow-hidden ${
        compact ? 'h-[78px] sm:h-[92px]' : 'h-[92px] sm:h-[112px]'
      }`}
    >
      <svg
        viewBox="0 0 1440 112"
        preserveAspectRatio="xMidYMin slice"
        className="h-full w-full"
        fill="none"
        shapeRendering="geometricPrecision"
      >
        {/* Subtle Celestial Vault Echo Arc beneath the Architrave */}
        <path
          d="M 300 112 A 480 480 0 0 1 1140 112"
          stroke="#FFFFFF"
          strokeOpacity="0.12"
          strokeWidth="1"
          strokeDasharray="4 9"
        />
        <ellipse
          cx="720"
          cy="112"
          rx="310"
          ry="58"
          stroke="#FFFFFF"
          strokeOpacity="0.1"
          strokeWidth="1"
        />

        {/* Carved Pitch-Black Shadow Offset + Crisp White Top Architrave Double Rules */}
        <line x1="56" y1="30" x2="1384" y2="30" stroke="#020408" strokeOpacity="0.96" strokeWidth="2.5" />
        <line x1="56" y1="28" x2="1384" y2="28" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1.15" />
        <line x1="140" y1="39" x2="1300" y2="39" stroke="#020408" strokeOpacity="0.86" strokeWidth="2" />
        <line x1="140" y1="37" x2="1300" y2="37" stroke="#F2EFE9" strokeOpacity="0.13" strokeWidth="1" />

        {/* Calibrated Frieze Graduation Ticks */}
        {DIVIDER_TICKS.map((t) => (
          <line
            key={t.i}
            x1={t.x}
            y1="28"
            x2={t.x}
            y2={t.center ? '50' : t.major ? '42' : '35'}
            stroke="#FFFFFF"
            strokeOpacity={t.center ? '0.78' : t.major ? '0.36' : '0.15'}
            strokeWidth={t.center ? '1.5' : t.major ? '1.15' : '0.9'}
          />
        ))}

        {/* Flanking End-Cap Diamonds */}
        <polygon points="56,22 62,28 56,34 50,28" fill="#020408" stroke="#FFFFFF" strokeOpacity="0.46" strokeWidth="1.1" />
        <polygon points="1384,22 1390,28 1384,34 1378,28" fill="#020408" stroke="#FFFFFF" strokeOpacity="0.46" strokeWidth="1.1" />

        {/* Center Pediment Apex Diamond */}
        <polygon
          points="720,15 728,28 720,41 712,28"
          fill="#020408"
          stroke="#FFFFFF"
          strokeOpacity="0.72"
          strokeWidth="1.35"
        />
        <circle cx="720" cy="28" r="2.1" fill="#FFFFFF" fillOpacity="0.9" />

        {/* Crisp 4-Point White Engraved Zenith Star */}
        <g stroke="#020408" strokeOpacity="0.9" strokeWidth="3">
          <line x1="710" y1="74" x2="730" y2="74" />
          <line x1="720" y1="64" x2="720" y2="84" />
        </g>
        <g stroke="#FFFFFF" strokeOpacity="0.78" strokeWidth="1.15">
          <line x1="711" y1="74" x2="729" y2="74" />
          <line x1="720" y1="65" x2="720" y2="83" />
        </g>
        <circle cx="720" cy="74" r="2" fill="#FFFFFF" fillOpacity="0.92" />

        {/* Subtle Starlight Glints flanking the Zenith Star */}
        <circle cx="520" cy="74" r="1.4" fill="#FFFFFF" fillOpacity="0.44" />
        <circle cx="920" cy="74" r="1.4" fill="#FFFFFF" fillOpacity="0.44" />
      </svg>
    </div>
  )
}

export function ProjectsBackground() {
  // Precision calibrated frieze tick marks along the upper architrave
  const lintelTicks = Array.from({ length: 41 }, (_, i) => {
    const x = 120 + i * 30
    const major = i % 5 === 0
    const center = i === 20
    return { i, x, major, center }
  })

  // Symmetrical architectural louver rays flanking left & right edges (white + carved black)
  const flankRays = Array.from({ length: 7 }, (_, idx) => {
    const step = idx * 44
    return { idx, step }
  })

  // Azimuth graduation notches along the primary celestial vault arc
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
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* 1. Continuous Dominant Deep Midnight-Navy Base Canvas (Section I -> Section IV -> Footer) */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            /* Section I canopy wash */
            'radial-gradient(ellipse 90% 24% at 50% 4%, rgba(20, 44, 92, 0.56) 0%, rgba(12, 27, 58, 0.42) 44%, transparent 86%)',
            /* Section I -> II left/right staggered washes */
            'radial-gradient(ellipse 74% 22% at 14% 26%, rgba(17, 38, 82, 0.48) 0%, rgba(9, 21, 46, 0.26) 54%, transparent 86%)',
            'radial-gradient(ellipse 74% 22% at 86% 40%, rgba(17, 38, 82, 0.48) 0%, rgba(9, 21, 46, 0.26) 54%, transparent 86%)',
            /* Section II -> III mid-lower washes */
            'radial-gradient(ellipse 76% 22% at 20% 60%, rgba(16, 36, 78, 0.46) 0%, rgba(9, 21, 46, 0.24) 54%, transparent 86%)',
            'radial-gradient(ellipse 76% 22% at 82% 76%, rgba(16, 36, 78, 0.46) 0%, rgba(9, 21, 46, 0.24) 54%, transparent 86%)',
            /* Section IV & Footer grounding wash */
            'radial-gradient(ellipse 84% 18% at 50% 96%, rgba(16, 36, 76, 0.46) 0%, rgba(8, 18, 40, 0.28) 56%, transparent 92%)',
            /* Deep continuous vertical navy base */
            'linear-gradient(180deg, #060c18 0%, #09142a 14%, #081124 38%, #091328 64%, #081124 86%, #060b16 100%)',
          ].join(', '),
        }}
      />

      {/* 2. Sculpted Pitch-Black (#020408) Non-Dominant Contrast Accents & Architectural Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            /* Top recessed plinth shadow seamlessly transitioning from Hero marquee */
            'linear-gradient(to bottom, rgba(3, 5, 10, 0.94) 0%, rgba(3, 5, 10, 0.34) 2.2%, transparent 5.5%)',
            /* Bottom deep plinth vignette closing the Footer */
            'linear-gradient(to top, rgba(2, 4, 8, 0.92) 0%, rgba(2, 4, 8, 0.34) 3%, transparent 7%)',
            /* Outer top corner sculptural shadows */
            'radial-gradient(ellipse 28% 12% at 0% 0%, rgba(2, 4, 8, 0.82) 0%, transparent 74%)',
            'radial-gradient(ellipse 28% 12% at 100% 0%, rgba(2, 4, 8, 0.82) 0%, transparent 74%)',
            /* Subtle central shadow spine anchoring the main content blocks */
            'radial-gradient(ellipse 52% 22% at 50% 24%, rgba(2, 4, 8, 0.48) 0%, transparent 78%)',
            'radial-gradient(ellipse 52% 22% at 50% 58%, rgba(2, 4, 8, 0.46) 0%, transparent 78%)',
            'radial-gradient(ellipse 54% 18% at 50% 88%, rgba(2, 4, 8, 0.44) 0%, transparent 78%)',
          ].join(', '),
        }}
      />

      {/* 3. Continuous Crisp White & Pitch-Black Engraved Blueprint Grid (Sections I -> Footer) */}
      <div className="projects-blueprint-grid" />

      {/* 4. Upper Monumental Architectural Observatory SVG (Section I Canopy) */}
      <div className="absolute inset-x-0 top-0 mx-auto h-[660px] max-w-[1480px]">
        <svg
          viewBox="0 0 1440 660"
          preserveAspectRatio="xMidYMin slice"
          className="h-full w-full"
          fill="none"
          shapeRendering="geometricPrecision"
        >
          <defs>
            <linearGradient id="wingFadeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="68%" stopColor="#ffffff" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <mask id="wingFadeMask">
              <rect x="0" y="28" width="1440" height="390" fill="url(#wingFadeGrad)" />
            </mask>
          </defs>

          {/* Symmetrical Dark-Black Geometric Wing Facets & Architectural Louver Ribs */}
          <g mask="url(#wingFadeMask)">
            <polygon points="0,30 356,30 142,418 0,418" fill="#03060C" fillOpacity="0.54" />
            <polygon points="1440,30 1084,30 1298,418 1440,418" fill="#03060C" fillOpacity="0.54" />

            {flankRays.map((r) => (
              <g key={r.idx}>
                <line
                  x1={24 + r.step}
                  y1="32"
                  x2={-110 + r.step}
                  y2="420"
                  stroke="#020408"
                  strokeOpacity="0.9"
                  strokeWidth="2.2"
                />
                <line
                  x1={24 + r.step}
                  y1="30"
                  x2={-110 + r.step}
                  y2="418"
                  stroke="#F2EFE9"
                  strokeOpacity={r.idx === 0 || r.idx === 6 ? '0.24' : '0.11'}
                  strokeWidth="1"
                />
                <line
                  x1={1416 - r.step}
                  y1="32"
                  x2={1550 - r.step}
                  y2="420"
                  stroke="#020408"
                  strokeOpacity="0.9"
                  strokeWidth="2.2"
                />
                <line
                  x1={1416 - r.step}
                  y1="30"
                  x2={1550 - r.step}
                  y2="418"
                  stroke="#F2EFE9"
                  strokeOpacity={r.idx === 0 || r.idx === 6 ? '0.24' : '0.11'}
                  strokeWidth="1"
                />
              </g>
            ))}
          </g>

          {/* Carved Pitch-Black Shadow Offset + Alabaster-White Top Architrave Double Rules */}
          <line x1="56" y1="30" x2="1384" y2="30" stroke="#020408" strokeOpacity="0.96" strokeWidth="2.5" />
          <line x1="56" y1="28" x2="1384" y2="28" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1.2" />
          <line x1="112" y1="39" x2="1328" y2="39" stroke="#020408" strokeOpacity="0.88" strokeWidth="2" />
          <line x1="112" y1="37" x2="1328" y2="37" stroke="#F2EFE9" strokeOpacity="0.14" strokeWidth="1" />

          {/* Calibrated Architectural Frieze Graduation Ticks */}
          {lintelTicks.map((t) => (
            <line
              key={t.i}
              x1={t.x}
              y1="28"
              x2={t.x}
              y2={t.center ? '50' : t.major ? '43' : '35'}
              stroke="#FFFFFF"
              strokeOpacity={t.center ? '0.78' : t.major ? '0.38' : '0.16'}
              strokeWidth={t.center ? '1.6' : t.major ? '1.2' : '0.9'}
            />
          ))}

          {/* Center Pediment Apex Diamond */}
          <polygon
            points="720,15 728,28 720,41 712,28"
            fill="#020408"
            stroke="#FFFFFF"
            strokeOpacity="0.68"
            strokeWidth="1.35"
          />
          <circle cx="720" cy="28" r="2.2" fill="#FFFFFF" fillOpacity="0.88" />

          {/* Corner Architectural L-Brackets */}
          <g stroke="#020408" strokeOpacity="0.92" strokeWidth="3">
            <path d="M 57 62 L 57 30 L 89 30" />
            <path d="M 1383 62 L 1383 30 L 1351 30" />
          </g>
          <g stroke="#FFFFFF" strokeOpacity="0.44" strokeWidth="1.35">
            <path d="M 56 60 L 56 28 L 88 28" />
            <path d="M 1384 60 L 1384 28 L 1352 28" />
          </g>

          {/* Grand Celestial Vault Concentric Arcs */}
          <path
            d="M 180 587 A 540 540 0 0 1 1260 587"
            stroke="#020408"
            strokeOpacity="0.86"
            strokeWidth="3"
          />
          <path
            d="M 180 585 A 540 540 0 0 1 1260 585"
            stroke="#FFFFFF"
            strokeOpacity="0.26"
            strokeWidth="1.35"
          />
          <path
            d="M 225 585 A 495 495 0 0 1 1215 585"
            stroke="#F2EFE9"
            strokeOpacity="0.14"
            strokeWidth="1.1"
            strokeDasharray="4 9"
          />
          <path
            d="M 305 585 A 415 415 0 0 1 1135 585"
            stroke="#FFFFFF"
            strokeOpacity="0.17"
            strokeWidth="1.1"
          />

          {/* Azimuth Degree Graduation Notches */}
          {vaultTicks.map((t) => (
            <line
              key={t.i}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke="#FFFFFF"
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
            stroke="#FFFFFF"
            strokeOpacity="0.16"
            strokeWidth="1.1"
          />
          <ellipse
            cx="720"
            cy="275"
            rx="470"
            ry="136"
            transform="rotate(8 720 275)"
            stroke="#020408"
            strokeOpacity="0.72"
            strokeWidth="2.2"
          />
          <ellipse
            cx="720"
            cy="275"
            rx="470"
            ry="136"
            transform="rotate(8 720 275)"
            stroke="#F2EFE9"
            strokeOpacity="0.14"
            strokeWidth="1"
            strokeDasharray="5 9"
          />

          {/* Horizontal Horizon Datum Rule with Flanking Medallion Reticle Nodes */}
          <line x1="92" y1="277" x2="1348" y2="277" stroke="#020408" strokeOpacity="0.78" strokeWidth="2" />
          <line x1="92" y1="275" x2="1348" y2="275" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1" />

          {[250, 1190].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="275" r="24" fill="#020408" fillOpacity="0.65" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1.2" />
              <circle cx={cx} cy="275" r="14" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="2 4" />
              <line x1={cx - 34} y1="275" x2={cx + 34} y2="275" stroke="#FFFFFF" strokeOpacity="0.36" strokeWidth="1" />
              <line x1={cx} y1="241" x2={cx} y2="309" stroke="#FFFFFF" strokeOpacity="0.36" strokeWidth="1" />
              <polygon
                points={`${cx},269 ${cx + 6},275 ${cx},281 ${cx - 6},275`}
                fill="#FFFFFF"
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
              <circle cx={x} cy={y} r={idx < 2 ? '2' : '1.4'} fill="#FFFFFF" fillOpacity={idx < 2 ? '0.72' : '0.46'} />
              {idx < 2 && (
                <g stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="0.9">
                  <line x1={x - 7} y1={y} x2={x + 7} y2={y} />
                  <line x1={x} y1={y - 7} x2={x} y2={y + 7} />
                </g>
              )}
            </g>
          ))}

          {/* Crisp 4-Point White Engraved Zenith Star */}
          <g stroke="#020408" strokeOpacity="0.9" strokeWidth="3">
            <line x1="709" y1="74" x2="731" y2="74" />
            <line x1="720" y1="63" x2="720" y2="85" />
          </g>
          <g stroke="#FFFFFF" strokeOpacity="0.78" strokeWidth="1.2">
            <line x1="710" y1="74" x2="730" y2="74" />
            <line x1="720" y1="64" x2="720" y2="84" />
          </g>
          <circle cx="720" cy="74" r="2.2" fill="#FFFFFF" fillOpacity="0.92" />
        </svg>
      </div>

      {/* 5. Unbroken Full-Height Architectural White & Pitch-Black Double-Rule Side Pilasters (Section I -> Footer) */}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 w-full max-w-[1560px] -translate-x-1/2">
        <div
          className="absolute inset-y-12 left-2.5 hidden w-px xl:block"
          style={{
            background:
              'linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.28) 4%, rgba(255, 255, 255, 0.16) 50%, rgba(255, 255, 255, 0.24) 96%, transparent)',
          }}
        />
        <div
          className="absolute inset-y-12 left-[12px] hidden w-[2px] xl:block"
          style={{
            background:
              'linear-gradient(to bottom, transparent, rgba(2, 4, 8, 0.96) 5%, rgba(2, 4, 8, 0.92) 95%, transparent)',
          }}
        />
        <div
          className="absolute inset-y-24 left-[20px] hidden w-px xl:block"
          style={{
            background:
              'linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.11) 8%, rgba(255, 255, 255, 0.11) 92%, transparent)',
          }}
        />

        <div
          className="absolute inset-y-12 right-2.5 hidden w-px xl:block"
          style={{
            background:
              'linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.28) 4%, rgba(255, 255, 255, 0.16) 50%, rgba(255, 255, 255, 0.24) 96%, transparent)',
          }}
        />
        <div
          className="absolute inset-y-12 right-[12px] hidden w-[2px] xl:block"
          style={{
            background:
              'linear-gradient(to bottom, transparent, rgba(2, 4, 8, 0.96) 5%, rgba(2, 4, 8, 0.92) 95%, transparent)',
          }}
        />
        <div
          className="absolute inset-y-24 right-[20px] hidden w-px xl:block"
          style={{
            background:
              'linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.11) 8%, rgba(255, 255, 255, 0.11) 92%, transparent)',
          }}
        />
      </div>

      {/* 6. Lower-Section Celestial Meridian Compass & Pitch-Black/White Plinth (Closing Footer) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[520px] max-w-[1480px] opacity-85">
        <svg
          viewBox="0 0 1440 520"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full"
          fill="none"
          shapeRendering="geometricPrecision"
        >
          <circle cx="720" cy="488" r="410" stroke="#020408" strokeOpacity="0.78" strokeWidth="2.5" />
          <circle cx="720" cy="486" r="410" stroke="#FFFFFF" strokeOpacity="0.17" strokeWidth="1.2" />
          <circle cx="720" cy="486" r="392" stroke="#F2EFE9" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="3 10" />
          <circle cx="720" cy="486" r="256" stroke="#FFFFFF" strokeOpacity="0.11" strokeWidth="1" />
          {/* Bottom Plinth Rule */}
          <line x1="72" y1="490" x2="1368" y2="490" stroke="#020408" strokeOpacity="0.96" strokeWidth="2.6" />
          <line x1="72" y1="488" x2="1368" y2="488" stroke="#FFFFFF" strokeOpacity="0.26" strokeWidth="1.15" />
          <polygon
            points="720,480 727,488 720,496 713,488"
            fill="#020408"
            stroke="#FFFFFF"
            strokeOpacity="0.68"
            strokeWidth="1.25"
          />
          <circle cx="720" cy="488" r="1.8" fill="#FFFFFF" fillOpacity="0.86" />
        </svg>
      </div>
    </div>
  )
}
