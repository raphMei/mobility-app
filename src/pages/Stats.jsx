import { useMemo } from 'react'
import { useOverview, useSessions, useTibiaHistory, useProfile } from '../api/hooks'
import { Flame } from '../components/icons'

const ORDER = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY']

function restDayKey(restDay) {
  if (restDay === 'SUNDAY') return 'SUNDAY'
  if (restDay === 'NONE') return null
  return 'SATURDAY'
}
const MONTHS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre']

function dateKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export default function Stats() {
  const { data: overview } = useOverview()
  const { data: sessions = [] } = useSessions()
  const { data: tibia = [] } = useTibiaHistory()
  const { data: profile } = useProfile()

  const byDate = useMemo(() => Object.fromEntries(sessions.map((s) => [s.date, s.status])), [sessions])
  const restKey = restDayKey(profile?.restDay)

  return (
    <div className="mx-auto min-h-dvh w-full max-w-md px-4 pb-28 pt-6">
      <h1 className="font-display text-4xl font-bold leading-none">Statistiques</h1>
      <p className="mt-1 text-sm text-[var(--color-muted)]">Ta régularité, en un coup d'œil.</p>

      {/* Cartes stats */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        <StatCard label="Streak actuel" value={overview?.currentStreak ?? 0} suffix="j" flame />
        <StatCard label="Record" value={overview?.bestStreak ?? 0} suffix="j" />
        <StatCard label="Complétion 30j" value={overview?.completionRate30d ?? 0} suffix="%" />
        <StatCard label="Exercices faits" value={overview?.totalExercisesDone ?? 0} />
      </div>

      <MonthCalendar byDate={byDate} restKey={restKey} />

      <TibiaChart points={tibia} />
    </div>
  )
}

function StatCard({ label, value, suffix, flame }) {
  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
      <div className="flex items-center gap-1.5 text-[var(--color-muted)]">
        {flame && (
          <span className="text-[var(--color-primary)]">
            <Flame size={15} />
          </span>
        )}
        <span className="text-xs font-semibold">{label}</span>
      </div>
      <div className="mt-1 font-display text-3xl font-bold">
        <span className="tabular">{value}</span>
        {suffix && <span className="ml-0.5 text-lg text-[var(--color-faint)]">{suffix}</span>}
      </div>
    </div>
  )
}

function MonthCalendar({ byDate, restKey }) {
  const today = new Date()
  const year = today.getFullYear()
  const month = today.getMonth()
  const first = new Date(year, month, 1)
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const lead = (first.getDay() + 6) % 7 // lundi = 0

  const cells = []
  for (let i = 0; i < lead; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d))

  return (
    <section className="mt-6">
      <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--color-faint)]">
        {MONTHS[month]} {year}
      </h2>
      <div className="grid grid-cols-7 gap-1.5 text-center">
        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((l, i) => (
          <div key={i} className="text-[11px] font-semibold text-[var(--color-faint)]">
            {l}
          </div>
        ))}
        {cells.map((date, i) => {
          if (!date) return <div key={i} />
          const isRest = ORDER[date.getDay()] === restKey
          const status = byDate[dateKey(date)]
          const isToday = date.toDateString() === today.toDateString()
          const isFuture = date > today && !isToday

          let dot = 'bg-[var(--color-border)]' // par défaut / passé sans donnée
          let title = 'À venir'
          if (isRest) {
            dot = 'bg-[var(--color-warning)]'
            title = 'Repos'
          } else if (status === 'COMPLETED') {
            dot = 'bg-[var(--color-success)]'
            title = 'Complété'
          } else if (isFuture) {
            dot = 'bg-[var(--color-border)]'
          } else if (!isToday) {
            dot = 'bg-[var(--color-danger)]/60'
            title = 'Manqué'
          }

          return (
            <div
              key={i}
              title={`${date.getDate()} — ${title}`}
              className={`flex aspect-square flex-col items-center justify-center rounded-lg ${
                isToday ? 'ring-1 ring-accent' : ''
              }`}
            >
              <span className="text-[11px] tabular text-[var(--color-faint)]">{date.getDate()}</span>
              <span className={`mt-0.5 h-1.5 w-1.5 rounded-full ${dot}`} />
            </div>
          )
        })}
      </div>
      <Legend />
    </section>
  )
}

function Legend() {
  const items = [
    ['bg-[var(--color-success)]', 'Complété'],
    ['bg-[var(--color-danger)]/60', 'Manqué'],
    ['bg-[var(--color-warning)]', 'Repos'],
    ['bg-[var(--color-border)]', 'À venir'],
  ]
  return (
    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
      {items.map(([c, l]) => (
        <span key={l} className="flex items-center gap-1.5 text-xs text-[var(--color-muted)]">
          <span className={`h-1.5 w-1.5 rounded-full ${c}`} /> {l}
        </span>
      ))}
    </div>
  )
}

function TibiaChart({ points }) {
  if (!points || points.length === 0) {
    return (
      <section className="mt-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--color-faint)]">Douleur tibia</h2>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          Pas encore de données. Note ton ressenti en fin de séance pour suivre l'évolution.
        </p>
      </section>
    )
  }

  const data = points.slice(-30)
  const w = 320
  const h = 80
  const max = 5
  const stepX = data.length > 1 ? w / (data.length - 1) : 0
  const coords = data.map((p, i) => [i * stepX, h - (p.rating / max) * h])
  const path = coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const last = data[data.length - 1].rating

  return (
    <section className="mt-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
      <div className="flex items-baseline justify-between">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--color-faint)]">
          Douleur tibia · 30 derniers relevés
        </h2>
        <span className="tabular text-sm font-bold text-accent">{last}/5</span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="mt-3 w-full" preserveAspectRatio="none" aria-hidden>
        <path d={path} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {coords.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2.5" fill="var(--accent)" />
        ))}
      </svg>
    </section>
  )
}
