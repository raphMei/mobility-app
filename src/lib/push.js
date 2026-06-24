import { api, API_BASE } from '../api/client'

export function pushSupported() {
  return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window
}

export async function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return null
  try {
    return await navigator.serviceWorker.register('/sw.js')
  } catch {
    return null
  }
}

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
  const raw = atob(base64)
  return Uint8Array.from([...raw].map((c) => c.charCodeAt(0)))
}

// Active les notifications : permission -> souscription PushManager -> envoi au backend.
export async function enablePush() {
  if (!pushSupported()) throw new Error('Notifications non supportées sur cet appareil.')

  const reg = (await navigator.serviceWorker.getRegistration()) || (await registerServiceWorker())
  if (!reg) throw new Error('Service worker indisponible.')

  const perm = await Notification.requestPermission()
  if (perm !== 'granted') throw new Error('Permission refusée.')

  // clé publique VAPID (endpoint public)
  const res = await fetch(`${API_BASE}/notifications/vapid-public-key`)
  const { publicKey } = await res.json()
  if (!publicKey) throw new Error('Clé serveur indisponible.')

  const sub = await reg.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: urlBase64ToUint8Array(publicKey),
  })

  await api('/notifications/subscribe', { method: 'POST', body: { subscription: JSON.stringify(sub) } })
  return true
}

export async function disablePush() {
  const reg = await navigator.serviceWorker.getRegistration()
  const sub = reg && (await reg.pushManager.getSubscription())
  if (sub) await sub.unsubscribe()
  await api('/notifications/subscribe', { method: 'DELETE' }).catch(() => {})
}

export async function isPushEnabled() {
  if (!pushSupported() || Notification.permission !== 'granted') return false
  const reg = await navigator.serviceWorker.getRegistration()
  const sub = reg && (await reg.pushManager.getSubscription())
  return !!sub
}
