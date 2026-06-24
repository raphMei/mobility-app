import { useEffect, useMemo, useRef, useState } from 'react'
import { PHASE_LABELS, PHASE_ORDER } from '../data/routine'
import { useAuthStore } from '../store/useAuthStore'
import {
  useTodayRoutine,
  useDayRoutine,
  useTodaySession,
  useOverview,
  useProfile,
  useMarkExercise,
  useCompleteSession,
  useFeedback,
} from '../api/hooks'
import ExerciseCard from '../components/ExerciseCard'
import ExerciseDetail from '../components/ExerciseDetail'
import FeedbackModal from '../components/FeedbackModal'
import RestDay from '../components/RestDay'
import WeekStrip, { DAY_ORDER, DAY_DISPLAY } from '../components/WeekStrip'
import Confetti from '../components/Confetti'
import GuidedSession from '../components/GuidedSession'
import { Flame, Clock, Play2, ChevronLeft, ChevronRight } from '../components/icons'

const DAY_FR = { MONDAY: 'lundi', TUESDAY: 'mardi', WEDNESDAY: 'mercredi', THURSDAY: 'jeudi', FRIDAY: 'vendredi', SATURDAY: 'samedi', SUNDAY: 'dimanche' }
const MONTHS = ['jan.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']
const MILESTONES = [7, 14, 30, 60, 90]
const OBJECTIVE_MSG = { MOBILITY: 'Objectif mobilité', FLEXIBILITY: 'Objectif souplesse', RUNNING: 'Objectif course', PAIN_RELIEF: 'Objectif anti-douleur' }

