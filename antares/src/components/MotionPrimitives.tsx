import { type MouseEvent, type ReactNode, useEffect, useRef, useState } from 'react'

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = barRef.current
    if (!el) return
    let raf = 0

    const update = () => {
      raf = 0
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0
      el.style.transform = `scaleX(${progress.toFixed(4)})`
    }

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] origin-left will-change-transform"
      style={{
        transform: 'scaleX(0)',
        background:
          'linear-gradient(90deg, rgba(126, 168, 140, 0.6) 0%, rgba(200, 174, 116, 0.9) 62%, rgba(230, 209, 158, 1) 100%)',
      }}
    />
  )
}

export function CornerTicks() {
  return (
    <>
      <span aria-hidden="true" className="corner-tick corner-tick-tl" />
      <span aria-hidden="true" className="corner-tick corner-tick-tr" />
      <span aria-hidden="true" className="corner-tick corner-tick-bl" />
      <span aria-hidden="true" className="corner-tick corner-tick-br" />
    </>
  )
}

const DIVIDER_TICKS = Array.from({ length: 33 }, (_, i) => {
  const x = 240 + i * 30
  const major = i % 4 === 0
  const center = i === 16
  return { i, x, major, center }
})

export function SectionDivider({ compact = false }: { compact?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative mx-auto mb-6 w-full max-w-[1480px] select-none overflow-hidden sm:mb-8 ${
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
        <path
          d="M 300 112 A 480 480 0 0 1 1140 112"
          stroke="#c8ae74"
          strokeOpacity="0.14"
          strokeWidth="1"
          strokeDasharray="4 9"
        />
        <ellipse
          cx="720"
          cy="112"
          rx="310"
          ry="58"
          stroke="#9bc0a7"
          strokeOpacity="0.12"
          strokeWidth="1"
        />

        <line x1="56" y1="30" x2="1384" y2="30" stroke="#050102" strokeOpacity="0.96" strokeWidth="2.5" />
        <line x1="56" y1="28" x2="1384" y2="28" stroke="#e6d19e" strokeOpacity="0.34" strokeWidth="1.15" />
        <line x1="140" y1="39" x2="1300" y2="39" stroke="#050102" strokeOpacity="0.86" strokeWidth="2" />
        <line x1="140" y1="37" x2="1300" y2="37" stroke="#c8ae74" strokeOpacity="0.16" strokeWidth="1" />

        {DIVIDER_TICKS.map((t) => (
          <line
            key={t.i}
            x1={t.x}
            y1="28"
            x2={t.x}
            y2={t.center ? '50' : t.major ? '42' : '35'}
            stroke={t.center ? '#9bc0a7' : '#e6d19e'}
            strokeOpacity={t.center ? '0.82' : t.major ? '0.38' : '0.16'}
            strokeWidth={t.center ? '1.5' : t.major ? '1.15' : '0.9'}
          />
        ))}

        <polygon points="56,22 62,28 56,34 50,28" fill="#0b0203" stroke="#e6d19e" strokeOpacity="0.52" strokeWidth="1.1" />
        <polygon points="1384,22 1390,28 1384,34 1378,28" fill="#0b0203" stroke="#e6d19e" strokeOpacity="0.52" strokeWidth="1.1" />

        <polygon
          points="720,15 728,28 720,41 712,28"
          fill="#0b0203"
          stroke="#e6d19e"
          strokeOpacity="0.76"
          strokeWidth="1.35"
        />
        <circle cx="720" cy="28" r="2.1" fill="#e6d19e" fillOpacity="0.92" />

        <g stroke="#050102" strokeOpacity="0.9" strokeWidth="3">
          <line x1="710" y1="74" x2="730" y2="74" />
          <line x1="720" y1="64" x2="720" y2="84" />
        </g>
        <g stroke="#e6d19e" strokeOpacity="0.82" strokeWidth="1.15">
          <line x1="711" y1="74" x2="729" y2="74" />
          <line x1="720" y1="65" x2="720" y2="83" />
        </g>
        <circle cx="720" cy="74" r="2" fill="#fff3cf" fillOpacity="0.94" />

        <circle cx="520" cy="74" r="1.5" fill="#9bc0a7" fillOpacity="0.5" />
        <circle cx="920" cy="74" r="1.5" fill="#9bc0a7" fillOpacity="0.5" />
      </svg>
    </div>
  )
}

export function SectionEyebrow({ roman, label }: { roman: string; label: string }) {
  return (
    <div className="inline-flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.22em] uppercase">
      <span
        className="h-px w-6"
        style={{ backgroundColor: 'rgba(200, 174, 116, 0.38)' }}
      />
      <span style={{ color: 'var(--gold-bright)' }}>{roman}</span>
      <span aria-hidden="true" style={{ color: 'var(--sage)' }}>
        ◇
      </span>
      <span style={{ color: 'var(--ink-2)' }}>{label}</span>
      <span
        className="h-px w-6"
        style={{ backgroundColor: 'rgba(200, 174, 116, 0.38)' }}
      />
    </div>
  )
}

export function PedimentRule() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto mt-5 flex max-w-[240px] items-center justify-center gap-3"
    >
      <span
        className="h-px flex-1"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(200, 174, 116, 0.4))',
        }}
      />
      <span
        className="h-1.5 w-1.5 rotate-45 border"
        style={{ borderColor: 'var(--gold)' }}
      />
      <span
        className="h-px flex-1"
        style={{
          background:
            'linear-gradient(90deg, rgba(200, 174, 116, 0.4), transparent)',
        }}
      />
    </div>
  )
}

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      node.getBoundingClientRect().top < window.innerHeight + 120
    ) {
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting || (entry && entry.boundingClientRect.top < window.innerHeight)) {
          setVisible(true)
          io.disconnect()
        }
      },
      { rootMargin: '120px 0px', threshold: 0 }
    )
    io.observe(node)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal-in-view ${visible ? 'is-visible' : ''} ${className}`}
      style={delay > 0 ? { transitionDelay: `${Math.round(delay * 1000)}ms` } : undefined}
    >
      {children}
    </div>
  )
}

export function SpotlightCard({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
  }

  return (
    <div onMouseMove={onMove} className={`spotlight-card ${className}`}>
      {children}
    </div>
  )
}
