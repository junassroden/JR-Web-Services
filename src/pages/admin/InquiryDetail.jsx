import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Icon from '../../components/ui/Icon'
import { api } from '../../lib/api'
import { formatDate } from '../../lib/format'
import { useAdminError } from './AdminLayout'
import StatusBadge, { SourceBadge, STATUSES } from './StatusBadge'

export default function InquiryDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const handleError = useAdminError()
  const [inquiry, setInquiry] = useState(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [saving, setSaving] = useState(false)
  const [confirming, setConfirming] = useState(false)

  useEffect(() => {
    let alive = true
    api
      .get(`/admin/inquiries/${id}`)
      .then((res) => {
        if (!alive) return
        setInquiry(res.data.data)
        document.title = `Inquiry from ${res.data.data.name} · Admin`
      })
      .catch((err) => alive && setError(err.response?.status === 404 ? 'This inquiry no longer exists.' : handleError(err)))
    return () => {
      alive = false
    }
  }, [id, handleError])

  const changeStatus = async (status) => {
    setSaving(true)
    setNotice('')
    setError('')
    try {
      const res = await api.patch(`/admin/inquiries/${id}`, { status })
      setInquiry(res.data.data)
      setNotice(`Status changed to “${status}”.`)
    } catch (err) {
      setError(handleError(err))
    } finally {
      setSaving(false)
    }
  }

  const remove = async () => {
    setSaving(true)
    try {
      await api.delete(`/admin/inquiries/${id}`)
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(handleError(err))
      setSaving(false)
      setConfirming(false)
    }
  }

  return (
    <div className="max-w-3xl">
      <Link to="/admin" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
        <Icon name="arrowLeft" className="size-4" /> All inquiries
      </Link>

      {error && (
        <p role="alert" className="mt-6 rounded-xl bg-alert/8 px-4 py-3 text-sm text-alert">
          {error}
        </p>
      )}

      {!inquiry && !error && (
        <div className="mt-8 space-y-4">
          <div className="skeleton h-10 w-1/2" />
          <div className="skeleton h-40 w-full" />
        </div>
      )}

      {inquiry && (
        <>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-3xl sm:text-4xl">{inquiry.name}</h1>
              <p className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted">
                <StatusBadge status={inquiry.status} /> Received {formatDate(inquiry.created_at)}
              </p>
            </div>
            <a
              href={`mailto:${inquiry.email}?subject=${encodeURIComponent('Re: Your inquiry to JR Web Services')}`}
              className="btn-primary self-start"
            >
              <Icon name="mail" className="size-4" /> Reply by email
            </a>
          </div>

          <div className="card mt-8 p-6 sm:p-8">
            <dl className="grid gap-6 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted">Email</dt>
                <dd className="mt-1 font-medium break-all text-ink">
                  <a href={`mailto:${inquiry.email}`} className="hover:underline">{inquiry.email}</a>
                </dd>
              </div>
              <div>
                <dt className="text-muted">Phone</dt>
                <dd className="mt-1 font-medium text-ink">
                  {inquiry.phone ? <a href={`tel:${inquiry.phone.replace(/\s/g, '')}`} className="hover:underline">{inquiry.phone}</a> : '—'}
                </dd>
              </div>
              <div>
                <dt className="text-muted">Business</dt>
                <dd className="mt-1 font-medium text-ink">{inquiry.business_name || '—'}</dd>
              </div>
              <div>
                <dt className="text-muted">Service / package</dt>
                <dd className="mt-1 font-medium text-ink">{inquiry.package?.name ?? 'Not sure yet'}</dd>
              </div>
              <div>
                <dt className="text-muted">Budget</dt>
                <dd className="mt-1 font-medium text-ink">{inquiry.budget || '—'}</dd>
              </div>
              <div>
                <dt className="text-muted">Source</dt>
                <dd className="mt-1"><SourceBadge source={inquiry.source} /></dd>
              </div>
              <div>
                <dt className="text-muted">IP address</dt>
                <dd className="mt-1 font-medium text-ink">{inquiry.ip_address || '—'}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-muted">Message</dt>
                <dd className="mt-2 rounded-xl bg-paper p-4 leading-relaxed whitespace-pre-wrap text-ink">{inquiry.message}</dd>
              </div>
            </dl>
          </div>

          <div className="card mt-6 flex flex-col gap-6 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
            <div>
              <label htmlFor="status" className="label">
                Status
              </label>
              <select
                id="status"
                value={inquiry.status}
                disabled={saving}
                onChange={(e) => changeStatus(e.target.value)}
                className="field w-56 capitalize"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <p className="mt-2 h-5 text-sm text-[#1f6b3d]" role="status">
                {notice}
              </p>
            </div>

            {confirming ? (
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Confirm delete">
                <span className="text-sm text-ink">Delete this inquiry for good?</span>
                <button type="button" onClick={remove} disabled={saving} className="btn bg-alert px-4 py-2 text-white hover:bg-[#c92a2d]">
                  Yes, delete
                </button>
                <button type="button" onClick={() => setConfirming(false)} className="btn-ghost px-4 py-2">
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirming(true)}
                className="inline-flex items-center gap-2 self-start rounded-full px-3 py-2 text-sm text-alert hover:bg-alert/8 sm:self-auto"
              >
                <Icon name="trash" className="size-4" /> Delete inquiry
              </button>
            )}
          </div>
        </>
      )}
    </div>
  )
}
