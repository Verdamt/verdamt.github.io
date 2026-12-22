import { useState } from 'react'
import type { Lang } from '../data/studio'

const ZERTA_SWATCHES = [
  { id: 'tron', label: 'Tron', hex: '#aacfd1' },
  { id: 'blade', label: 'Blade', hex: '#99aa99' },
  { id: 'red', label: 'Red', hex: '#ff6666' },
  { id: 'apollo', label: 'Apollo', hex: '#cccccc' },
  { id: 'chalkboard', label: 'Chalkboard', hex: '#ffffff' },
] as const

export function ZertaPreviewFrame({ lang }: { lang: Lang }) {
  const [themeIdx, setThemeIdx] = useState(0)
  const active = ZERTA_SWATCHES[themeIdx]

  return (
    <div
      className="frame-shadow relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-2xl border p-4 sm:p-5"
      style={{
        backgroundColor: '#0b0d0e',
        borderColor: 'var(--border-strong)',
      }}
    >
      {/* Window Header */}
      <div
        className="flex items-center justify-between border-b pb-2.5 font-mono text-[10px]"
        style={{ borderColor: 'rgba(255,255,255,0.08)' }}
      >
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full transition-colors"
            style={{ backgroundColor: active.hex }}
          />
          <span style={{ color: active.hex }}>ZERTA // WORKSTATION</span>
        </div>
        <div className="flex items-center gap-1.5" role="group" aria-label="Preview ZERTA themes">
          {ZERTA_SWATCHES.map((sw, i) => {
            const selected = i === themeIdx
            return (
              <button
                key={sw.id}
                type="button"
                onClick={() => setThemeIdx(i)}
                title={`${sw.label} theme`}
                aria-label={`Preview ${sw.label} theme`}
                aria-pressed={selected}
                className="h-2.5 w-2.5 rounded-full transition-transform cursor-pointer"
                style={{
                  backgroundColor: sw.hex,
                  opacity: selected ? 1 : 0.35,
                  transform: selected ? 'scale(1.22)' : 'scale(1)',
                }}
              />
            )
          })}
        </div>
      </div>

      {/* 3-Column Workstation Schematic */}
      <div className="my-3 grid flex-1 grid-cols-12 gap-2.5 overflow-hidden font-mono text-[9.5px] sm:text-[10px]">
        {/* Left Telemetry Rail */}
        <div
          className="col-span-3 flex flex-col justify-between rounded-lg border p-2.5"
          style={{
            backgroundColor: 'rgba(255,255,255,0.02)',
            borderColor: 'rgba(255,255,255,0.07)',
          }}
        >
          <div>
            <div className="text-[8.5px] uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
              TELEMETRY
            </div>
            <div className="mt-2 space-y-2">
              {[
                { k: 'CPU', w: '34%' },
                { k: 'MEM', w: '48%' },
                { k: 'GPU', w: '22%' },
              ].map((m) => (
                <div key={m.k}>
                  <div className="flex justify-between text-[8.5px]" style={{ color: 'var(--ink-2)' }}>
                    <span>{m.k}</span>
                    <span style={{ color: active.hex }}>{m.w}</span>
                  </div>
                  <div className="mt-1 h-1 w-full rounded-full bg-white/8">
                    <div
                      className="h-full rounded-full transition-colors"
                      style={{ width: m.w, backgroundColor: active.hex }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t pt-2 text-[8.5px]" style={{ borderColor: 'rgba(255,255,255,0.07)', color: 'var(--muted)' }}>
            <div>SOCKETS: <span style={{ color: active.hex }}>0</span></div>
            <div>UNSAFE: <span style={{ color: active.hex }}>0</span></div>
          </div>
        </div>

        {/* Center Native PTY Terminal */}
        <div
          className="col-span-6 flex flex-col justify-between rounded-lg border p-3"
          style={{
            backgroundColor: '#070809',
            borderColor: `color-mix(in srgb, ${active.hex} 28%, transparent)`,
          }}
        >
          <div className="space-y-1.5 leading-relaxed">
            <div style={{ color: 'var(--muted)' }}># native pty · alacritty_terminal</div>
            <div>
              <span style={{ color: active.hex }}>verdamt@linux</span>
              <span style={{ color: 'var(--muted)' }}>:~$ </span>
              <span style={{ color: 'var(--ink)' }}>zerta --check</span>
            </div>
            <div style={{ color: 'var(--ink-2)' }}>
              ✓ rust-native iced/wgpu renderer
            </div>
            <div style={{ color: 'var(--ink-2)' }}>
              ✓ offline-first · 0 listening sockets
            </div>
            <div style={{ color: 'var(--ink-2)' }}>
              ✓ theme: <span style={{ color: active.hex }}>{active.label.toLowerCase()}</span> · 19 keyboard layouts
            </div>
            <div className="pt-1">
              <span style={{ color: active.hex }}>verdamt@linux</span>
              <span style={{ color: 'var(--muted)' }}>:~$ </span>
              <span
                className="inline-block h-3 w-1.5 align-middle"
                style={{ backgroundColor: active.hex }}
              />
            </div>
          </div>

          <div
            className="flex items-center justify-between border-t pt-2 text-[8.5px]"
            style={{ borderColor: 'rgba(255,255,255,0.07)', color: 'var(--muted)' }}
          >
            <span>PTY READY</span>
            <span>107/107 TESTS</span>
          </div>
        </div>

        {/* Right WGSL 3D Globe Schematic */}
        <div
          className="col-span-3 flex flex-col items-center justify-between rounded-lg border p-2.5"
          style={{
            backgroundColor: 'rgba(255,255,255,0.02)',
            borderColor: 'rgba(255,255,255,0.07)',
          }}
        >
          <div className="w-full text-[8.5px] uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
            WGSL GLOBE
          </div>
          <svg viewBox="0 0 80 80" className="my-1 h-16 w-16 sm:h-20 sm:w-20" aria-hidden="true">
            <circle cx="40" cy="40" r="30" fill="none" stroke={active.hex} strokeOpacity="0.65" strokeWidth="1.2" />
            <ellipse cx="40" cy="40" rx="14" ry="30" fill="none" stroke={active.hex} strokeOpacity="0.4" strokeWidth="1" />
            <ellipse cx="40" cy="40" rx="25" ry="30" fill="none" stroke={active.hex} strokeOpacity="0.24" strokeWidth="0.9" />
            <line x1="10" y1="40" x2="70" y2="40" stroke={active.hex} strokeOpacity="0.4" strokeWidth="1" />
            <ellipse cx="40" cy="27" rx="26.5" ry="6" fill="none" stroke={active.hex} strokeOpacity="0.28" strokeWidth="0.9" />
            <ellipse cx="40" cy="53" rx="26.5" ry="6" fill="none" stroke={active.hex} strokeOpacity="0.28" strokeWidth="0.9" />
            <circle cx="52" cy="34" r="2.2" fill={active.hex} />
          </svg>
          <div className="w-full truncate text-center text-[8.5px]" style={{ color: 'var(--muted)' }}>
            OFFLINE LOCAL
          </div>
        </div>
      </div>

      {/* Bottom Status Strip */}
      <div
        className="flex items-center justify-between border-t pt-2 font-mono text-[9.5px]"
        style={{ borderColor: 'rgba(255,255,255,0.08)', color: 'var(--muted)' }}
      >
        <span>{lang === 'id' ? 'Klik titik tema di kanan atas' : 'Click theme dots above to preview'}</span>
        <span style={{ color: active.hex }}>GPL-3.0 · Linux x86_64</span>
      </div>
    </div>
  )
}
