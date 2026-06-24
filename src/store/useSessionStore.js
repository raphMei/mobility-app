import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { getRoutineForDate } from '../data/routine'

// Clé de date locale YYYY-MM-DD (jour calendaire de l'utilisateur)
export function dateKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

// Un jour compte comme "complété" si >= 70% des exercices sont DONE (pas SKIPPED).
const COMPLETION_THRESHOLD = 0.7

function isDayCompleted(routine, completions) {
  if (!routine || routine.isRest) return false
  const total = routine.exercises.length
  if (total === 0) return false
  const done = routine.exercises.filter((e) => completions[e.id] === 'DONE').length
  return done / total >= COMPLETION_THRESHOLD
}

// Streak : on remonte les jours en arrière. Repos (Shabbat) = neutre, ne casse pas.
function computeStreak(sessions) {
  let streak = 0
  const d = new Date()
  // grace period : avant 2h du matin, on considère encore "hier" comme aujourd'hui
  if (d.getHours() < 2) d.setDate(d.getDate() - 1)

  for (let i = 0; i < 400; i++) {
    const key = dateKey(d)
    const routine = getRoutineForDate(d)
    if (routine.isRest) {
      // jour neutre : on saute sans casser ni incrémenter
      d.setDate(d.getDate() - 1)
      continue
    }
    const s = sessions[key]
    if (s && s.status === 'COMPLETED') {
      streak++
      d.setDate(d.getDate() - 1)
    } else if (i === 0) {
      // aujourd'hui pas encore fini : on ne casse pas, on regarde hier
      d.setDate(d.getDate() - 1)
    } else {
      break
    }
  }
  return streak
}

const MILESTONES = [7, 14, 30, 60, 90]

export const useSessionStore = create(
  persist(
    (set, get) => ({
      // sessions: { 'YYYY-MM-DD': { status, completions: {exId: 'DONE'|'SKIPPED'}, feedback } }
      sessions: {},
      bestStreak: 0,
      lastMilestone: 0,
      celebration: null, // { type: 'milestone', value } pour déclencher l'animation

      _ensureToday() {
        const key = dateKey()
        const s = get().sessions[key]
        if (!s) {
          set((st) => ({
            sessions: { ...st.sessions, [key]: { status: 'NOT_STARTED', completions: {}, feedback: null } },
          }))
        }
        return get().sessions[dateKey()]
      },

      getToday() {
        return get().sessions[dateKey()] || { status: 'NOT_STARTED', completions: {}, feedback: null }
      },

      setExerciseStatus(exId, status) {
        const key = dateKey()
        set((st) => {
          const s = st.sessions[key] || { status: 'NOT_STARTED', completions: {}, feedback: null }
          const completions = { ...s.completions, [exId]: status }
          const newStatus = s.status === 'NOT_STARTED' ? 'IN_PROGRESS' : s.status
          return { sessions: { ...st.sessions, [key]: { ...s, completions, status: newStatus } } }
        })
      },

      completeSession(feedback) {
        const key = dateKey()
        const routine = getRoutineForDate()
        set((st) => {
          const s = st.sessions[key] || { completions: {}, feedback: null }
          const completed = isDayCompleted(routine, s.completions)
          return {
            sessions: {
              ...st.sessions,
              [key]: {
                ...s,
                status: completed ? 'COMPLETED' : 'IN_PROGRESS',
                feedback: feedback ?? s.feedback,
                completedAt: new Date().toISOString(),
              },
            },
          }
        })
        // recalcul streak + milestone
        const streak = computeStreak(get().sessions)
        const reached = MILESTONES.includes(streak) && streak > get().lastMilestone
        set((st) => ({
          bestStreak: Math.max(st.bestStreak, streak),
          lastMilestone: reached ? streak : st.lastMilestone,
          celebration: reached ? { type: 'milestone', value: streak } : st.celebration,
        }))
        return { streak, milestone: reached ? streak : null }
      },

      clearCelebration() {
        set({ celebration: null })
      },

      currentStreak() {
        return computeStreak(get().sessions)
      },

      // Stats 30 derniers jours : taux de complétion
      completionRate(days = 30) {
        const sessions = get().sessions
        let active = 0
        let done = 0
        const d = new Date()
        for (let i = 0; i < days; i++) {
          const routine = getRoutineForDate(d)
          if (!routine.isRest) {
            active++
            if (sessions[dateKey(d)]?.status === 'COMPLETED') done++
          }
          d.setDate(d.getDate() - 1)
        }
        return active === 0 ? 0 : Math.round((done / active) * 100)
      },

      totalExercisesDone() {
        return Object.values(get().sessions).reduce(
          (acc, s) => acc + Object.values(s.completions || {}).filter((v) => v === 'DONE').length,
          0,
        )
      },
    }),
    { name: 'mobility-sessions' },
  ),
)

export { isDayCompleted, computeStreak }