export default function Home() {
  const logout = useAuthStore((s) => s.logout)
  const today = new Date()
  const todayKey = DAY_ORDER[today.getDay()]

  const [viewDay, setViewDay] = useState(todayKey)
  const isToday = viewDay === todayKey

  const { data: profile } = useProfile()
  const { data: todayRoutine, isLoading: tl } = useTodayRoutine()
  const { data: dayRoutine, isLoading: dl } = useDayRoutine(viewDay, !isToday)
  const routine = isToday ? todayRoutine : dayRoutine
  const routineLoading = isToday ? tl : dl

  const { data: session } = useTodaySession(isToday)
  const { data: overview } = useOverview()
  const markExercise = useMarkExercise()
  const completeSession = useCompleteSession()
  const feedback = useFeedback()

  const [detail, setDetail] = useState(null)
  const [feedbackOpen, setFeedbackOpen] = useState(false)
  const [guided, setGuided] = useState(false)
  const [celebrate, setCelebrate] = useState(null)
  const prevStreak = useRef(null)

  const streak = overview?.currentStreak ?? 0

  useEffect(() => {
    if (!routine?.colorHex) return
    document.documentElement.style.setProperty('--accent', routine.colorHex)
    document.documentElement.style.setProperty('--accent-soft', hexToSoft(routine.colorHex))
  }, [routine?.colorHex])

  useEffect(() => {
    const s = overview?.currentStreak
    if (s == null) return
    if (prevStreak.current != null && s > prevStreak.current && MILESTONES.includes(s)) setCelebrate(s)
    prevStreak.current = s
  }, [overview?.currentStreak])

  const completions = useMemo(
    () => Object.fromEntries((session?.completions || []).map((c) => [c.exerciseId, c.status])),
    [session],
  )

  // date affichée (semaine courante) pour le jour visualisé
  const viewDate = useMemo(() => {
    const monday = new Date(today)
    monday.setDate(today.getDate() - ((today.getDay() + 6) % 7))
    const d = new Date(monday)
    d.setDate(monday.getDate() + DAY_DISPLAY.indexOf(viewDay))
    return d
  }, [viewDay]) // eslint-disable-line

  function shiftDay(dir) {
    const i = DAY_DISPLAY.indexOf(viewDay)
    setViewDay(DAY_DISPLAY[(i + dir + 7) % 7])
  }

  if (routineLoading || !routine) return <Loader />
  if (routine.rest) {
    return (
      <RestDay
        streak={streak}
        dayLabel={isToday ? 'Shabbat' : `Repos · ${DAY_FR[viewDay]}`}
        onBack={isToday ? null : () => setViewDay(todayKey)}
      />
    )
  }

  const total = routine.exercises.length
  const handled = isToday ? routine.exercises.filter((e) => completions[e.id]).length : 0
  const doneCount = isToday ? routine.exercises.filter((e) => completions[e.id] === 'DONE').length : 0
  const allHandled = isToday && handled === total && total > 0
  const remainingMin = Math.max(0, Math.round((routine.durationMin * (total - handled)) / total))
  const objectiveMsg = profile?.objectives?.length ? OBJECTIVE_MSG[profile.objectives[0]] : null

  const byPhase = PHASE_ORDER.map((phase) => ({
    phase,
    items: routine.exercises.filter((e) => e.phase === phase),
  })).filter((p) => p.items.length > 0)

  const sessionId = session?.id
  function mark(exerciseId, status) {
    if (sessionId && isToday) markExercise.mutate({ sessionId, exerciseId, status })
  }
  function submitFeedback(fb) {
    if (!sessionId) return setFeedbackOpen(false)
    completeSession.mutate(
      { sessionId, durationActualSeconds: null },
      {
        onSuccess: () => {
          if (fb) feedback.mutate({ sessionId, tibiaPain: fb.tibiaPain, energyLevel: fb.energyLevel })
          setFeedbackOpen(false)
        },
      },
    )
  }

  return (
    <div className="mx-auto min-h-dvh w-full max-w-md px-4 pb-28 pt-6">
      <header>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium capitalize text-[var(--color-muted)]">
              {DAY_FR[viewDay]} {viewDate.getDate()} {MONTHS[viewDate.getMonth()]}
            </p>
            <h1 className="mt-0.5 font-display text-4xl font-bold leading-none">{routine.theme}</h1>
            <p className="mt-1 text-sm text-accent">
              {routine.tag}
              {isToday && objectiveMsg && <span className="text-[var(--color-faint)]"> · {objectiveMsg}</span>}
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <StreakBadge streak={streak} />
            <button onClick={logout} className="text-xs text-[var(--color-faint)] hover:text-[var(--color-muted)]">
              Déconnexion
            </button>
          </div>
        </div>

        {/* navigation des jours */}
        <div className="mt-5 flex items-center gap-2">
          <NavArrow dir={-1} onClick={() => shiftDay(-1)} />
          <div className="flex-1">
            <WeekStrip selectedDay={viewDay} onSelectDay={setViewDay} restDay={profile?.restDay} />
          </div>
          <NavArrow dir={1} onClick={() => shiftDay(1)} />
        </div>

        {!isToday && (
          <button
            onClick={() => setViewDay(todayKey)}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-accent/40 bg-accent-soft py-2 text-sm font-semibold text-accent"
          >
            Aperçu · revenir à aujourd'hui
          </button>
        )}
      </header>

      {/* Progression (jour courant uniquement) */}
      {isToday ? (
        <section className="mt-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold">
              <span className="tabular text-accent">{doneCount}</span>
              <span className="text-[var(--color-muted)]"> / {total} exercices</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[var(--color-muted)]">
              <Clock size={14} /> ~{remainingMin} min restantes
            </span>
          </div>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[var(--color-border)]">
            <div className="h-full rounded-full bg-accent transition-[width] duration-300" style={{ width: `${total ? (handled / total) * 100 : 0}%` }} />
          </div>
          {session?.status !== 'COMPLETED' && (
            <button
              onClick={() => setGuided(true)}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-accent/40 bg-accent-soft py-2.5 text-sm font-bold text-accent transition-transform active:scale-[0.98]"
            >
              <Play2 size={18} /> Mode guidé · enchaîne tout
            </button>
          )}
        </section>
      ) : (
        <p className="mt-6 text-sm text-[var(--color-muted)]">
          {total} exercices · ~{routine.durationMin} min — aperçu, séance disponible le jour même.
        </p>
      )}

      <div className="mt-6 space-y-6">
        {byPhase.map(({ phase, items }) => (
          <section key={phase}>
            <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--color-faint)]">
              {PHASE_LABELS[phase].label}
            </h2>
            <div className="space-y-2">
              {items.map((e) => (
                <ExerciseCard
                  key={e.id}
                  exercise={e}
                  readOnly={!isToday}
                  status={completions[e.id]}
                  onDone={() => mark(e.id, 'DONE')}
                  onSkip={() => mark(e.id, 'SKIPPED')}
                  onOpen={() => setDetail(e)}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      {allHandled && session?.status !== 'COMPLETED' && (
        <div className="fixed inset-x-0 bottom-[72px] z-30 px-4">
          <div className="mx-auto max-w-md">
            <button
              onClick={() => setFeedbackOpen(true)}
              className="flex w-full items-center justify-center rounded-xl bg-accent py-3.5 font-bold text-black transition-transform active:scale-[0.98]"
            >
              Terminer la session
            </button>
          </div>
        </div>
      )}

      {isToday && session?.status === 'COMPLETED' && (
        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-[var(--color-success)]">
          <Flame size={18} /> Séance validée — à demain.
        </div>
      )}

      {detail && (
        <ExerciseDetail
          exercise={detail}
          onClose={() => setDetail(null)}
          onStart={
            isToday
              ? () => {
                  setDetail(null)
                  window.dispatchEvent(new CustomEvent('start-exercise', { detail: { id: detail.id } }))
                }
              : null
          }
        />
      )}
      {feedbackOpen && <FeedbackModal onSubmit={submitFeedback} onClose={() => setFeedbackOpen(false)} />}
      {celebrate && <Confetti value={celebrate} onDone={() => setCelebrate(null)} />}
      {guided && (
        <GuidedSession
          exercises={routine.exercises}
          onExerciseDone={(exId) => mark(exId, 'DONE')}
          onClose={() => setGuided(false)}
          onComplete={() => {
            setGuided(false)
            setFeedbackOpen(true)
          }}
        />
      )}
    </div>
  )
}

function NavArrow({ dir, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label={dir < 0 ? 'Jour précédent' : 'Jour suivant'}
      className="flex h-9 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--color-muted)] hover:text-[var(--color-fg)]"
    >
      {dir < 0 ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
    </button>
  )
}

function StreakBadge({ streak }) {
  return (
    <div className="flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5">
      <span className={streak > 0 ? 'text-[var(--color-primary)]' : 'text-[var(--color-faint)]'}>
        <Flame size={18} />
      </span>
      <span className="tabular text-sm font-bold">{streak}</span>
    </div>
  )
}

function Loader() {
  return (
    <div className="flex min-h-dvh items-center justify-center text-[var(--color-faint)]">
      <div className="flame-pulse text-[var(--color-primary)]">
        <Flame size={32} />
      </div>
    </div>
  )
}

function hexToSoft(hex) {
  const h = hex.replace('#', '')
  return `rgba(${parseInt(h.slice(0, 2), 16)}, ${parseInt(h.slice(2, 4), 16)}, ${parseInt(h.slice(4, 6), 16)}, 0.16)`
}
