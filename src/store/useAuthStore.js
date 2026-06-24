import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Stocke les JWT + l'utilisateur. Persisté en localStorage.
//
// Choix assumé : tokens en localStorage (pas de cookie httpOnly). Le compromis
// est le vol par XSS, contré par (1) une surface XSS faible — React échappe tout,
// aucun innerHTML/eval/dangerouslySetInnerHTML — et (2) une CSP stricte en prod
// (cf. public/_headers) qui bloque l'injection et l'exfiltration de scripts.
// L'access token a par ailleurs un TTL court (15 min) côté backend.
export const useAuthStore = create(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      user: null,

      setAuth: ({ accessToken, refreshToken, user }) =>
        set({ accessToken, refreshToken, user }),

      setTokens: ({ accessToken, refreshToken }) =>
        set((s) => ({ accessToken, refreshToken: refreshToken ?? s.refreshToken })),

      setUser: (patch) => set((s) => ({ user: { ...s.user, ...patch } })),

      logout: () => set({ accessToken: null, refreshToken: null, user: null }),
    }),
    { name: 'mobility-auth' },
  ),
)

// Accès hors React (pour le client API)
export const authState = () => useAuthStore.getState()
