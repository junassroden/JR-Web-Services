import { useCallback } from 'react'
import { Link, Navigate, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import Icon from '../../components/ui/Icon'
import Logo from '../../components/ui/Logo'
import { useAuth } from '../../context/AuthContext'
import { errorMessage } from '../../lib/api'

/** Wraps admin API calls: on 401 the session is cleared and the user goes back to login. */
// eslint-disable-next-line react-refresh/only-export-components
export function useAdminError() {
  const { expire } = useAuth()
  const navigate = useNavigate()
  return useCallback(
    (err) => {
      if (err?.response?.status === 401) {
        expire()
        navigate('/admin/login', { replace: true, state: { expired: true } })
        return 'Your session has expired. Please log in again.'
      }
      return errorMessage(err)
    },
    [expire, navigate],
  )
}

export function RequireAdmin({ children }) {
  const { user, checking } = useAuth()
  const location = useLocation()
  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center text-muted" role="status">
        <span className="mr-3 size-5 animate-spin rounded-full border-2 border-line border-t-royal" aria-hidden="true" />
        Checking your session…
      </div>
    )
  }
  if (!user) return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  return children
}

const NAV = [
  { to: '/admin', label: 'Inquiries', icon: 'inbox', end: false, match: (p) => p === '/admin' || p.startsWith('/admin/inquiries') },
  { to: '/admin/packages', label: 'Packages & prices', icon: 'tag', match: (p) => p.startsWith('/admin/packages') },
]

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const onLogout = async () => {
    await logout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-[#f7f7fb]">
      <a href="#admin-main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 rounded-full bg-deep px-4 py-2 text-white">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-line/70 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <Logo />
            <span className="hidden rounded-full bg-mist px-2.5 py-0.5 text-xs font-medium text-royal sm:inline">Admin</span>
          </div>
          <div className="flex items-center gap-1 sm:gap-3">
            <Link to="/" className="hidden text-sm text-muted hover:text-deep sm:inline" target="_blank" rel="noreferrer">
              View site
            </Link>
            <span className="hidden text-sm text-muted md:inline">· {user?.name}</span>
            <button type="button" onClick={onLogout} className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-deep hover:bg-mist">
              <Icon name="logout" className="size-4" /> Log out
            </button>
          </div>
        </div>
        <nav aria-label="Admin" className="mx-auto max-w-6xl px-5 sm:px-8">
          <ul className="-mb-px flex gap-6">
            {NAV.map((n) => {
              const active = n.match(pathname)
              return (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    end
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex items-center gap-2 border-b-2 py-3 text-sm transition-colors ${
                      active ? 'border-sun text-deep' : 'border-transparent text-muted hover:text-deep'
                    }`}
                  >
                    <Icon name={n.icon} className="size-4" /> {n.label}
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </nav>
      </header>
      <main id="admin-main" tabIndex={-1} className="mx-auto max-w-6xl px-5 py-10 outline-none sm:px-8">
        <Outlet />
      </main>
    </div>
  )
}
