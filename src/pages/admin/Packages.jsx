import { useEffect, useState } from 'react'
import { api } from '../../lib/api'
import { CATEGORY_LABELS, formatNumber } from '../../lib/format'
import { useAdminError } from './AdminLayout'

function PackageRow({ pkg, onSaved }) {
  const handleError = useAdminError()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(() => toForm(pkg))
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  function toForm(p) {
    return {
      name: p.name,
      price: String(p.price),
      price_prefix: p.price_prefix ?? '',
      description: p.description ?? '',
      features: (p.features ?? []).join('\n'),
      is_popular: p.is_popular,
      is_active: p.is_active,
    }
  }

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const save = async (e) => {
    e.preventDefault()
    const price = Number(form.price)
    if (!form.name.trim() || !Number.isInteger(price) || price < 0) {
      setMessage({ type: 'error', text: 'Please enter a name and a whole-number price.' })
      return
    }
    setSaving(true)
    setMessage({ type: '', text: '' })
    try {
      const res = await api.patch(`/admin/packages/${pkg.id}`, {
        name: form.name.trim(),
        price,
        price_prefix: form.price_prefix || null,
        description: form.description.trim() || null,
        features: form.features.split('\n').map((s) => s.trim()).filter(Boolean),
        is_popular: form.is_popular,
        is_active: form.is_active,
      })
      onSaved(res.data.data)
      setForm(toForm(res.data.data))
      setMessage({ type: 'ok', text: 'Saved. The website shows the new details right away.' })
    } catch (err) {
      setMessage({ type: 'error', text: handleError(err) })
    } finally {
      setSaving(false)
    }
  }

  const fid = (k) => `pkg-${pkg.id}-${k}`

  return (
    <li className="border-b border-line/70 last:border-b-0">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={fid('form')}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left hover:bg-paper"
      >
        <span>
          <span className={`font-medium ${pkg.is_active ? 'text-deep' : 'text-muted line-through'}`}>{pkg.name}</span>
          {pkg.is_popular && <span className="ml-2 rounded-full bg-sun-soft px-2 py-0.5 text-xs text-ink">Popular</span>}
          {!pkg.is_active && <span className="ml-2 rounded-full bg-mist px-2 py-0.5 text-xs text-muted">Hidden</span>}
        </span>
        <span className="shrink-0 text-sm text-deep">
          {pkg.price_prefix ? `${pkg.price_prefix} ` : ''}₱{formatNumber(pkg.price)}
          {pkg.price_suffix ?? ''}
          <span className="ml-3 text-royal">{open ? 'Close' : 'Edit'}</span>
        </span>
      </button>

      {open && (
        <form id={fid('form')} onSubmit={save} className="grid gap-5 border-t border-line/70 bg-paper px-6 py-6 sm:grid-cols-2">
          <div>
            <label htmlFor={fid('name')} className="label">Name</label>
            <input id={fid('name')} value={form.name} onChange={set('name')} className="field" maxLength={100} />
          </div>
          <div className="grid grid-cols-[auto_1fr] gap-3">
            <div>
              <label htmlFor={fid('prefix')} className="label">Prefix</label>
              <select id={fid('prefix')} value={form.price_prefix} onChange={set('price_prefix')} className="field">
                <option value="">none</option>
                <option value="from">from</option>
              </select>
            </div>
            <div>
              <label htmlFor={fid('price')} className="label">Price (₱, whole pesos)</label>
              <input id={fid('price')} type="number" min="0" step="1" inputMode="numeric" value={form.price} onChange={set('price')} className="field" />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor={fid('desc')} className="label">Short description</label>
            <input id={fid('desc')} value={form.description} onChange={set('description')} className="field" maxLength={500} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor={fid('features')} className="label">Features <span className="font-normal text-muted">(one per line)</span></label>
            <textarea id={fid('features')} rows={4} value={form.features} onChange={set('features')} className="field" />
          </div>
          <div className="flex flex-wrap gap-6 sm:col-span-2">
            <label className="inline-flex items-center gap-2 text-sm text-deep">
              <input type="checkbox" checked={form.is_active} onChange={set('is_active')} className="size-4 accent-royal" />
              Show on website
            </label>
            {pkg.category === 'website' && !pkg.price_prefix && (
              <label className="inline-flex items-center gap-2 text-sm text-deep">
                <input type="checkbox" checked={form.is_popular} onChange={set('is_popular')} className="size-4 accent-royal" />
                Mark as “Most Popular”
              </label>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <button type="submit" disabled={saving} className="btn-primary px-5 py-2.5">
              {saving ? 'Saving…' : 'Save changes'}
            </button>
            <p role="status" className={`text-sm ${message.type === 'error' ? 'text-alert' : 'text-[#1f6b3d]'}`}>
              {message.text}
            </p>
          </div>
        </form>
      )}
    </li>
  )
}

export default function Packages() {
  const handleError = useAdminError()
  const [packages, setPackages] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    document.title = 'Packages & prices · Admin'
    api
      .get('/admin/packages')
      .then((res) => setPackages(res.data.data))
      .catch((err) => setError(handleError(err)))
  }, [handleError])

  const onSaved = (updated) => setPackages((list) => list.map((p) => (p.id === updated.id ? updated : p)))

  return (
    <div>
      <h1 className="text-3xl sm:text-4xl">Packages & prices</h1>
      <p className="mt-1 max-w-xl text-sm text-muted">
        Change prices and features here and the website updates automatically. Untick “Show on website” to hide a package.
      </p>

      {error && (
        <p role="alert" className="mt-6 rounded-xl bg-alert/8 px-4 py-3 text-sm text-alert">
          {error}
        </p>
      )}

      {!packages && !error && <div className="skeleton mt-8 h-64 w-full" />}

      {packages &&
        ['website', 'store', 'system', 'addon'].map((cat) => {
          const items = packages.filter((p) => p.category === cat)
          if (!items.length) return null
          return (
            <section key={cat} className="mt-10" aria-labelledby={`cat-${cat}`}>
              <h2 id={`cat-${cat}`} className="font-sans text-xs font-medium tracking-[0.18em] text-muted uppercase">
                {CATEGORY_LABELS[cat]}
              </h2>
              <ul className="card mt-3 overflow-hidden">
                {items.map((p) => (
                  <PackageRow key={p.id} pkg={p} onSaved={onSaved} />
                ))}
              </ul>
            </section>
          )
        })}
    </div>
  )
}
