export function ProjectsBackground() {
  // Subtle classical frieze tick marks along the upper pediment lintel
  const lintelTicks = Array.from({ length: 37 }, (_, i) => {
    const x = 180 + i * 30
    const major = i % 6 === 0
    const center = i === 18
    return { i, x, major, center }
  })

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* 1. Hero-Matched Dominant Base Atmosphere (Obsidian #07080B + Deep Midnight Navy Wash) */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            'radial-gradient(ellipse 84% 44% at 50% 10%, rgba(22, 48, 100, 0.56) 0%, rgba(12, 24, 52, 0.28) 48%, transparent 82%)',
            'radial-gradient(ellipse 64% 40% at 18% 58%, rgba(20, 42, 86, 0.34) 0%, rgba(11, 22, 46, 0.14) 54%, transparent 82%)',
            'radial-gradient(ellipse 64% 40% at 84% 74%, rgba(20, 42, 86, 0.34) 0%, rgba(11, 22, 46, 0.14) 54%, transparent 82%)',
            'radial-gradient(ellipse 46% 28% at 50% 94%, rgba(16, 34, 72, 0.28) 0%, transparent 78%)',
          ].join(', '),
        }}
      />

      {/* Subtle Warm Antique-Gold Upper Canopy Glint */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 22% at 50% 6%, rgba(200, 174, 116, 0.085) 0%, transparent 74%)',
        }}
      />

      {/* 2. Non-Dominant Pitch-Black (#020305) Sculptural Depth & Chiaroscuro Grounding */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            /* Top recessed pitch-black museum gallery lintel shadow */
            'linear-gradient(to bottom, rgba(2, 3, 5, 0.88) 0%, rgba(2, 3, 5, 0.22) 7%, transparent 16%)',
            /* Sculpted pitch-black chiaroscuro depth pools behind Atlas & Winged Deity */
            'radial-gradient(ellipse 22% 24% at 12% 14%, rgba(2, 3, 5, 0.84) 0%, transparent 74%)',
            'radial-gradient(ellipse 22% 24% at 88% 14%, rgba(2, 3, 5, 0.84) 0%, transparent 74%)',
            /* Recessed pitch-black architectural shadow trough behind the lower card stack */
            'radial-gradient(ellipse 58% 42% at 50% 62%, rgba(2, 3, 5, 0.64) 0%, transparent 78%)',
            /* Bottom pitch-black plinth shadow closing Section I cleanly */
            'linear-gradient(to top, rgba(2, 3, 5, 0.92) 0%, rgba(2, 3, 5, 0.34) 6%, transparent 16%)',
          ].join(', '),
        }}
      />

      {/* 3. Hero-Harmonized Architectural Blueprint Grid */}
      <div className="projects-blueprint-grid" />

      {/* 4. Full-Body Classical Mythology Guardian Reliefs (Atlas Left + Winged Deity Right) */}
      <div className="projects-pantheon-stage">
        <img
          src="./assets/myth-atlas.webp"
          alt=""
          width={480}
          height={756}
          loading="lazy"
          decoding="async"
          className="projects-myth-atlas"
        />
        <img
          src="./assets/myth-deity.webp"
          alt=""
          width={480}
          height={756}
          loading="lazy"
          decoding="async"
          className="projects-myth-deity"
        />

        {/* Subtle readability cushion only on md tablet range where statues sit closer to center */}
        <div
          className="absolute inset-0 hidden md:block xl:hidden"
          style={{
            background:
              'radial-gradient(ellipse 46% 64% at 50% 48%, rgba(7, 8, 11, 0.56) 0%, rgba(7, 8, 11, 0.16) 64%, transparent 88%)',
          }}
        />
      </div>

      {/* 5. Classical Temple Pediment, Celestial Vault & Alabaster-White / Gold Engraved Geometry */}
      <div className="absolute inset-x-0 top-0 mx-auto h-[580px] max-w-[1480px]">
        <svg
          viewBox="0 0 1440 580"
          preserveAspectRatio="xMidYMin slice"
          className="h-full w-full"
          fill="none"
          shapeRendering="geometricPrecision"
        >
          {/* Carved Pitch-Black Shadow Offset + Alabaster-White & Antique-Gold Top Architrave Rules */}
          <line x1="72" y1="29" x2="1368" y2="29" stroke="#020305" strokeOpacity="0.92" strokeWidth="2" />
          <line x1="72" y1="28" x2="1368" y2="28" stroke="#F2EFE9" strokeOpacity="0.24" strokeWidth="1" />
          <line x1="120" y1="36" x2="1320" y2="36" stroke="#C8AE74" strokeOpacity="0.3" strokeWidth="1" />

          {/* Precision Classical Frieze Graduation Ticks (Alabaster-White + Gold) */}
          {lintelTicks.map((t) => (
            <line
              key={t.i}
              x1={t.x}
              y1="28"
              x2={t.x}
              y2={t.center ? '46' : t.major ? '40' : '34'}
              stroke={t.center ? '#F2EFE9' : t.major ? '#F2EFE9' : '#C8AE74'}
              strokeOpacity={t.center ? '0.72' : t.major ? '0.36' : '0.22'}
              strokeWidth={t.center ? '1.5' : '1'}
            />
          ))}

          {/* Center Pediment Apex Diamond (Alabaster-White Specular Glint) */}
          <polygon
            points="720,16 726,28 720,40 714,28"
            fill="#020305"
            stroke="#F2EFE9"
            strokeOpacity="0.62"
            strokeWidth="1.2"
          />
          <circle cx="720" cy="28" r="2" fill="#F2EFE9" fillOpacity="0.9" />

          {/* Classical Celestial Vault Arcs Bridging Atlas (Left) and Winged Deity (Right) */}
          <path
            d="M 280 510 A 475 475 0 0 1 1160 510"
            stroke="#F2EFE9"
            strokeOpacity="0.18"
            strokeWidth="1.1"
          />
          <path
            d="M 320 510 A 435 435 0 0 1 1120 510"
            stroke="#C8AE74"
            strokeOpacity="0.26"
            strokeWidth="1.15"
            strokeDasharray="4 8"
          />
          <ellipse
            cx="720"
            cy="248"
            rx="330"
            ry="124"
            stroke="#C8AE74"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="3 10"
          />

          {/* Sparse Alabaster-White Starlight Glints in the Center Obsidian-Navy Sky */}
          <g fill="#F2EFE9">
            <circle cx="516" cy="96" r="1.5" fillOpacity="0.6" />
            <circle cx="924" cy="96" r="1.5" fillOpacity="0.6" />
            <circle cx="602" cy="64" r="1.15" fillOpacity="0.45" />
            <circle cx="838" cy="64" r="1.15" fillOpacity="0.45" />
            <circle cx="474" cy="186" r="1.35" fillOpacity="0.48" />
            <circle cx="966" cy="186" r="1.35" fillOpacity="0.48" />
          </g>

          {/* Crisp 4-point White Engraved Zenith Star above Section Eyebrow */}
          <g stroke="#F2EFE9" strokeOpacity="0.54" strokeWidth="1">
            <line x1="712" y1="68" x2="728" y2="68" />
            <line x1="720" y1="60" x2="720" y2="76" />
          </g>
          <circle cx="720" cy="68" r="2" fill="#F2EFE9" fillOpacity="0.88" />

          {/* Corner Architectural Pier Brackets (White + Black Chiaroscuro Framing) */}
          <g stroke="#F2EFE9" strokeOpacity="0.3" strokeWidth="1.2">
            <path d="M 56 54 L 56 28 L 82 28" />
            <path d="M 1384 54 L 1384 28 L 1358 28" />
          </g>
        </svg>
      </div>

      {/* 6. Full-Height Architectural Ionic Pilaster Side Rails */}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 w-full max-w-[1440px] -translate-x-1/2">
        <div
          className="absolute inset-y-12 left-4 hidden w-px xl:block"
          style={{
            background:
              'linear-gradient(to bottom, transparent, rgba(242, 239, 233, 0.22) 14%, rgba(200, 174, 116, 0.24) 50%, rgba(242, 239, 233, 0.16) 86%, transparent)',
          }}
        />
        <div
          className="absolute inset-y-12 left-[22px] hidden w-px xl:block"
          style={{
            background:
              'linear-gradient(to bottom, transparent, rgba(2, 3, 5, 0.92) 18%, rgba(2, 3, 5, 0.88) 82%, transparent)',
          }}
        />
        <div
          className="absolute inset-y-12 right-4 hidden w-px xl:block"
          style={{
            background:
              'linear-gradient(to bottom, transparent, rgba(242, 239, 233, 0.22) 14%, rgba(200, 174, 116, 0.24) 50%, rgba(242, 239, 233, 0.16) 86%, transparent)',
          }}
        />
        <div
          className="absolute inset-y-12 right-[22px] hidden w-px xl:block"
          style={{
            background:
              'linear-gradient(to bottom, transparent, rgba(2, 3, 5, 0.92) 18%, rgba(2, 3, 5, 0.88) 82%, transparent)',
          }}
        />
      </div>

      {/* 7. Lower-Section Subtle Classical Meridian Compass SVG */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[520px] max-w-[1440px] opacity-80">
        <svg
          viewBox="0 0 1440 520"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full"
          fill="none"
          shapeRendering="geometricPrecision"
        >
          <circle cx="720" cy="480" r="390" stroke="#C8AE74" strokeOpacity="0.14" strokeWidth="1.2" />
          <circle cx="720" cy="480" r="376" stroke="#F2EFE9" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="3 10" />
          <circle cx="720" cy="480" r="248" stroke="#C8AE74" strokeOpacity="0.12" strokeWidth="1" />
          <line x1="120" y1="488" x2="1320" y2="488" stroke="#F2EFE9" strokeOpacity="0.18" strokeWidth="1" />
          <line x1="120" y1="490" x2="1320" y2="490" stroke="#020305" strokeOpacity="0.92" strokeWidth="2" />
          <polygon points="720,482 725,488 720,494 715,488" fill="#F2EFE9" fillOpacity="0.56" />
        </svg>
      </div>
    </div>
  )
}
