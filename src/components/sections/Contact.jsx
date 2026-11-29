import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useInquiry } from '../../context/InquiryContext'
import { usePackages } from '../../hooks/useApi'
import { api, errorMessage } from '../../lib/api'
import { CATEGORY_LABELS, priceText } from '../../lib/format'
import { SITE } from '../../lib/site'
import Icon, { MessengerIcon } from '../ui/Icon'
import Reveal from '../ui/Reveal'

const BUDGETS = ['Prefer not to say', 'Below ₱500', '₱500 – ₱1,000', '₱1,000 – ₱2,500', '₱2,500 – ₱5,000', 'Above ₱5,000']

// Sidebar checklist: what helps me give an accurate quote.
const WHAT_TO_INCLUDE = [
  'What your business does and who your customers are',
  'How many pages you need (or what should be on them)',
  'Features, e.g. online orders, booking, a contact form',
  'Your current website or Facebook page, if any',
  'When you would like to launch',
]

const EMPTY = { name: '', email: '', phone: '', business_name: '', budget: '', message: '', website: '' }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[0-9+()\-\s]{7,30}$/

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  if (values.phone.trim() && !PHONE_RE.test(values.phone.trim())) errors.phone = 'Please enter a valid phone number.'
  if (values.message.trim().length < 10) errors.message = 'Please tell me a little more (at least 10 characters).'
  if (values.message.length > 3000) errors.message = 'Please keep your message under 3,000 characters.'
  return errors
}

function Field({ id, label, required, error, children, hint }) {
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
        {required ? (
          <span className="text-royal"> *</span>
        ) : (
          <span className="font-normal text-muted"> (optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-alert">
          {error}
        </p>
      )}
    </div>
  )
}

/**
 * Contact block: heading on top, form (left, wide) + "Project information" sidebar (right).
 * `standalone` = used on the /contact page (h1 + breadcrumb) instead of as a home page section.
 */
