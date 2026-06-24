import { useMutation } from '@tanstack/react-query'
import { api } from './client'
import { useAuthStore } from '../store/useAuthStore'

export function useLogin() {
  const setAuth = useAuthStore((s) => s.setAuth)
  return useMutation({
    mutationFn: (body) => api('/auth/login', { method: 'POST', body, auth: false }),
    onSuccess: setAuth,
  })
}

export function useRegister() {
  const setAuth = useAuthStore((s) => s.setAuth)
  return useMutation({
    mutationFn: (body) => api('/auth/register', { method: 'POST', body, auth: false }),
    onSuccess: setAuth,
  })
}
