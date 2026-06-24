import { useEffect, useState } from 'react'
import { useProfile, useUpdateProfile, useSessions } from '../api/hooks'
import { api } from '../api/client'
import { useAuthStore } from '../store/useAuthStore'
import { enablePush, disablePush, isPushEnabled, pushSupported } from '../lib/push'
import { Download, Trash, Bell } from '../components/icons'

const REST_DAYS = [
  { value: 'SATURDAY', label: 'Samedi' },
  { value: 'SUNDAY', label: 'Dimanche' },
  { value: 'NONE', label: 'Aucun' },
]
const TIBIA = [
  { value: 'NONE', label: 'Aucune' },
  { value: 'MILD', label: 'Légère' },
  { value: 'MODERATE', label: 'Modérée' },
]
const OBJ_LABELS = { MOBILITY: 'Mobilité', FLEXIBILITY: 'Souplesse', RUNNING: 'Course', PAIN_RELIEF: 'Anti-douleur' }

export default function Settings() {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const { data: profile } = useProfile()
  const updateProfile = useUpdateProfile()
  const { data: sessions = [] } = useSessions()

  const [restDay, setRestDay] = useState('SATURDAY')
  const [tibiaPain, setTibiaPain] = useState('NONE')
  const [morningTime, setMorningTime] = useState('07:00')
  const [notif, setNotif] = useState(false)
  const [notifBusy, setNotifBusy] = useState(false)
  const [notifError, setNotifError] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (profile) {
      setRestDay(profile.restDay ?? 'SATURDAY')
      setTibiaPain(profile.tibiaPain ?? 'NONE')
      if (profile.morningTime) setMorningTime(profile.morningTime.slice(0, 5))
    }
  }, [profile])

  useEffect(() => {
    isPushEnabled().then(setNotif)
  }, [])

  async function toggleNotif() {
    setNotifError(null)
    setNotifBusy(true)
    try {
      if (notif) {
        await disablePush()
        setNotif(false)
      } else {
        await enablePush()
        setNotif(true)
      }
    } catch (e) {
      setNotifError(e.message)
    } finally {
      setNotifBusy(false)
    }
  }

  function save(patch) {
    updateProfile.mutate(
      { restDay, tibiaPain, ...patch },
      { onSuccess: () => { setSaved(true); setTimeout(() => setSaved(false), 1500) } },
    )
  }

  function exportCsv() {
    const header = 'date,jour,statut,duree_s,douleur_tibia,energie,exercices_faits\n'
    const rows = sessions.map((s) => {
      const done = (s.completions || []).filter((c) => c.status === 'DONE').length
      return [s.date, s.dayOfWeek ?? '', s.status, s.durationActualSeconds ?? '', s.tibiaPainRating ?? '', s.energyLevel ?? '', done].join(',')
    })
    const blob = new Blob([header + rows.join('\n')], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `mobilite-export-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  async function deleteAccount() {
    try {
      await api('/account', { method: 'DELETE' })
    } finally {
      logout()
    }
  }

  return (
    <div className="mx-auto min-h-dvh w-full max-w-md px-4 pb-28 pt-6">
      <h1 className="font-display text-4xl font-bold leading-none">Réglages</h1>
      <p className="mt-1 text-sm text-[var(--color-muted)]">{user?.email}</p>

      <Section title="Mon profil">
        <div className="grid grid-cols-3 gap-2">
          <Recap label="Objectifs" value={(profile?.objectives || []).map((o) => OBJ_LABELS[o] || o).join(', ') || '—'} />
          <Recap label="Muscu / sem." value={profile?.sportSessionsPerWeek ? `${profile.sportSessionsPerWeek}×` : '—'} />
          <Recap label="Réveil" value={profile?.morningTime ? profile.morningTime.slice(0, 5) : '—'} />
        </div>
      </Section>

      <Section title="Jour de repos">
        <Segmented options={REST_DAYS} value={restDay} onChange={(v) => { setRestDay(v); save({ restDay: v }) }} />
        <Hint>Le jour de repos est neutre : il ne casse pas ton streak.</Hint>
      </Section>

      <Section title="Douleur tibia">
        <Segmented options={TIBIA} value={tibiaPain} onChange={(v) => { setTibiaPain(v); save({ tibiaPain: v }) }} />
        <Hint>
          {tibiaPain === 'NONE'
            ? 'Aucun exercice supplémentaire.'
            : 'Un exercice « Soin tibia » est ajouté à ta séance du jour.'}
        </Hint>
      </Section>

      <Section title="Heure de réveil">
        <input
          type="time"
          value={morningTime}
          onChange={(e) => { setMorningTime(e.target.value); save({ morningTime: e.target.value }) }}
          className="tabular h-12 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 text-center font-display text-xl font-bold outline-none focus:border-accent"
        />
        <Hint>Sert au rappel push du matin.</Hint>
      </Section>

      <Section title="Notifications">
        <Row
          icon={<Bell size={18} />}
          label="Rappel du matin"
          hint={pushSupported() ? (notifBusy ? 'Activation…' : `Rappel à ${profile?.morningTime ? profile.morningTime.slice(0, 5) : '07:00'}`) : 'Non supporté sur cet appareil'}
          right={<Toggle on={notif} disabled={notifBusy || !pushSupported()} onClick={toggleNotif} />}
        />
        {notifError && (
          <p role="alert" className="mt-2 text-xs text-[var(--color-danger)]">{notifError}</p>
        )}
      </Section>

      <Section title="Mes données">
        <button
          onClick={exportCsv}
          className="flex w-full items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-left"
        >
          <span className="text-[var(--color-muted)]"><Download size={18} /></span>
          <span className="flex-1 text-sm font-medium">Exporter mes séances (CSV)</span>
        </button>
      </Section>

      <Section title="Compte">
        {!confirmDelete ? (
          <button
            onClick={() => setConfirmDelete(true)}
            className="flex w-full items-center gap-3 rounded-xl border border-[var(--color-danger)]/40 px-4 py-3 text-left text-[var(--color-danger)]"
          >
            <Trash size={18} />
            <span className="flex-1 text-sm font-semibold">Supprimer mon compte</span>
          </button>
        ) : (
          <div className="rounded-xl border border-[var(--color-danger)]/40 bg-[var(--color-danger)]/10 p-4">
            <p className="text-sm text-[var(--color-fg)]">
              Cette action supprime <strong>définitivement</strong> ton compte et toutes tes données (RGPD).
            </p>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => setConfirmDelete(false)}
                className="h-11 flex-1 rounded-xl border border-[var(--color-border)] text-sm font-semibold text-[var(--color-muted)]"
              >
                Annuler
              </button>
              <button
                onClick={deleteAccount}
                className="h-11 flex-1 rounded-xl bg-[var(--color-danger)] text-sm font-bold text-white"
              >
                Supprimer
              </button>
            </div>
          </div>
        )}
        <button onClick={logout} className="mt-3 w-full py-2 text-center text-sm text-[var(--color-muted)]">
          Se déconnecter
        </button>
      </Section>

      {saved && (
        <div className="fixed inset-x-0 bottom-24 z-50 mx-auto w-fit rounded-full bg-[var(--color-success)] px-4 py-1.5 text-sm font-semibold text-black">
          Enregistré
        </div>
      )}
    </div>
  )
}

function Section({ title, children }) {
  return (
    <section className="mt-6">
      <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--color-faint)]">{title}</h2>
      {children}
    </section>
  )
}

function Segmented({ options, value, onChange }) {
  return (
    <div className="flex gap-1.5">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={`h-11 flex-1 rounded-xl border text-sm font-semibold transition-colors ${
            value === o.value
              ? 'border-accent bg-accent-soft text-accent'
              : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-muted)]'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

function Row({ icon, label, hint, right }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3">
      <span className="text-[var(--color-muted)]">{icon}</span>
      <div className="flex-1">
        <div className="text-sm font-medium">{label}</div>
        {hint && <div className="text-xs text-[var(--color-faint)]">{hint}</div>}
      </div>
      {right}
    </div>
  )
}

function Toggle({ on, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      role="switch"
      aria-checked={on}
      className={`relative h-7 w-12 rounded-full transition-colors disabled:opacity-50 ${on ? 'bg-accent' : 'bg-[var(--color-border)]'}`}
    >
      <span
        className={`absolute top-0.5 h-6 w-6 rounded-full bg-white transition-transform ${on ? 'translate-x-5' : 'translate-x-0.5'}`}
      />
    </button>
  )
}

function Hint({ children }) {
  return <p className="mt-2 text-xs text-[var(--color-faint)]">{children}</p>
}

function Recap({ label, value }) {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
      <div className="text-[11px] font-semibold uppercase tracking-wide text-[var(--color-faint)]">{label}</div>
      <div className="mt-1 text-sm font-medium leading-tight">{value}</div>
    </div>
  )
}
