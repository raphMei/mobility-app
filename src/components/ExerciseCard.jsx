import { useEffect, useState } from 'react'
import { doseLabel } from '../data/routine'
import { Play, SkipForward, Check, ChevronRight, Clock } from './icons'
import Timer from './Timer'

// Vignette/illustration de repli quand pas d'image (svg_key fallback)
function ExerciseGlyph() {
  return (
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent-soft">
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="12" cy="5" r="2" />
        <path d="M12 7v6M12 13l-3 5M12 13l3 5M7 10l5-1 5 1" />
      </svg>
    </div>
  )
}

export default function ExerciseCard({ exercise, status, onDone, onSkip, onOpen, readOnly = false }) {
  const [active, setActive] = useState(false)

  // "Commencer cet exercice" depuis la modale détail (désactivé en lecture seule)
  useEffect(() => {
    if (readOnly) return
    const onStart = (e) => {
      if (e.detail?.id === exercise.id) setActive(true)
    }
    window.addEventListener('start-exercise', onStart)
    return () => window.removeEventListener('start-exercise', onStart)
  }, [exercise.id, readOnly])

  // --- Aperçu (autre jour) : carte d'info, sans action ni statut ---
  if (readOnly) {
    return (
      <button onClick={onOpen} className="flex w-full items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3 text-left">
        <ExerciseGlyph />
        <div className="min-w-0 flex-1">
          <div className="truncate font-semibold leading-tight">{exercise.name}</div>
          <div className="tabular mt-1 text-xs text-[var(--color-muted)]">{doseLabel(exercise)}</div>
        </div>
        <ChevronRight size={18} className="shrink-0 text-[var(--color-faint)]" />
      </button>
    )
  }

  // --- État complété : compact, check vert, nom barré léger ---
  if (status === 'DONE') {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/60 px-4 py-3">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-success)] text-black">
          <Check size={16} />
        </div>
        <span className="text-sm font-medium text-[var(--color-muted)] line-through decoration-[var(--color-faint)]">
          {exercise.name}
        </span>
      </div>
    )
  }

  // --- État skippé : grisé, icône skip ---
  if (status === 'SKIPPED') {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-dashed border-[var(--color-border)] px-4 py-3 opacity-60">
        <div className="flex h-7 w-7 items-center justify-center rounded-full text-[var(--color-faint)]">
          <SkipForward size={16} />
        </div>
        <span className="text-sm text-[var(--color-faint)]">{exercise.name}</span>
        <button
          onClick={() => onDone()}
          className="ml-auto text-xs font-semibold text-accent"
        >
          Reprendre
        </button>
      </div>
    )
  }

  // --- État actif : timer in-situ ---
  if (active) {
    return (
      <Timer
        exercise={exercise}
        onDone={() => {
          setActive(false)
          onDone()
        }}
        onCancel={() => setActive(false)}
      />
    )
  }

  // --- État normal ---
  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
      <button onClick={onOpen} className="flex w-full items-center gap-3 text-left">
        <ExerciseGlyph />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1 font-semibold leading-tight">
            <span className="truncate">{exercise.name}</span>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[var(--color-muted)]">
            <span className="tabular">{doseLabel(exercise)}</span>
            {exercise.recoverySeconds ? (
              <span className="inline-flex items-center gap-1 text-[var(--color-faint)]">
                <Clock size={12} /> récup {exercise.recoverySeconds}s
              </span>
            ) : null}
          </div>
        </div>
        <ChevronRight size={18} className="shrink-0 text-[var(--color-faint)]" />
      </button>

      <div className="mt-3 flex gap-2">
        <button
          onClick={() => setActive(true)}
          className="flex h-11 flex-[2] items-center justify-center gap-2 rounded-xl bg-accent font-bold text-black transition-transform active:scale-[0.98]"
        >
          <Play size={18} /> Démarrer
        </button>
        <button
          onClick={onSkip}
          className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--color-border)] text-sm font-semibold text-[var(--color-muted)] transition-colors hover:text-[var(--color-fg)]"
        >
          <SkipForward size={16} /> Passer
        </button>
      </div>
    </div>
  )
}
