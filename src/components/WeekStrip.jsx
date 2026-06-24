import { useSessions } from '../api/hooks'
import { Check, X, Candle } from './icons'

const LETTERS = { MONDAY: 'L', TUESDAY: 'M', WEDNESDAY: 'M', THURSDAY: 'J', FRIDAY: 'V', SATURDAY: 'S', SUNDAY: 'D' }
const DISPLAY = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']
const ORDER = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY']

function dateKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

// Jour de repos effectif (selon le profil) -> clé jour, ou null.
function restDayKey(restDay) {
  if (restDay === 'SUNDAY') return 'SUNDAY'
  if (restDay === 'NONE') return null
  return 'SATURDAY' // SATURDAY / OTHER / défaut
}

// Bande semaine cliquable (L M M J V S D) avec état par jour.
export default function WeekStrip({ selectedDay, onSelectDay, restDay = 'SATURDAY' }) {
  const { data: sessions = [] } = useSessions()
  const byDate = Object.fromEntries(sessions.map((s) => [s.date, s.status]))
  const rest = restDayKey(restDay)

  const today = new Date()
  const todayKey = ORDER[today.getDay()]
  const monday = new Date(today)
  monday.setDate(today.getDate() - ((today.getDay() + 6) % 7))

  return (
    <div className="flex justify-between gap-1">
      {DISPLAY.map((day, i) => {
        const date = new Date(monday)
        date.setDate(monday.getDate() + i)
        const isFuture = date > today && date.toDateString() !== today.toDateString()
        const isToday = day === todayKey
        const isRest = rest === day
        const isSelected = day === selectedDay
        const status = byDate[dateKey(date)]

        let content
        if (isRest) content = <Candle size={16} className="text-[var(--color-warning)]" />
        else if (status === 'COMPLETED') content = <Check size={15} className="text-[var(--color-success)]" />
        else if (isFuture) content = <span className="text-[var(--color-faint)]">·</span>
        else if (isToday) content = <span className="h-2 w-2 rounded-full bg-accent" />
        else content = <X size={14} className="text-[var(--color-danger)]/70" />

        return (
          <button
            key={i}
            onClick={() => onSelectDay?.(day)}
            className="flex flex-1 flex-col items-center gap-1"
            aria-current={isSelected ? 'true' : undefined}
          >
            <span className={`text-[11px] font-semibold ${isToday ? 'text-accent' : 'text-[var(--color-faint)]'}`}>
              {LETTERS[day]}
            </span>
            <div
              className={`flex h-9 w-full items-center justify-center rounded-lg border transition-colors ${
                isSelected
                  ? 'border-accent bg-accent-soft ring-1 ring-accent'
                  : isToday
                    ? 'border-accent/60 bg-[var(--color-surface)]'
                    : 'border-[var(--color-border)] bg-[var(--color-surface)]'
              }`}
            >
              {content}
            </div>
          </button>
        )
      })}
    </div>
  )
}

export { ORDER as DAY_ORDER, DISPLAY as DAY_DISPLAY }
