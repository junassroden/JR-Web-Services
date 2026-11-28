import { useLocation } from 'react-router-dom'
import Icon, { FacebookIcon, MessengerIcon } from '../ui/Icon'
import Logo from '../ui/Logo'

// eslint-disable-next-line react-refresh/only-export-components
export const CONTACT = {
  facebook: 'https://facebook.com/jfwebservice',
  messenger: 'https://m.me/jfwebservice',
  email: 'info@jfwebservice.com',
  location: 'San Jose del Monte, Bulacan, Philippines',
}

const SERVICES = [
  { id: 'services', label: 'Business Websites' },
  { id: 'pricing', label: 'Custom & WordPress Sites' },
  { id: 'pricing', label: 'Online Stores' },
  { id: 'systems', label: 'Custom Systems' },
  { id: 'addons', label: 'Updates & Add-ons' },
]

const EXPLORE = [
  { id: 'work', label: 'Sample Work' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'process', label: 'Process' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
]

export default function Footer() {
  const { pathname } = useLocation()
  const href = (id) => (pathname === '/' ? `#${id}` : `/#${id}`)
  const year = new Date().getFullYear()

  const linkClass = 'text-white/65 transition-colors hover:text-sun'
  const headingClass = 'font-sans text-[0.7rem] font-medium tracking-[0.2em] text-white/45 uppercase'

  return (
    <footer className="bg-ink text-white">
      {/* Closing call to action */}
      <div className="container-x border-b border-white/10 py-16 sm:py-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm text-white/55">Have a project in mind?</p>
            <p className="mt-3 max-w-xl font-serif text-4xl leading-tight text-white sm:text-5xl">
              Let&rsquo;s build a website your business can be proud of.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={href('contact')} className="btn-accent">
              Get a Free Quote <Icon name="arrowRight" className="size-4" />
            </a>
            <a href={href('pricing')} className="btn border border-white/20 text-white hover:-translate-y-0.5 hover:bg-white/10">
              View Pricing
            </a>
          </div>
        </div>
      </div>

      <div className="container-x grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            Clean, affordable websites, online stores and custom systems for small businesses in the Philippines.
          </p>
          <p className="mt-4 text-sm text-white/40">{CONTACT.location}</p>
        </div>

        <nav aria-labelledby="footer-services">
          <h2 id="footer-services" className={headingClass}>Services</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {SERVICES.map((l) => (
              <li key={l.label}>
                <a href={href(l.id)} className={linkClass}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-explore">
          <h2 id="footer-explore" className={headingClass}>Explore</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {EXPLORE.map((l) => (
              <li key={l.label}>
                <a href={href(l.id)} className={linkClass}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={headingClass}>Get in touch</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a href={`mailto:${CONTACT.email}`} className={`inline-flex items-center gap-2.5 ${linkClass}`}>
                <Icon name="mail" className="size-4" /> {CONTACT.email}
              </a>
            </li>
            <li>
              <a href={CONTACT.messenger} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2.5 ${linkClass}`}>
                <MessengerIcon className="size-4" /> m.me/jfwebservice
              </a>
            </li>
          </ul>
          <div className="mt-6 flex gap-2">
            <a
              href={CONTACT.facebook}
              target="_blank"
              rel="noreferrer"
              className="inline-flex size-10 items-center justify-center rounded-full bg-white/8 text-white transition hover:-translate-y-0.5 hover:bg-white/15"
            >
              <FacebookIcon />
              <span className="sr-only">JR Web Services on Facebook</span>
            </a>
            <a
              href={CONTACT.messenger}
              target="_blank"
              rel="noreferrer"
              className="inline-flex size-10 items-center justify-center rounded-full bg-white/8 text-white transition hover:-translate-y-0.5 hover:bg-white/15"
            >
              <MessengerIcon />
              <span className="sr-only">Message JR Web Services on Messenger</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} JR Web Services. All rights reserved.</p>
          <p>Web design &amp; development · Philippines</p>
        </div>
      </div>
    </footer>
  )
}
