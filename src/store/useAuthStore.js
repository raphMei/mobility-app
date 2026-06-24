import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Stocke les JWT + l'utilisateur. Persisté en localStorage.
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
