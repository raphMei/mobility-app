import { useEffect } from 'react'
import { doseLabel } from '../data/routine'
import { X, Play } from './icons'

// Modal détail d'un exercice (étapes, points clés, démo, lancement in-situ).
export default function ExerciseDetail({ exercise, onClose, onStart }) {
  // fermeture clavier + verrou du scroll
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!exercise) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      {/* scrim 40-60% */}
      <div className="absolute inset-0 bg-black/60" onClick={onClose} aria-hidden />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={exercise.name}
        className="relative z-10 max-h-[88vh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 pb-8 sm:rounded-3xl"
      >
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[var(--color-border)] sm:hidden" />

        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold leading-tight">{exercise.name}</h2>
            <p className="tabular mt-1 text-sm text-accent">{doseLabel(exercise)}</p>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-muted)]"
            aria-label="Fermer"
          >
            <X size={18} />
          </button>
        </div>

        {exercise.description && (
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">{exercise.description}</p>
        )}

        {exercise.steps?.length > 0 && (
          <ol className="mt-4 space-y-2">
            {exercise.steps.map((s, i) => (
              <li key={i} className="flex gap-3 text-sm">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-bold text-accent">
                  {i + 1}
                </span>
                <span className="pt-0.5 leading-relaxed">{s}</span>
              </li>
            ))}
          </ol>
        )}

        <div className="mt-4 space-y-2">
          {exercise.cue && <Hint label="Point clé" tone="accent" text={exercise.cue} />}
          {exercise.errorToAvoid && <Hint label="À éviter" tone="danger" text={exercise.errorToAvoid} />}
          {exercise.feel && <Hint label="Tu dois sentir" tone="muted" text={exercise.feel} />}
        </div>

        <div className="mt-5 flex flex-col gap-2">
          {onStart && (
            <button
              onClick={onStart}
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-accent font-bold text-black transition-transform active:scale-[0.98]"
            >
              <Play size={18} /> Commencer cet exercice
            </button>
          )}
          {exercise.demoUrl && (
            <a
              href={exercise.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 items-center justify-center rounded-xl border border-[var(--color-border)] text-sm font-semibold text-[var(--color-muted)]"
            >
              Voir la démo vidéo
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

function Hint({ label, text, tone }) {
  const color =
    tone === 'danger' ? 'var(--color-danger)' : tone === 'accent' ? 'var(--accent)' : 'var(--color-muted)'
  return (
    <div className="rounded-xl bg-[var(--color-surface-2)] p-3">
      <div className="text-[11px] font-bold uppercase tracking-wide" style={{ color }}>
        {label}
      </div>
      <p className="mt-0.5 text-sm leading-snug text-[var(--color-fg)]">{text}</p>
    </div>
  )
}
