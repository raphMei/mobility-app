import { authState, useAuthStore } from '../store/useAuthStore'

export const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

export class ApiError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

async function raw(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  if (auth) {
    const token = authState().accessToken
    if (token) headers.Authorization = `Bearer ${token}`
  }
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })
  return res
}

// Tente un refresh une seule fois si l'access token est expiré (401/403).
let refreshing = null
async function tryRefresh() {
  const rt = authState().refreshToken
  if (!rt) return false
  refreshing =
    refreshing ||
    fetch(`${API_BASE}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken: rt }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null)
  const data = await refreshing
  refreshing = null
  if (data?.accessToken) {
    useAuthStore.getState().setTokens(data)
    return true
  }
  useAuthStore.getState().logout()
  return false
}

export async function api(path, opts = {}) {
  let res = await raw(path, opts)
  if ((res.status === 401 || res.status === 403) && opts.auth !== false) {
    const ok = await tryRefresh()
    if (ok) res = await raw(path, opts)
  }
  if (res.status === 204) return null
  const data = await res.json().catch(() => null)
  if (!res.ok) {
    throw new ApiError(res.status, data?.message || `Erreur ${res.status}`)
  }
  return data
}
