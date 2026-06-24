import { useState } from 'react'
import { Star } from './icons'

// Modal de feedback post-session : ressenti tibia (0-5) + énergie (1-5).
export default function FeedbackModal({ onSubmit, onClose }) {
  const [tibia, setTibia] = useState(0)
  const [energy, setEnergy] = useState(0)

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Ressenti de la séance"
        className="relative z-10 w-full max-w-md rounded-t-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 pb-8 sm:rounded-3xl"
      >
        <div className="mx-auto mb-5 h-1.5 w-10 rounded-full bg-[var(--color-border)] sm:hidden" />
        <h2 className="font-display text-2xl font-bold">Séance terminée</h2>
        <p className="mt-1 text-sm text-[var(--color-muted)]">Deux questions rapides, puis c'est tout.</p>

        <Rating
          label="Douleur tibia"
          hint="0 = aucune · 5 = forte"
          value={tibia}
          max={5}
          from={0}
          onChange={setTibia}
        />
        <Rating
          label="Niveau d'énergie"
          hint="1 = à plat · 5 = en forme"
          value={energy}
          max={5}
          from={1}
          onChange={setEnergy}
        />

        <button
          onClick={() => onSubmit({ tibiaPain: tibia, energyLevel: energy })}
          className="mt-6 flex h-12 w-full items-center justify-center rounded-xl bg-accent font-bold text-black transition-transform active:scale-[0.98]"
        >
          Valider la séance
        </button>
        <button onClick={() => onSubmit(null)} className="mt-2 w-full text-center text-sm text-[var(--color-muted)]">
          Passer
        </button>
      </div>
    </div>
  )
}

function Rating({ label, hint, value, max, from, onChange }) {
  const items = []
  for (let i = from; i <= max; i++) items.push(i)
  return (
    <div className="mt-5">
      <div className="flex items-baseline justify-between">
        <span className="font-semibold">{label}</span>
        <span className="text-xs text-[var(--color-faint)]">{hint}</span>
      </div>
      <div className="mt-2 flex gap-2">
        {items.map((i) => {
          const filled = i !== 0 && i <= value
          return (
            <button
              key={i}
              onClick={() => onChange(i)}
              aria-label={`${label} ${i}`}
              aria-pressed={value === i}
              className={`flex h-11 flex-1 items-center justify-center rounded-xl border transition-colors ${
                value === i
                  ? 'border-accent bg-accent-soft text-accent'
                  : 'border-[var(--color-border)] text-[var(--color-faint)]'
              }`}
            >
              {from === 0 ? <span className="tabular text-sm font-bold">{i}</span> : <Star size={20} filled={filled} />}
            </button>
          )
        })}
      </div>
    </div>
  )
}
