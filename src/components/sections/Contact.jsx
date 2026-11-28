import { useRef, useState } from 'react'
import { useInquiry } from '../../context/InquiryContext'
import { usePackages } from '../../hooks/useApi'
import { api, errorMessage } from '../../lib/api'
import { CATEGORY_LABELS, priceText } from '../../lib/format'
import { CONTACT } from '../layout/Footer'
import Icon, { MessengerIcon } from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const BUDGETS = ['Below ₱500', '₱500 – ₱1,000', '₱1,000 – ₱2,500', '₱2,500 – ₱5,000', 'Above ₱5,000', 'Not sure yet']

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

function Field({ id, label, optional, error, children, hint }) {
  return (
    <div>
      <label htmlFor={id} className="label">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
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
      const res = await api.post('/inquiries', { ...values, package_id: packageId || null })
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

  const describedBy = (name, hint) => [errors[name] && `inquiry-${name}-error`, hint && !errors[name] && `inquiry-${name}-hint`].filter(Boolean).join(' ') || undefined

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative bg-cream/60 py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading
            id="contact-title"
            eyebrow="Contact"
            title="Let's build your website"
            intro="Tell me a little about your business and what you need. I'll reply with a free quote and a simple plan."
          />

          <Reveal className="mt-10 space-y-3">
            <a
              href={CONTACT.messenger}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-2xl bg-white p-4 pr-5 shadow-soft ring-1 ring-line/70 transition duration-500 ease-out-soft hover:-translate-y-0.5 hover:shadow-lift"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-royal text-white">
                <MessengerIcon className="size-5" />
              </span>
              <span className="flex-1">
                <span className="block text-sm text-muted">Chat on Messenger</span>
                <span className="block font-medium text-deep">m.me/jfwebservice</span>
              </span>
              <Icon name="arrowUpRight" className="size-4 text-royal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="group flex items-center gap-4 rounded-2xl bg-white p-4 pr-5 shadow-soft ring-1 ring-line/70 transition duration-500 ease-out-soft hover:-translate-y-0.5 hover:shadow-lift"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-sun text-ink">
                <Icon name="mail" className="size-5" />
              </span>
              <span className="flex-1">
                <span className="block text-sm text-muted">Send an email</span>
                <span className="block font-medium text-deep">{CONTACT.email}</span>
              </span>
              <Icon name="arrowUpRight" className="size-4 text-royal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <p className="pt-3 text-sm text-muted">Based in {CONTACT.location}. Working with clients anywhere.</p>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div className="card p-6 sm:p-10">
            {status === 'sent' ? (
              <div ref={successRef} tabIndex={-1} role="status" className="py-10 text-center outline-none">
                <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-cream text-royal">
                  <Icon name="check" className="size-8" strokeWidth={2} />
                </span>
                <h3 className="mt-6 text-3xl">Message sent!</h3>
                <p className="mx-auto mt-3 max-w-sm text-muted">{successMessage}</p>
                <button type="button" onClick={() => setStatus('idle')} className="btn-ghost mt-8">
                  Send another message
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={submit} noValidate aria-describedby="form-note">
                <p id="form-note" className="mb-6 text-sm text-muted">
                  Fields marked <span aria-hidden="true">*</span>
                  <span className="sr-only">with an asterisk</span> are required.
                </p>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="inquiry-name" label={<>Your name *</>} error={errors.name}>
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
                  <Field id="inquiry-email" label={<>Email *</>} error={errors.email}>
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
                  <Field id="inquiry-phone" label="Phone" optional error={errors.phone}>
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
                  <Field id="inquiry-business" label="Business name" optional error={errors.business_name}>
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
                  <Field id="inquiry-package" label="Service / package" error={errors.package_id}>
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
                  <Field id="inquiry-budget" label="Budget" optional error={errors.budget}>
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
                      label={<>Message *</>}
                      error={errors.message}
                      hint="What does your business do, and what would you like your website to have?"
                    >
                      <textarea
                        id="inquiry-message"
                        name="message"
                        rows={5}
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

                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-muted">Your details are only used to reply to your inquiry.</p>
                  <button type="submit" disabled={status === 'sending'} className="btn-primary sm:min-w-44">
                    {status === 'sending' ? (
                      <>
                        <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden="true" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send inquiry <Icon name="arrowRight" className="size-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
