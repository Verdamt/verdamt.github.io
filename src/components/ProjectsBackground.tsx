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
      {/* 1. Dominant Full Deep-Navy Base Canvas (rich regal obsidian-navy sweep matching VERDAMT Crest) */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            'radial-gradient(ellipse 92% 52% at 50% 6%, rgba(28, 60, 122, 0.72) 0%, rgba(16, 36, 76, 0.56) 44%, rgba(9, 20, 44, 0.34) 76%, transparent 100%)',
            'radial-gradient(ellipse 76% 48% at 14% 48%, rgba(22, 50, 106, 0.62) 0%, rgba(12, 28, 60, 0.34) 55%, transparent 86%)',
            'radial-gradient(ellipse 76% 48% at 86% 62%, rgba(22, 50, 106, 0.62) 0%, rgba(12, 28, 60, 0.34) 55%, transparent 86%)',
            'radial-gradient(ellipse 84% 42% at 50% 96%, rgba(20, 44, 94, 0.58) 0%, rgba(10, 22, 48, 0.36) 56%, transparent 92%)',
            'linear-gradient(180deg, #091326 0%, #0d1d3c 22%, #0b1833 56%, #0c1b38 84%, #081020 100%)',
          ].join(', '),
        }}
      />

      {/* 2. Sculpted Pitch-Black (#020408) Non-Dominant Contrast Accents & Architectural Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            /* Deep black museum plinth transitions at top & bottom borders */
            'linear-gradient(to bottom, rgba(3, 5, 10, 0.92) 0%, rgba(3, 5, 10, 0.32) 4.5%, transparent 11%)',
            'linear-gradient(to top, rgba(3, 5, 10, 0.94) 0%, rgba(3, 5, 10, 0.38) 5%, transparent 12%)',
            /* Crisp dark architectural outer corner shadows for sculpted depth */
            'radial-gradient(ellipse 30% 24% at 0% 0%, rgba(2, 4, 8, 0.78) 0%, transparent 74%)',
            'radial-gradient(ellipse 30% 24% at 100% 0%, rgba(2, 4, 8, 0.78) 0%, transparent 74%)',
            /* Subtle central dark shadow spine anchoring the showcase card stack */
            'radial-gradient(ellipse 52% 40% at 50% 60%, rgba(2, 4, 8, 0.5) 0%, transparent 78%)',
          ].join(', '),
        }}
      />

      {/* 3. Crisp White & Black Engraved Architectural Blueprint Grid */}
      <div className="projects-blueprint-grid" />

      {/* 4. Upper Monumental Architectural Observatory SVG (Pure White & Pitch-Black Linework on Full Navy) */}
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

          {/* Symmetrical Dark-Black Geometric Wing Facets & Architectural Louver Ribs (smooth bottom fade into navy) */}
          <g mask="url(#wingFadeMask)">
            <polygon points="0,30 356,30 142,418 0,418" fill="#03060C" fillOpacity="0.48" />
            <polygon points="1440,30 1084,30 1298,418 1440,418" fill="#03060C" fillOpacity="0.48" />

            {/* Diagonal Architectural Sightlines & Geometric Wing Ribs (White + Carved Black Shadow Offset) */}
            {flankRays.map((r) => (
              <g key={r.idx}>
                {/* Left architectural rib */}
                <line
                  x1={24 + r.step}
                  y1="32"
                  x2={-110 + r.step}
                  y2="420"
                  stroke="#020408"
                  strokeOpacity="0.88"
                  strokeWidth="2.2"
                />
                <line
                  x1={24 + r.step}
                  y1="30"
                  x2={-110 + r.step}
                  y2="418"
                  stroke="#F2EFE9"
                  strokeOpacity={r.idx === 0 || r.idx === 6 ? '0.32' : '0.15'}
                  strokeWidth="1"
                />
                {/* Right architectural rib */}
                <line
                  x1={1416 - r.step}
                  y1="32"
                  x2={1550 - r.step}
                  y2="420"
                  stroke="#020408"
                  strokeOpacity="0.88"
                  strokeWidth="2.2"
                />
                <line
                  x1={1416 - r.step}
                  y1="30"
                  x2={1550 - r.step}
                  y2="418"
                  stroke="#F2EFE9"
                  strokeOpacity={r.idx === 0 || r.idx === 6 ? '0.32' : '0.15'}
                  strokeWidth="1"
                />
              </g>
            ))}
          </g>

          {/* Carved Pitch-Black Shadow Offset + Razor-Sharp Alabaster-White Top Architrave Double Rules */}
          <line x1="56" y1="30" x2="1384" y2="30" stroke="#020408" strokeOpacity="0.96" strokeWidth="2.5" />
          <line x1="56" y1="28" x2="1384" y2="28" stroke="#FFFFFF" strokeOpacity="0.42" strokeWidth="1.2" />
          <line x1="112" y1="39" x2="1328" y2="39" stroke="#020408" strokeOpacity="0.86" strokeWidth="2" />
          <line x1="112" y1="37" x2="1328" y2="37" stroke="#F2EFE9" strokeOpacity="0.18" strokeWidth="1" />

          {/* Calibrated Architectural Frieze Graduation Ticks (White & Soft Ivory) */}
          {lintelTicks.map((t) => (
            <line
              key={t.i}
              x1={t.x}
              y1="28"
              x2={t.x}
              y2={t.center ? '50' : t.major ? '43' : '35'}
              stroke="#FFFFFF"
              strokeOpacity={t.center ? '0.92' : t.major ? '0.48' : '0.2'}
              strokeWidth={t.center ? '1.6' : t.major ? '1.2' : '0.9'}
            />
          ))}

          {/* Center Pediment Apex Diamond (Pitch-Black Core + Crisp White Edge) */}
          <polygon
            points="720,15 728,28 720,41 712,28"
            fill="#020408"
            stroke="#FFFFFF"
            strokeOpacity="0.82"
            strokeWidth="1.35"
          />
          <circle cx="720" cy="28" r="2.2" fill="#FFFFFF" fillOpacity="0.96" />

          {/* Corner Architectural L-Brackets + Pitch-Black Recessed Drop */}
          <g stroke="#020408" strokeOpacity="0.92" strokeWidth="3">
            <path d="M 57 62 L 57 30 L 89 30" />
            <path d="M 1383 62 L 1383 30 L 1351 30" />
          </g>
          <g stroke="#FFFFFF" strokeOpacity="0.56" strokeWidth="1.35">
            <path d="M 56 60 L 56 28 L 88 28" />
            <path d="M 1384 60 L 1384 28 L 1352 28" />
          </g>

          {/* Grand Celestial Vault Concentric Arcs (Crisp White + Carved Black Shadow + Dashed Meridians) */}
          <path
            d="M 180 587 A 540 540 0 0 1 1260 587"
            stroke="#020408"
            strokeOpacity="0.82"
            strokeWidth="3"
          />
          <path
            d="M 180 585 A 540 540 0 0 1 1260 585"
            stroke="#FFFFFF"
            strokeOpacity="0.34"
            strokeWidth="1.35"
          />
          <path
            d="M 225 585 A 495 495 0 0 1 1215 585"
            stroke="#F2EFE9"
            strokeOpacity="0.18"
            strokeWidth="1.1"
            strokeDasharray="4 9"
          />
          <path
            d="M 305 585 A 415 415 0 0 1 1135 585"
            stroke="#FFFFFF"
            strokeOpacity="0.22"
            strokeWidth="1.1"
          />

          {/* Azimuth Degree Graduation Notches along the Outer Celestial Vault */}
          {vaultTicks.map((t) => (
            <line
              key={t.i}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke="#FFFFFF"
              strokeOpacity={t.major ? '0.54' : '0.22'}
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
            strokeOpacity="0.18"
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
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="5 9"
          />

          {/* Horizontal Horizon Datum Rule with Flanking Reticle Nodes */}
          <line x1="92" y1="277" x2="1348" y2="277" stroke="#020408" strokeOpacity="0.78" strokeWidth="2" />
          <line x1="92" y1="275" x2="1348" y2="275" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1" />

          {/* Left & Right Symmetrical White/Black Architectural Medallion Nodes on the Horizon Axis */}
          {[250, 1190].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="275" r="24" fill="#020408" fillOpacity="0.65" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1.2" />
              <circle cx={cx} cy="275" r="14" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="2 4" />
              <line x1={cx - 34} y1="275" x2={cx + 34} y2="275" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1" />
              <line x1={cx} y1="241" x2={cx} y2="309" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1" />
              <polygon
                points={`${cx},269 ${cx + 6},275 ${cx},281 ${cx - 6},275`}
                fill="#FFFFFF"
                fillOpacity="0.88"
              />
            </g>
          ))}

          {/* Precision Crosshair Reticles & Crisp White Starlight Glints */}
          {[
            [442, 118],
            [998, 118],
            [354, 198],
            [1086, 198],
            [522, 76],
            [918, 76],
          ].map(([x, y], idx) => (
            <g key={idx}>
              <circle cx={x} cy={y} r={idx < 2 ? '2' : '1.4'} fill="#FFFFFF" fillOpacity={idx < 2 ? '0.78' : '0.52'} />
              {idx < 2 && (
                <g stroke="#FFFFFF" strokeOpacity="0.34" strokeWidth="0.9">
                  <line x1={x - 7} y1={y} x2={x + 7} y2={y} />
                  <line x1={x} y1={y - 7} x2={x} y2={y + 7} />
                </g>
              )}
            </g>
          ))}

          {/* Crisp 4-Point White Engraved Zenith Star directly above Section Eyebrow */}
          <g stroke="#020408" strokeOpacity="0.9" strokeWidth="3">
            <line x1="709" y1="74" x2="731" y2="74" />
            <line x1="720" y1="63" x2="720" y2="85" />
          </g>
          <g stroke="#FFFFFF" strokeOpacity="0.82" strokeWidth="1.2">
            <line x1="710" y1="74" x2="730" y2="74" />
            <line x1="720" y1="64" x2="720" y2="84" />
          </g>
          <circle cx="720" cy="74" r="2.2" fill="#FFFFFF" fillOpacity="0.96" />
        </svg>
      </div>

      {/* 5. Full-Height Architectural White & Pitch-Black Double-Rule Side Pilasters */}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 w-full max-w-[1440px] -translate-x-1/2">
        {/* Left Double Pilaster (Crisp White Hairline + Deep Pitch-Black Shadow Groove + Accent Nodes) */}
        <div
          className="absolute inset-y-12 left-4 hidden w-px xl:block"
          style={{
            background:
              'linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.36) 12%, rgba(255, 255, 255, 0.22) 50%, rgba(255, 255, 255, 0.32) 88%, transparent)',
          }}
        />
        <div
          className="absolute inset-y-12 left-[18px] hidden w-[2px] xl:block"
          style={{
            background:
              'linear-gradient(to bottom, transparent, rgba(2, 4, 8, 0.96) 14%, rgba(2, 4, 8, 0.92) 86%, transparent)',
          }}
        />
        <div
          className="absolute inset-y-24 left-[28px] hidden w-px xl:block"
          style={{
            background:
              'linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.14) 20%, rgba(255, 255, 255, 0.14) 80%, transparent)',
          }}
        />

        {/* Right Double Pilaster */}
        <div
          className="absolute inset-y-12 right-4 hidden w-px xl:block"
          style={{
            background:
              'linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.36) 12%, rgba(255, 255, 255, 0.22) 50%, rgba(255, 255, 255, 0.32) 88%, transparent)',
          }}
        />
        <div
          className="absolute inset-y-12 right-[18px] hidden w-[2px] xl:block"
          style={{
            background:
              'linear-gradient(to bottom, transparent, rgba(2, 4, 8, 0.96) 14%, rgba(2, 4, 8, 0.92) 86%, transparent)',
          }}
        />
        <div
          className="absolute inset-y-24 right-[28px] hidden w-px xl:block"
          style={{
            background:
              'linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.14) 20%, rgba(255, 255, 255, 0.14) 80%, transparent)',
          }}
        />
      </div>

      {/* 6. Mid-Section Subtle Architectural Divider Rings (Peeking cleanly between Card 1 & Card 2) */}
      <div className="pointer-events-none absolute inset-x-0 top-[54%] mx-auto h-[320px] max-w-[1440px] -translate-y-1/2 opacity-80">
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          fill="none"
          shapeRendering="geometricPrecision"
        >
          <line x1="40" y1="162" x2="1400" y2="162" stroke="#020408" strokeOpacity="0.9" strokeWidth="2.4" />
          <line x1="40" y1="160" x2="1400" y2="160" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />
          <circle cx="720" cy="160" r="140" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="4 8" />
          <polygon points="36,154 42,160 36,166 30,160" fill="#020408" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.1" />
          <polygon points="1404,154 1410,160 1404,166 1398,160" fill="#020408" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.1" />
        </svg>
      </div>

      {/* 7. Lower-Section Celestial Meridian Compass & Pitch-Black/White Plinth */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[520px] max-w-[1440px] opacity-90">
        <svg
          viewBox="0 0 1440 520"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full"
          fill="none"
          shapeRendering="geometricPrecision"
        >
          <circle cx="720" cy="488" r="410" stroke="#020408" strokeOpacity="0.72" strokeWidth="2.5" />
          <circle cx="720" cy="486" r="410" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.2" />
          <circle cx="720" cy="486" r="392" stroke="#F2EFE9" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="3 10" />
          <circle cx="720" cy="486" r="256" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1" />
          {/* Bottom Plinth Rule (Carved Black + Crisp White + Diamond Anchor) */}
          <line x1="72" y1="490" x2="1368" y2="490" stroke="#020408" strokeOpacity="0.96" strokeWidth="2.6" />
          <line x1="72" y1="488" x2="1368" y2="488" stroke="#FFFFFF" strokeOpacity="0.34" strokeWidth="1.15" />
          <polygon
            points="720,480 727,488 720,496 713,488"
            fill="#020408"
            stroke="#FFFFFF"
            strokeOpacity="0.78"
            strokeWidth="1.25"
          />
          <circle cx="720" cy="488" r="1.8" fill="#FFFFFF" fillOpacity="0.92" />
        </svg>
      </div>
    </div>
  )
}
