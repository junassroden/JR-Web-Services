import { useLocation } from 'react-router-dom'
import { SITE } from '../../lib/site'
import { FacebookIcon, MessengerIcon } from '../ui/Icon'
import Logo from '../ui/Logo'

const LINKS = [
  { id: 'services', label: 'Services' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'work', label: 'Work' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
]

// Simple footer: brand + contact, one row of links (no 4-column link farm).
export default function Footer() {
  const { pathname } = useLocation()
  const href = (id) => (pathname === '/' ? `#${id}` : id === 'contact' ? '/contact' : `/#${id}`)
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-white">
      <div className="container-x grid gap-12 pt-16 pb-12 md:grid-cols-[1.2fr_1fr] md:items-end">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-white/60">
            Clean, affordable websites, online stores and custom systems for small businesses in the Philippines.
          </p>
        </div>
        <address className="grid gap-1.5 text-[0.95rem] not-italic md:justify-self-end md:text-right">
          <a href={`mailto:${SITE.email}`} className="text-white transition-colors hover:text-sun">{SITE.email}</a>
          <a href={SITE.url} className="text-white/60 transition-colors hover:text-white">{SITE.url.replace(/^https?:\/\//, '')}</a>
          <span className="text-white/40">{SITE.location}</span>
        </address>
      </div>

      <div className="container-x flex flex-col gap-6 border-t border-white/10 py-7 text-sm md:flex-row md:items-center md:justify-between">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LINKS.map((l) => (
              <li key={l.id}>
                <a href={href(l.id)} className="text-white/60 transition-colors hover:text-white">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-5">
          <a href={SITE.facebook} target="_blank" rel="noreferrer" className="text-white/60 transition-colors hover:text-white">
            <FacebookIcon className="size-5" />
            <span className="sr-only">JR Web Services on Facebook</span>
          </a>
          <a href={SITE.messenger} target="_blank" rel="noreferrer" className="text-white/60 transition-colors hover:text-white">
            <MessengerIcon className="size-5" />
            <span className="sr-only">Message JR Web Services on Messenger</span>
          </a>
          <span className="text-white/35">© {year} JR Web Services</span>
        </div>
      </div>
    </footer>
  )
}
