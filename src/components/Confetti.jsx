import { useEffect } from 'react'
import { Flame } from './icons'

const COLORS = ['#f97316', '#22c55e', '#fb923c', '#facc15', '#f8fafc']

// Micro-célébration de milestone de streak (confetti léger + flamme qui pulse).
// Respecte prefers-reduced-motion (le CSS coupe les animations).
export default function Confetti({ value, onDone }) {
  useEffect(() => {
    const id = setTimeout(onDone, 3500)
    return () => clearTimeout(id)
  }, [onDone])

  const pieces = Array.from({ length: 40 })

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      {pieces.map((_, i) => {
        const left = Math.random() * 100
        const delay = Math.random() * 0.6
        const dur = 2.4 + Math.random() * 1.2
        const size = 6 + Math.random() * 6
        return (
          <span
            key={i}
            style={{
              position: 'absolute',
              left: `${left}%`,
              top: '-5vh',
              width: size,
              height: size * 1.6,
              background: COLORS[i % COLORS.length],
              borderRadius: 2,
              animation: `confetti-fall ${dur}s ${delay}s ease-in forwards`,
            }}
          />
        )
      })}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="pointer-events-auto flex flex-col items-center rounded-3xl border border-accent/40 bg-[var(--color-surface)]/95 px-8 py-6 text-center shadow-2xl backdrop-blur">
          <div className="flame-pulse text-[var(--color-primary)]">
            <Flame size={48} />
          </div>
          <div className="mt-2 font-display text-3xl font-bold">{value} jours !</div>
          <p className="mt-1 text-sm text-[var(--color-muted)]">Régularité de fer. Continue.</p>
        </div>
      </div>
    </div>
  )
}
