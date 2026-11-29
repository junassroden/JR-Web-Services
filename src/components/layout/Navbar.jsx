import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Icon from '../ui/Icon'
import Logo from '../ui/Logo'
import { SITE } from '../../lib/site'

export const NAV_LINKS = [
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'process', label: 'Process' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const menuButton = useRef(null)
  const panel = useRef(null)

  // Solid background once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the section currently in view (home page only).
  useEffect(() => {
    if (!isHome) return setActive('')
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [isHome])

  // Mobile menu: lock scroll, close on Escape, keep focus inside.
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panel.current?.querySelector('a')?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
      if (e.key === 'Tab' && panel.current) {
        const items = panel.current.querySelectorAll('a, button')
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          menuButton.current?.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          menuButton.current?.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  // Close the menu when the route changes.
  useEffect(() => setOpen(false), [pathname])

  // Off the home page, "Contact" goes to the standalone /contact page.
  const href = (id) => (isHome ? `#${id}` : id === 'contact' ? '/contact' : `/#${id}`)
  const solid = scrolled || open || !isHome

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ease-out-soft ${
        solid ? 'border-b border-line bg-white/85 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only rounded-full bg-ink px-4 py-2 text-white focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <nav aria-label="Main" className="container-x flex h-[4.5rem] items-center justify-between gap-6">
        <Logo onClick={() => setOpen(false)} />

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={href(link.id)}
                aria-current={active === link.id ? 'true' : undefined}
                className={`relative rounded-full px-3.5 py-2 text-[0.92rem] font-medium transition-colors duration-300 hover:text-ink ${
                  active === link.id ? 'text-ink' : 'text-muted'
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-sun transition-transform duration-500 ease-out-soft ${
                    active === link.id ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={href('contact')} className="btn-primary hidden min-h-11 px-5 text-sm sm:inline-flex">
            Get a Quote
          </a>
          <button
            ref={menuButton}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-ink transition hover:bg-soft lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} className="size-6" />
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={panel}
        hidden={!open}
        className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-white lg:hidden"
      >
        <ul className="container-x flex flex-col py-6">
          {NAV_LINKS.map((link, i) => (
            <li key={link.id} className="animate-fade-up" style={{ animationDelay: `${i * 40}ms` }}>
              <a
                href={href(link.id)}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-line py-4 font-display text-2xl font-bold tracking-tight text-ink"
              >
                {link.label}
                <Icon name="arrowRight" className="size-5 text-royal/60" />
              </a>
            </li>
          ))}
        </ul>
        <div className="container-x pb-10">
          <a href={href('contact')} onClick={() => setOpen(false)} className="btn-primary w-full">
            Get a Quote
          </a>
          <p className="mt-6 text-center text-sm text-muted">
            Or message us on{' '}
            <a className="text-royal underline underline-offset-4" href={SITE.messenger} target="_blank" rel="noreferrer">
              Messenger
            </a>
          </p>
        </div>
      </div>
    </header>
  )
}
