import { useEffect, useMemo, useRef, useState } from 'react'
import { buildPlan, fmtTime } from '../lib/timerPlan'
import { Play, Pause, Check, X, ChevronRight, ChevronLeft, Volume, VolumeOff } from './icons'

// Aplatit tous les exercices en une seule séquence d'étapes, en gardant le
// lien vers l'exercice d'origine et en marquant la dernière étape de chaque exo.
function flatten(exercises) {
  const steps = []
  exercises.forEach((ex) => {
    const plan = buildPlan(ex)
    plan.forEach((s, i) => {
      steps.push({ ...s, exId: ex.id, exName: ex.name, exSteps: ex.steps || [], lastOfExercise: i === plan.length - 1 })
    })
  })
  return steps
}

// petit bip (Web Audio) + vibration, si le son est activé
function cue(enabled) {
  if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(180)
  if (!enabled) return
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext
    const ctx = new Ctx()
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.frequency.value = 880
    o.connect(g)
    g.connect(ctx.destination)
    g.gain.setValueAtTime(0.001, ctx.currentTime)
    g.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.02)
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25)
    o.start()
    o.stop(ctx.currentTime + 0.26)
    o.onended = () => ctx.close()
  } catch {
    /* ignore */
  }
}

// Mode guidé : enchaîne tous les exercices d'affilée, plein écran.
export default function GuidedSession({ exercises, onExerciseDone, onClose, onComplete }) {
  const steps = useMemo(() => flatten(exercises), [exercises])
  const totalEx = exercises.length

  const [idx, setIdx] = useState(0)
  const [remaining, setRemaining] = useState(() => steps[0]?.seconds ?? 0)
  const [paused, setPaused] = useState(false)
  const [sound, setSound] = useState(() => localStorage.getItem('guided-sound') === '1')
  const doneSet = useRef(new Set())

  const step = steps[idx]
  const isTimer = step?.kind === 'timer' || step?.kind === 'recovery'
  const isRecovery = step?.kind === 'recovery'

  // index de l'exercice courant (pour "X / N")
  const exNumber = useMemo(() => {
    const seen = new Set()
    let n = 0
    for (let i = 0; i <= idx && i < steps.length; i++) {
      if (!seen.has(steps[i].exId)) {
        seen.add(steps[i].exId)
        n++
      }
    }
    return n
  }, [idx, steps])

  function markDone(exId) {
    if (!doneSet.current.has(exId)) {
      doneSet.current.add(exId)
      onExerciseDone?.(exId)
    }
  }

  function advance() {
    if (step?.lastOfExercise) markDone(step.exId)
    if (idx + 1 >= steps.length) {
      onComplete?.()
      return
    }
    const n = idx + 1
    setIdx(n)
    setRemaining(steps[n]?.seconds ?? 0)
    setPaused(false)
  }

  function back() {
    if (idx === 0) return
    const n = idx - 1
    setIdx(n)
    setRemaining(steps[n]?.seconds ?? 0)
    setPaused(false)
  }

  // décompte
  useEffect(() => {
    if (!isTimer || paused) return
    if (remaining <= 0) {
      cue(sound)
      advance()
      return
    }
    const t = setTimeout(() => setRemaining((r) => r - 1), 1000)
    return () => clearTimeout(t)
  }, [remaining, paused, idx, isTimer]) // eslint-disable-line

  // accent du jour déjà posé sur :root par Home
  const danger = isTimer && remaining <= 5 && remaining > 0
  const progressPct = step?.seconds ? (1 - remaining / step.seconds) * 100 : 0

  function toggleSound() {
    setSound((s) => {
      localStorage.setItem('guided-sound', s ? '0' : '1')
      return !s
    })
  }

  return (
    <div className="fixed inset-0 z-[70] flex flex-col bg-[var(--color-bg)] px-5 pb-8 pt-[calc(env(safe-area-inset-top)+1rem)]">
      {/* top bar */}
      <div className="flex items-center justify-between">
        <button onClick={onClose} className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-muted)]" aria-label="Quitter le mode guidé">
          <X size={18} />
        </button>
        <span className="tabular text-sm font-semibold text-[var(--color-muted)]">
          {exNumber} / {totalEx} exercices
        </span>
        <button onClick={toggleSound} className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-muted)]" aria-label={sound ? 'Couper le son' : 'Activer le son'}>
          {sound ? <Volume size={18} /> : <VolumeOff size={18} />}
        </button>
      </div>

      {/* barre de progression globale */}
      <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-[var(--color-border)]">
        <div className="h-full rounded-full bg-accent transition-[width] duration-300" style={{ width: `${((idx + 1) / steps.length) * 100}%` }} />
      </div>

      {/* contenu central */}
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <p className={`text-sm font-bold uppercase tracking-wide ${isRecovery ? 'text-[var(--color-muted)]' : 'text-accent'}`}>
          {isRecovery ? 'Récupération' : step?.title || step?.exName}
        </p>
        {step?.sub && !isRecovery && <p className="mt-1 text-sm text-[var(--color-muted)]">{step.sub}</p>}

        {isTimer ? (
          <div className={`tabular my-6 font-display text-8xl font-bold leading-none transition-colors ${danger ? 'text-[var(--color-danger)]' : 'text-[var(--color-fg)]'}`}>
            {fmtTime(remaining)}
          </div>
        ) : (
          <div className="my-6">
            <div className="font-display text-5xl font-bold">{step?.reps ? `${step.reps} reps` : 'À toi'}</div>
          </div>
        )}

        {!isRecovery && (
          <h2 className="font-display text-2xl font-bold">{step?.exName}</h2>
        )}
        {!isRecovery && step?.exSteps?.length > 0 && (
          <ol className="mt-3 max-w-xs space-y-1 text-left">
            {step.exSteps.map((s, i) => (
              <li key={i} className="flex gap-2 text-sm text-[var(--color-muted)]">
                <span className="text-accent">{i + 1}.</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        )}
      </div>

      {/* contrôles */}
      <div className="flex items-center gap-2">
        <button onClick={back} disabled={idx === 0} className="flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--color-border)] text-[var(--color-muted)] disabled:opacity-30" aria-label="Précédent">
          <ChevronLeft size={22} />
        </button>
        {isTimer && (
          <button onClick={() => setPaused((p) => !p)} className="flex h-14 flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--color-border)] font-semibold">
            {paused ? <Play size={18} /> : <Pause size={18} />}
            {paused ? 'Reprendre' : 'Pause'}
          </button>
        )}
        <button onClick={advance} className="flex h-14 flex-[2] items-center justify-center gap-2 rounded-xl bg-accent font-bold text-black transition-transform active:scale-[0.98]">
          {step?.lastOfExercise && idx + 1 >= steps.length ? <Check size={20} /> : <ChevronRight size={20} />}
          {idx + 1 >= steps.length ? 'Terminer' : isTimer ? 'Passer' : 'Suivant'}
        </button>
      </div>
    </div>
  )
}
