import { useEffect, useRef, useState } from 'react'
import { buildPlan, fmtTime } from '../lib/timerPlan'
import { Play, Pause, Check, X } from './icons'

// Timer in-situ d'un exercice : déroule le plan d'étapes, gère pause,
// récup auto, et appelle onDone() quand toutes les étapes sont terminées.
export default function Timer({ exercise, onDone, onCancel }) {
  const plan = useRef(buildPlan(exercise)).current
  const [idx, setIdx] = useState(0)
  const [remaining, setRemaining] = useState(() => plan[0]?.seconds ?? 0)
  const [paused, setPaused] = useState(false)

  const step = plan[idx]
  const isTimerStep = step?.kind === 'timer' || step?.kind === 'recovery'

  // décrément du compte à rebours
  useEffect(() => {
    if (!isTimerStep || paused) return
    if (remaining <= 0) {
      next()
      return
    }
    const id = setTimeout(() => setRemaining((r) => r - 1), 1000)
    return () => clearTimeout(id)
  }, [remaining, paused, idx, isTimerStep])

  function next() {
    if (idx + 1 >= plan.length) {
      onDone()
      return
    }
    const n = idx + 1
    setIdx(n)
    setRemaining(plan[n]?.seconds ?? 0)
    setPaused(false)
  }

  const isRecovery = step?.kind === 'recovery'
  const danger = isTimerStep && remaining <= 5 && remaining > 0
  const progress = step?.seconds ? 1 - remaining / step.seconds : 0

  return (
    <div className="rounded-2xl border border-accent/40 bg-[var(--color-surface-2)] p-5">
      {/* étape courante */}
      <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide">
        <span className={isRecovery ? 'text-[var(--color-muted)]' : 'text-accent'}>
          {isRecovery ? 'Récupération' : step?.title}
        </span>
        <span className="tabular text-[var(--color-faint)]">
          {idx + 1}/{plan.length}
        </span>
      </div>
      {step?.sub && !isRecovery && (
        <div className="mt-0.5 text-xs text-[var(--color-muted)]">{step.sub}</div>
      )}

      {/* grand timer ou bouton manuel */}
      <div className="my-5 flex flex-col items-center">
        {isTimerStep ? (
          <>
            <div
              className={`tabular font-display text-7xl font-bold leading-none transition-colors ${
                danger ? 'text-[var(--color-danger)]' : 'text-[var(--color-fg)]'
              }`}
            >
              {fmtTime(remaining)}
            </div>
            {/* barre de progression de l'étape */}
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-border)]">
              <div
                className={`h-full rounded-full transition-[width] duration-1000 ease-linear ${
                  isRecovery ? 'bg-[var(--color-muted)]' : 'bg-accent'
                }`}
                style={{ width: `${Math.min(100, progress * 100)}%` }}
              />
            </div>
          </>
        ) : (
          <div className="py-4 text-center">
            <div className="font-display text-4xl font-bold">{step?.reps ? `${step.reps} reps` : 'À toi'}</div>
            <p className="mt-1 text-sm text-[var(--color-muted)]">Termine puis valide</p>
          </div>
        )}
      </div>

      {/* contrôles */}
      <div className="flex items-center gap-2">
        <button
          onClick={onCancel}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] text-[var(--color-muted)] transition-colors hover:text-[var(--color-fg)]"
          aria-label="Arrêter l'exercice"
        >
          <X size={20} />
        </button>

        {isTimerStep ? (
          <button
            onClick={() => setPaused((p) => !p)}
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--color-border)] font-semibold text-[var(--color-fg)] transition-colors hover:bg-[var(--color-surface)]"
          >
            {paused ? <Play size={18} /> : <Pause size={18} />}
            {paused ? 'Continuer' : 'Pause'}
          </button>
        ) : null}

        <button
          onClick={next}
          className="flex h-12 flex-[2] items-center justify-center gap-2 rounded-xl bg-accent font-bold text-black transition-transform active:scale-[0.98]"
        >
          <Check size={20} />
          {isTimerStep ? 'Terminé' : 'Fait'}
        </button>
      </div>
    </div>
  )
}
