import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api, tokenStore } from '../lib/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [checking, setChecking] = useState(() => Boolean(tokenStore.get()))

  // On load, confirm a saved token is still valid.
  useEffect(() => {
    if (!tokenStore.get()) return
    api
      .get('/admin/me')
      .then((res) => setUser(res.data.user))
      .catch(() => tokenStore.clear())
      .finally(() => setChecking(false))
  }, [])

  const login = useCallback(async (email, password) => {
    const res = await api.post('/admin/login', { email, password })
    tokenStore.set(res.data.token)
    setUser(res.data.user)
  }, [])

  const logout = useCallback(async () => {
    try {
      await api.post('/admin/logout')
    } catch {
      // token may already be expired; log out locally anyway
    }
    tokenStore.clear()
    setUser(null)
  }, [])

  // Called when the API answers 401 (expired token).
  const expire = useCallback(() => {
    tokenStore.clear()
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, checking, login, logout, expire }), [user, checking, login, logout, expire])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
