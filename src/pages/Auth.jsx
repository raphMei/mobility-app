import { useState } from 'react'
import { useLogin, useRegister } from '../api/auth'
import { Flame } from '../components/icons'

// Écran de connexion / inscription (V1 : email + mot de passe).
export default function Auth() {
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  const login = useLogin()
  const register = useRegister()
  const active = mode === 'login' ? login : register
  const error = active.error?.message

  function submit(e) {
    e.preventDefault()
    if (mode === 'login') login.mutate({ email, password })
    else register.mutate({ email, password, name })
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center px-6">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-soft text-[var(--color-primary)]">
          <Flame size={30} />
        </div>
        <h1 className="font-display text-4xl font-bold leading-none">Mobilité Matin</h1>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          15 minutes chaque matin. Une routine, un thème par jour.
        </p>
      </div>

      <form onSubmit={submit} className="space-y-3">
        {mode === 'register' && (
          <Field label="Prénom" value={name} onChange={setName} type="text" autoComplete="given-name" placeholder="Raph" />
        )}
        <Field label="Email" value={email} onChange={setEmail} type="email" autoComplete="email" placeholder="toi@email.fr" required />
        <Field
          label="Mot de passe"
          value={password}
          onChange={setPassword}
          type="password"
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          placeholder="8 caractères minimum"
          required
        />

        {error && (
          <p role="alert" className="rounded-lg bg-[var(--color-danger)]/15 px-3 py-2 text-sm text-[var(--color-danger)]">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={active.isPending}
          className="flex h-12 w-full items-center justify-center rounded-xl bg-accent font-bold text-black transition-transform active:scale-[0.98] disabled:opacity-60"
        >
          {active.isPending ? '…' : mode === 'login' ? 'Se connecter' : 'Créer mon compte'}
        </button>
      </form>

      <button
        onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
        className="mt-5 text-center text-sm text-[var(--color-muted)]"
      >
        {mode === 'login' ? (
          <>Pas encore de compte ? <span className="font-semibold text-accent">Inscris-toi</span></>
        ) : (
          <>Déjà un compte ? <span className="font-semibold text-accent">Connecte-toi</span></>
        )}
      </button>
    </div>
  )
}

function Field({ label, value, onChange, ...props }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold text-[var(--color-muted)]">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 text-[var(--color-fg)] outline-none transition-colors focus:border-accent"
        {...props}
      />
    </label>
  )
}
