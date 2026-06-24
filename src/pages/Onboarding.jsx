import { useState } from 'react'
import { useUpdateProfile } from '../api/hooks'
import { useAuthStore } from '../store/useAuthStore'
import { ChevronRight, ChevronLeft, Check, Flame } from '../components/icons'

const OBJECTIVES = [
  { value: 'MOBILITY', label: 'Mobilité' },
  { value: 'FLEXIBILITY', label: 'Souplesse' },
  { value: 'RUNNING', label: 'Course / running' },
  { value: 'PAIN_RELIEF', label: 'Soulager une douleur' },
]

export default function Onboarding() {
  const user = useAuthStore((s) => s.user)
  const setUser = useAuthStore((s) => s.setUser)
  const updateProfile = useUpdateProfile()

  const [step, setStep] = useState(0)
  const [sport, setSport] = useState(5)
  const [objectives, setObjectives] = useState(['MOBILITY'])
  const [morningTime, setMorningTime] = useState('07:00')

  const steps = ['intro', 'sport', 'objectives', 'time']
  const isLast = step === steps.length - 1

  function toggleObjective(v) {
    setObjectives((o) => (o.includes(v) ? o.filter((x) => x !== v) : [...o, v]))
  }

  function finish() {
    updateProfile.mutate(
      { sportSessionsPerWeek: sport, objectives, morningTime, restDay: 'SATURDAY' },
      { onSuccess: () => setUser({ onboardingCompleted: true }) },
    )
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-6 pb-8 pt-10">
      {/* progression */}
      <div className="flex gap-1.5">
        {steps.map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors ${i <= step ? 'bg-accent' : 'bg-[var(--color-border)]'}`}
          />
        ))}
      </div>

      <div className="flex flex-1 flex-col justify-center">
        {step === 0 && (
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-soft text-[var(--color-primary)]">
              <Flame size={34} />
            </div>
            <h1 className="font-display text-4xl font-bold leading-tight">
              Bienvenue{user?.name ? `, ${user.name}` : ''}
            </h1>
            <p className="mt-3 text-[var(--color-muted)]">
              3 questions rapides pour adapter ta routine. Ça prend 20 secondes.
            </p>
          </div>
        )}

        {step === 1 && (
          <div>
            <Title>Combien de séances de muscu par semaine ?</Title>
            <div className="mt-6 grid grid-cols-4 gap-2">
              {[2, 3, 4, 5, 6, 7].map((n) => (
                <button
                  key={n}
                  onClick={() => setSport(n)}
                  className={`tabular flex h-14 items-center justify-center rounded-xl border text-xl font-bold ${
                    sport === n ? 'border-accent bg-accent-soft text-accent' : 'border-[var(--color-border)] bg-[var(--color-surface)]'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <Title>Tes objectifs ?</Title>
            <p className="mt-1 text-sm text-[var(--color-muted)]">Plusieurs choix possibles.</p>
            <div className="mt-5 space-y-2">
              {OBJECTIVES.map((o) => {
                const on = objectives.includes(o.value)
                return (
                  <button
                    key={o.value}
                    onClick={() => toggleObjective(o.value)}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left font-semibold ${
                      on ? 'border-accent bg-accent-soft text-accent' : 'border-[var(--color-border)] bg-[var(--color-surface)]'
                    }`}
                  >
                    {o.label}
                    {on && <Check size={18} />}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <Title>À quelle heure te réveilles-tu ?</Title>
            <p className="mt-1 text-sm text-[var(--color-muted)]">Pour le rappel du matin (activable plus tard).</p>
            <input
              type="time"
              value={morningTime}
              onChange={(e) => setMorningTime(e.target.value)}
              className="tabular mt-6 h-16 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 text-center font-display text-3xl font-bold outline-none focus:border-accent"
            />
          </div>
        )}
      </div>

      {/* navigation */}
      <div className="flex gap-2">
        {step > 0 && (
          <button
            onClick={() => setStep((s) => s - 1)}
            className="flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--color-border)] text-[var(--color-muted)]"
            aria-label="Précédent"
          >
            <ChevronLeft size={20} />
          </button>
        )}
        <button
          onClick={() => (isLast ? finish() : setStep((s) => s + 1))}
          disabled={updateProfile.isPending || (step === 2 && objectives.length === 0)}
          className="flex h-14 flex-1 items-center justify-center gap-2 rounded-xl bg-accent font-bold text-black transition-transform active:scale-[0.98] disabled:opacity-50"
        >
          {isLast ? 'Commencer' : 'Continuer'}
          {!isLast && <ChevronRight size={18} />}
        </button>
      </div>
    </div>
  )
}

function Title({ children }) {
  return <h1 className="font-display text-3xl font-bold leading-tight">{children}</h1>
}
