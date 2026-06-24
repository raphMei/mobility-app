import { Candle, ChevronLeft } from './icons'

// Écran jour de repos (Shabbat par défaut). Repos complet, ton calme.
export default function RestDay({ streak, dayLabel, onBack }) {
  return (
    <div className="relative flex min-h-[70vh] flex-col items-center justify-center px-8 text-center">
      {onBack && (
        <button
          onClick={onBack}
          className="absolute left-4 top-6 flex items-center gap-1 text-sm font-semibold text-[var(--color-muted)]"
        >
          <ChevronLeft size={18} /> Aujourd'hui
        </button>
      )}
      <div className="flame-pulse text-[var(--color-warning)]">
        <Candle size={56} />
      </div>
      <h1 className="mt-6 font-display text-4xl font-bold">{dayLabel || 'Shabbat'}</h1>
      <p className="mt-3 max-w-xs leading-relaxed text-[var(--color-muted)]">
        Repos complet aujourd'hui. Pas de séance — et c'est exactement ce qu'il faut.
        Le corps progresse aussi en récupérant.
      </p>
      {streak > 0 && (
        <p className="mt-6 text-sm text-[var(--color-faint)]">
          Ton streak de <span className="font-semibold text-[var(--color-fg)]">{streak} jours</span> reste intact.
        </p>
      )}
    </div>
  )
}
