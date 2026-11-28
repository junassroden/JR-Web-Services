import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Logo from '../../components/ui/Logo'
import { useAuth } from '../../context/AuthContext'
import { errorMessage } from '../../lib/api'

export default function Login() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(location.state?.expired ? 'Your session has expired. Please log in again.' : '')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    document.title = 'Admin login · JR Web Services'
  }, [])

  if (user) return <Navigate to={location.state?.from ?? '/admin'} replace />

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Please enter your email and password.')
      return
    }
    setBusy(true)
    try {
      await login(email, password)
      navigate(location.state?.from ?? '/admin', { replace: true })
    } catch (err) {
      setError(err.response?.data?.errors?.email?.[0] ?? errorMessage(err))
      setBusy(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-cream to-paper px-5 py-16">
      <main className="w-full max-w-sm">
        <div className="text-center">
          <Logo />
          <h1 className="mt-8 text-3xl">Admin login</h1>
          <p className="mt-2 text-sm text-muted">Manage inquiries and prices.</p>
        </div>
        <form onSubmit={submit} noValidate className="card mt-8 space-y-5 p-7">
          <div>
            <label htmlFor="admin-email" className="label">
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'login-error' : undefined}
              required
            />
          </div>
          <div>
            <label htmlFor="admin-password" className="label">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="field"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'login-error' : undefined}
              required
            />
          </div>
          {error && (
            <p id="login-error" role="alert" className="rounded-xl bg-alert/8 px-4 py-3 text-sm text-alert">
              {error}
            </p>
          )}
          <button type="submit" disabled={busy} className="btn-primary w-full">
            {busy ? 'Logging in…' : 'Log in'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm">
          <Link to="/" className="text-muted hover:text-deep">
            ← Back to website
          </Link>
        </p>
      </main>
    </div>
  )
}