export default function Contact({ standalone = false }) {
  const { data: packages } = usePackages()
  const { packageId, setPackageId } = useInquiry()
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent
  const [formError, setFormError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const formRef = useRef(null)
  const successRef = useRef(null)

  const grouped = ['website', 'store', 'system', 'addon']
    .map((cat) => ({ cat, items: packages?.filter((p) => p.category === cat) ?? [] }))
    .filter((g) => g.items.length)

  const update = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }))
  }

  const focusFirstError = (errs) => {
    const first = ['name', 'email', 'phone', 'business_name', 'package_id', 'budget', 'message'].find((k) => errs[k])
    if (first) formRef.current?.querySelector(`[name="${first}"]`)?.focus()
  }

  const submit = async (e) => {
    e.preventDefault()
    setFormError('')
    const clientErrors = validate(values)
    if (Object.keys(clientErrors).length) {
      setErrors(clientErrors)
      focusFirstError(clientErrors)
      return
    }

    setStatus('sending')
    try {
      const res = await api.post('/inquiries', {
        ...values,
        budget: values.budget === 'Prefer not to say' ? '' : values.budget,
        package_id: packageId || null,
        source: 'contact_form',
      })
      setSuccessMessage(res.data.message)
      setStatus('sent')
      setValues(EMPTY)
      setPackageId('')
      window.setTimeout(() => successRef.current?.focus(), 50)
    } catch (err) {
      setStatus('idle')
      if (err.response?.status === 422 && err.response.data?.errors) {
        const serverErrors = Object.fromEntries(Object.entries(err.response.data.errors).map(([k, v]) => [k, v[0]]))
        setErrors(serverErrors)
        focusFirstError(serverErrors)
      } else {
        setFormError(errorMessage(err))
      }
    }
  }

  const describedBy = (name, hint) =>
    [errors[name] && `inquiry-${name}-error`, hint && !errors[name] && `inquiry-${name}-hint`].filter(Boolean).join(' ') || undefined

  const Heading = standalone ? 'h1' : 'h2'

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className={`relative bg-paper ${standalone ? 'pt-[4.5rem] pb-28 lg:pb-36' : 'section-y'}`}
    >
      <div className="container-x">
        {/* Heading area */}
        <Reveal className={`max-w-3xl ${standalone ? 'pt-10 sm:pt-14' : ''}`}>
          {standalone && (
            <nav aria-label="Breadcrumb" className="mb-10">
              <ol className="flex items-center gap-2 text-sm text-muted">
                <li>
                  <Link to="/" className="hover:text-ink">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink">
                  Contact
                </li>
              </ol>
            </nav>
          )}
          <p className="index-label">
            {!standalone && <span className="num text-royal">06</span>}
            {!standalone && <span aria-hidden="true" className="h-px w-6 bg-line" />}
            Start a project
          </p>
          <Heading id="contact-title" className={`mt-5 ${standalone ? 'text-[2.6rem] sm:text-6xl lg:text-[4rem]' : 'text-[2.3rem] sm:text-5xl lg:text-[3.6rem]'}`}>
            Tell me about your <em className="accent text-royal">website</em> project.
          </Heading>
          <p className="mt-6 max-w-[38rem] text-lg text-muted">
            Share what your business does, your current website or Facebook page if you have one, and what you need. I&rsquo;ll
            reply with a free quote and the simplest way to build it.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.7fr_1fr] lg:items-start lg:gap-10">
          {/* Form */}
          <Reveal delay={80}>
            <div className="rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-9">
              {status === 'sent' ? (
                <div ref={successRef} tabIndex={-1} role="status" className="py-12 text-center outline-none">
                  <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-royal/10 text-royal">
                    <Icon name="check" className="size-7" strokeWidth={2.4} />
                  </span>
                  <h3 className="mt-6 text-3xl">Message sent.</h3>
                  <p className="mx-auto mt-3 max-w-sm text-muted">{successMessage}</p>
                  <button type="button" onClick={() => setStatus('idle')} className="btn-ghost mt-8">
                    Send another message
                  </button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={submit} noValidate aria-describedby="form-note">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="inquiry-name" label="Name" required error={errors.name}>
                      <input
                        id="inquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        maxLength={100}
                        value={values.name}
                        onChange={update}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={describedBy('name')}
                        className="field"
                      />
                    </Field>
                    <Field id="inquiry-email" label="Email" required error={errors.email}>
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        maxLength={150}
                        value={values.email}
                        onChange={update}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={describedBy('email')}
                        className="field"
                      />
                    </Field>
                    <Field id="inquiry-phone" label="Phone" error={errors.phone}>
                      <input
                        id="inquiry-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        inputMode="tel"
                        maxLength={30}
                        placeholder="09XX XXX XXXX"
                        value={values.phone}
                        onChange={update}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={describedBy('phone')}
                        className="field"
                      />
                    </Field>
                    <Field id="inquiry-business" label="Business name" error={errors.business_name}>
                      <input
                        id="inquiry-business"
                        name="business_name"
                        type="text"
                        autoComplete="organization"
                        maxLength={150}
                        value={values.business_name}
                        onChange={update}
                        aria-invalid={Boolean(errors.business_name)}
                        aria-describedby={describedBy('business_name')}
                        className="field"
                      />
                    </Field>
                    <Field id="inquiry-package" label="Service needed" error={errors.package_id}>
                      <select
                        id="inquiry-package"
                        name="package_id"
                        value={packageId}
                        onChange={(e) => {
                          setPackageId(e.target.value)
                          if (errors.package_id) setErrors((err) => ({ ...err, package_id: undefined }))
                        }}
                        aria-invalid={Boolean(errors.package_id)}
                        aria-describedby={describedBy('package_id')}
                        className="field"
                      >
                        <option value="">Not sure yet</option>
                        {grouped.map((g) => (
                          <optgroup key={g.cat} label={CATEGORY_LABELS[g.cat]}>
                            {g.items.map((p) => (
                              <option key={p.id} value={String(p.id)}>
                                {p.name} · {priceText(p)}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </Field>
                    <Field id="inquiry-budget" label="Estimated budget" error={errors.budget}>
                      <select
                        id="inquiry-budget"
                        name="budget"
                        value={values.budget}
                        onChange={update}
                        aria-invalid={Boolean(errors.budget)}
                        aria-describedby={describedBy('budget')}
                        className="field"
                      >
                        <option value="">Choose a range</option>
                        {BUDGETS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <div className="sm:col-span-2">
                      <Field
                        id="inquiry-message"
                        label="Tell me about your project"
                        required
                        error={errors.message}
                        hint="See the list on the right for what helps me quote accurately."
                      >
                        <textarea
                          id="inquiry-message"
                          name="message"
                          rows={6}
                          required
                          maxLength={3000}
                          value={values.message}
                          onChange={update}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={describedBy('message', true)}
                          className="field resize-y"
                        />
                      </Field>
                    </div>

                    {/* Honeypot: hidden from people and screen readers; bots tend to fill it in. */}
                    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                      <label htmlFor="inquiry-website">Website</label>
                      <input id="inquiry-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={update} />
                    </div>
                  </div>

                  {formError && (
                    <p role="alert" className="mt-6 rounded-xl bg-alert/8 px-4 py-3 text-sm text-alert">
                      {formError}
                    </p>
                  )}

                  <div className="mt-8 flex flex-col-reverse gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p id="form-note" className="text-xs text-muted">
                      <span className="text-royal">*</span> Required. Your details are only used to reply to you.
                    </p>
                    <button type="submit" disabled={status === 'sending'} className="btn-primary sm:min-w-52">
                      {status === 'sending' ? (
                        <>
                          <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden="true" />
                          Sending…
                        </>
                      ) : (
                        <>
                          Send project inquiry <Icon name="arrowRight" className="size-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          {/* Sidebar */}
          <Reveal as="aside" delay={160} aria-label="Project information" className="space-y-5 lg:sticky lg:top-28">
            <div className="rounded-2xl bg-soft p-7">
              <h3 className="text-lg">Project information</h3>
              <p className="mt-1 text-sm text-muted">What to include in your message:</p>
              <ul className="mt-5 space-y-3 text-[0.95rem]">
                {WHAT_TO_INCLUDE.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Icon name="check" strokeWidth={2.4} className="mt-1 size-4 shrink-0 text-royal" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-line p-7">
              <dl className="space-y-4 text-[0.95rem]">
                <div>
                  <dt className="text-xs text-muted">Email</dt>
                  <dd className="mt-0.5">
                    <a href={`mailto:${SITE.email}`} className="font-medium break-all text-ink hover:text-royal">
                      {SITE.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Messenger</dt>
                  <dd className="mt-0.5">
                    <a href={SITE.messenger} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-medium text-ink hover:text-royal">
                      <MessengerIcon className="size-4 text-royal" /> {SITE.messengerLabel}
                    </a>
                  </dd>
                </div>
              </dl>
              <div className="mt-6 border-t border-line pt-5">
                <p className="font-semibold text-ink">JR Web Services</p>
                <p className="mt-1 text-sm text-muted">
                  Websites, online stores and custom systems for small businesses. Based in {SITE.location.replace(', Philippines', '')}, working
                  with clients anywhere.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
