import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from './client'
import { getRoutineForDate } from '../data/routine'

// --- Routine du jour (publique). Repli offline sur le seed local. ---
export function useTodayRoutine() {
  return useQuery({
    queryKey: ['routine', 'today'],
    queryFn: async () => {
      try {
        // authentifié -> routine personnalisée (finisher tibia, jour de repos du profil)
        return await api('/routine/today')
      } catch {
        return getRoutineForDate() // offline-first : données statiques locales
      }
    },
    staleTime: 1000 * 60 * 60, // statique : 1h
  })
}

// --- Routine d'un jour précis (aperçu d'un autre jour de la semaine) ---
export function useDayRoutine(dayOfWeek, enabled = true) {
  return useQuery({
    queryKey: ['routine', 'day', dayOfWeek],
    queryFn: () => api(`/routine/day/${dayOfWeek}`),
    enabled: enabled && !!dayOfWeek,
    staleTime: 1000 * 60 * 10,
  })
}

// --- Session du jour (créée côté serveur si absente) ---
export function useTodaySession(enabled = true) {
  return useQuery({
    queryKey: ['session', 'today'],
    queryFn: () => api('/sessions/today'),
    enabled,
  })
}

export function useSessions(enabled = true) {
  return useQuery({
    queryKey: ['sessions'],
    queryFn: () => api('/sessions'),
    enabled,
  })
}

export function useOverview(enabled = true) {
  return useQuery({
    queryKey: ['stats', 'overview'],
    queryFn: () => api('/stats/overview'),
    enabled,
  })
}

export function useTibiaHistory(enabled = true) {
  return useQuery({
    queryKey: ['stats', 'tibia'],
    queryFn: () => api('/stats/tibia'),
    enabled,
  })
}

export function useProfile(enabled = true) {
  return useQuery({
    queryKey: ['profile'],
    queryFn: () => api('/profile'),
    enabled,
  })
}

export function useUpdateProfile() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body) => api('/profile', { method: 'PUT', body }),
    onSuccess: (data) => {
      qc.setQueryData(['profile'], data)
      // le profil change la routine (finisher tibia) et le jour de repos (streak/sessions)
      qc.invalidateQueries({ queryKey: ['routine'] })
      qc.invalidateQueries({ queryKey: ['stats'] })
      qc.invalidateQueries({ queryKey: ['session'] })
      qc.invalidateQueries({ queryKey: ['sessions'] })
    },
  })
}

// --- Mutations : marquage d'exercice (optimiste), complétion, feedback ---
export function useMarkExercise() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ sessionId, exerciseId, status }) =>
      api(`/sessions/${sessionId}/exercises/${exerciseId}/${status === 'DONE' ? 'done' : 'skip'}`, {
        method: 'POST',
      }),
    // mise à jour optimiste de la session
    onMutate: async ({ exerciseId, status }) => {
      await qc.cancelQueries({ queryKey: ['session', 'today'] })
      const prev = qc.getQueryData(['session', 'today'])
      qc.setQueryData(['session', 'today'], (s) => {
        if (!s) return s
        const completions = [...(s.completions || []).filter((c) => c.exerciseId !== exerciseId), { exerciseId, status }]
        return { ...s, completions, status: s.status === 'NOT_STARTED' ? 'IN_PROGRESS' : s.status }
      })
      return { prev }
    },
    onError: (_e, _v, ctx) => ctx?.prev && qc.setQueryData(['session', 'today'], ctx.prev),
    onSuccess: (data) => qc.setQueryData(['session', 'today'], data),
  })
}

export function useCompleteSession() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ sessionId, durationActualSeconds }) =>
      api(`/sessions/${sessionId}/complete`, { method: 'POST', body: { durationActualSeconds } }),
    onSuccess: (data) => {
      qc.setQueryData(['session', 'today'], data)
      qc.invalidateQueries({ queryKey: ['stats'] })
      qc.invalidateQueries({ queryKey: ['sessions'] })
    },
  })
}

export function useFeedback() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ sessionId, ...body }) =>
      api(`/sessions/${sessionId}/feedback`, { method: 'PUT', body }),
    onSuccess: (data) => qc.setQueryData(['session', 'today'], data),
  })
}
