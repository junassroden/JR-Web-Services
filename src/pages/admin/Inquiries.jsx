import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import Icon from '../../components/ui/Icon'
import { api } from '../../lib/api'
import { formatDate } from '../../lib/format'
import { useAdminError } from './AdminLayout'
import StatusBadge, { SourceBadge, STATUSES } from './StatusBadge'

export default function Inquiries() {
  const [params, setParams] = useSearchParams()
  const status = params.get('status') ?? ''
  const page = Number(params.get('page') ?? 1)
  const search = params.get('search') ?? ''
  const [query, setQuery] = useState(search)
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const handleError = useAdminError()
  const navigate = useNavigate()

  useEffect(() => {
    document.title = 'Inquiries · Admin'
  }, [])

  useEffect(() => {
    let alive = true
    setLoading(true)
    setError('')
    api
      .get('/admin/inquiries', { params: { status: status || undefined, page, search: search || undefined } })
      .then((res) => alive && setData(res.data))
      .catch((err) => alive && setError(handleError(err)))
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
  }, [status, page, search, handleError])

  const setParam = (changes) => {
    const next = new URLSearchParams(params)
    Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)))
    setParams(next)
  }

  const counts = data?.counts ?? {}
  const total = STATUSES.reduce((sum, s) => sum + (counts[s] ?? 0), 0)
  const rows = data?.data ?? []
  const meta = data?.meta

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl sm:text-4xl">Inquiries</h1>
          <p className="mt-1 text-sm text-muted">Messages sent through the contact form.</p>
        </div>
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault()
            setParam({ search: query.trim(), page: '' })
          }}
          className="relative w-full sm:w-72"
        >
          <label htmlFor="inq-search" className="sr-only">
            Search by name, email or business
          </label>
          <Icon name="search" className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
          <input
            id="inq-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, email, business"
            className="field py-2.5 pl-10"
          />
        </form>
      </div>

      <div role="group" aria-label="Filter by status" className="mt-8 flex flex-wrap gap-2">
        {[{ value: '', label: 'All', count: total }, ...STATUSES.map((s) => ({ value: s, label: s, count: counts[s] ?? 0 }))].map((f) => (
          <button
            key={f.label}
            type="button"
            aria-pressed={status === f.value}
            onClick={() => setParam({ status: f.value, page: '' })}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm capitalize transition ${
              status === f.value ? 'bg-ink text-white' : 'bg-white text-muted ring-1 ring-line hover:text-ink'
            }`}
          >
            {f.label}
            <span className={`rounded-full px-1.5 text-xs ${status === f.value ? 'bg-white/15' : 'bg-mist'}`}>{f.count}</span>
          </button>
        ))}
      </div>

      {error && (
        <p role="alert" className="mt-6 rounded-xl bg-alert/8 px-4 py-3 text-sm text-alert">
          {error}
        </p>
      )}

      <div className="card mt-6 overflow-hidden">
        {loading && !data ? (
          <div className="space-y-3 p-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="skeleton h-10 w-full" />
            ))}
          </div>
        ) : rows.length === 0 ? (
          <div className="px-6 py-16 text-center text-muted">
            <Icon name="inbox" className="mx-auto size-8 text-line" />
            <p className="mt-3">{search || status ? 'No inquiries match this filter.' : 'No inquiries yet. They will show up here.'}</p>
          </div>
        ) : (
          <>
            {/* Table on larger screens */}
            <table className={`hidden w-full text-left text-sm md:table ${loading ? 'opacity-60' : ''}`}>
              <caption className="sr-only">Inquiries, newest first</caption>
              <thead className="border-b border-line bg-paper text-xs tracking-wide text-muted uppercase">
                <tr>
                  <th scope="col" className="px-6 py-3 font-medium">From</th>
                  <th scope="col" className="px-4 py-3 font-medium">Service</th>
                  <th scope="col" className="px-4 py-3 font-medium">Source</th>
                  <th scope="col" className="px-4 py-3 font-medium">Received</th>
                  <th scope="col" className="px-4 py-3 font-medium">Status</th>
                  <th scope="col" className="px-6 py-3"><span className="sr-only">Open</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/70">
                {rows.map((r) => (
                  <tr
                    key={r.id}
                    onClick={() => navigate(`/admin/inquiries/${r.id}`)}
                    className={`cursor-pointer transition-colors hover:bg-paper ${r.status === 'new' ? 'font-medium' : ''}`}
                  >
                    <td className="px-6 py-4">
                      <span className="block text-ink">{r.name}</span>
                      <span className="block text-xs font-normal text-muted">
                        {r.email}
                        {r.business_name ? ` · ${r.business_name}` : ''}
                      </span>
                    </td>
                    <td className="px-4 py-4 font-normal text-muted">{r.package?.name ?? 'Not sure yet'}</td>
                    <td className="px-4 py-4"><SourceBadge source={r.source} /></td>
                    <td className="px-4 py-4 font-normal whitespace-nowrap text-muted">{formatDate(r.created_at)}</td>
                    <td className="px-4 py-4"><StatusBadge status={r.status} /></td>
                    <td className="px-6 py-4 text-right">
                      <Link to={`/admin/inquiries/${r.id}`} onClick={(e) => e.stopPropagation()} className="text-sm font-normal text-royal hover:underline">
                        Open<span className="sr-only"> inquiry from {r.name}</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Cards on phones */}
            <ul className="divide-y divide-line/70 md:hidden">
              {rows.map((r) => (
                <li key={r.id}>
                  <Link to={`/admin/inquiries/${r.id}`} className="block px-5 py-4 hover:bg-paper">
                    <span className="flex items-center justify-between gap-3">
                      <span className={`text-ink ${r.status === 'new' ? 'font-medium' : ''}`}>{r.name}</span>
                      <StatusBadge status={r.status} />
                    </span>
                    <span className="mt-1 block text-xs text-muted">{r.email}</span>
                    <span className="mt-1 block text-xs text-muted">
                      {r.package?.name ?? 'Not sure yet'} · {r.source === 'chat_widget' ? 'Chat' : 'Form'} · {formatDate(r.created_at)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      {meta && meta.last_page > 1 && (
        <nav aria-label="Pagination" className="mt-6 flex items-center justify-between text-sm">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setParam({ page: String(page - 1) })}
            className="btn-ghost px-4 py-2"
          >
            ← Previous
          </button>
          <span className="text-muted">
            Page {meta.current_page} of {meta.last_page}
          </span>
          <button
            type="button"
            disabled={page >= meta.last_page}
            onClick={() => setParam({ page: String(page + 1) })}
            className="btn-ghost px-4 py-2"
          >
            Next →
          </button>
        </nav>
      )}
    </div>
  )
}
