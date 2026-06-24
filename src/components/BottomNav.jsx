import { Home, BarChart, Settings } from './icons'

const TABS = [
  { key: 'home', label: 'Routine', Icon: Home },
  { key: 'stats', label: 'Stats', Icon: BarChart },
  { key: 'settings', label: 'Réglages', Icon: Settings },
]

// Barre de navigation basse (3 onglets, icône + label, état actif).
export default function BottomNav({ active, onChange }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-border)] bg-[var(--color-bg)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-md items-stretch justify-around px-2 pb-[env(safe-area-inset-bottom)]">
        {TABS.map(({ key, label, Icon }) => {
          const isActive = active === key
          return (
            <button
              key={key}
              onClick={() => onChange(key)}
              aria-current={isActive ? 'page' : undefined}
              className="flex flex-1 flex-col items-center gap-0.5 py-2.5"
            >
              <span className={isActive ? 'text-accent' : 'text-[var(--color-faint)]'}>
                <Icon size={22} />
              </span>
              <span className={`text-[11px] font-semibold ${isActive ? 'text-accent' : 'text-[var(--color-faint)]'}`}>
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
