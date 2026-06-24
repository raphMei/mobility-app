import { useState } from 'react'
import { QueryClient } from '@tanstack/react-query'
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client'
import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister'
import { useAuthStore } from './store/useAuthStore'
import Home from './pages/Home'
import Stats from './pages/Stats'
import Settings from './pages/Settings'
import Auth from './pages/Auth'
import Onboarding from './pages/Onboarding'
import BottomNav from './components/BottomNav'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      gcTime: 1000 * 60 * 60 * 24 * 7, // 7 jours : conserve le cache pour l'offline
      staleTime: 1000 * 60, // 1 min
    },
  },
})

// Persiste le cache React Query dans localStorage -> données dispo hors-ligne.
const persister = createSyncStoragePersister({
  storage: window.localStorage,
  key: 'mobility-query-cache',
})

function MainApp() {
  const [tab, setTab] = useState('home')
  return (
    <>
      {tab === 'home' && <Home />}
      {tab === 'stats' && <Stats />}
      {tab === 'settings' && <Settings />}
      <BottomNav active={tab} onChange={setTab} />
    </>
  )
}

function Root() {
  const isAuthed = useAuthStore((s) => !!s.accessToken)
  const needsOnboarding = useAuthStore((s) => s.user?.onboardingCompleted === false)

  if (!isAuthed) return <Auth />
  if (needsOnboarding) return <Onboarding />
  return <MainApp />
}

export default function App() {
  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{ persister, maxAge: 1000 * 60 * 60 * 24 * 7 }}
    >
      <Root />
    </PersistQueryClientProvider>
  )
}
