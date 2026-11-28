import { usePackages, useProjects } from '../../hooks/useApi'
import DeviceMockup from '../ui/DeviceMockup'
import Icon from '../ui/Icon'
import Price from '../ui/Price'

const HERO_SAMPLE = 'kapehan-sa-kanto'

const FEATURES = [
  { icon: 'pen', title: 'Hand-coded', text: 'Built around your business, not a template.' },
  { icon: 'phone', title: 'Mobile-first', text: 'Looks right on every phone and screen.' },
  { icon: 'zap', title: 'Fast by design', text: 'Lean code and optimized images.' },
  { icon: 'search', title: 'SEO-ready', text: 'Clean structure that Google can read.' },
]

export default function Hero() {
  const { data: projects } = useProjects()
  const sample = projects?.find((p) => p.slug === HERO_SAMPLE) ?? projects?.[0]
  const { data: packages } = usePackages()
  const websites = (packages ?? []).filter((p) => p.category === 'website')
  const startsAt = websites.length ? Math.min(...websites.map((p) => p.price)) : 199

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-[4.5rem]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-cream/70 via-paper to-paper" />
        <div className="absolute top-10 right-[-12rem] size-[40rem] rounded-full bg-royal/[0.05] blur-3xl" />
      </div>

      <div className="container-x grid items-center gap-14 pt-14 pb-16 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:pt-24 lg:pb-20">
        <div className="max-w-xl">
          <p className="animate-fade-up eyebrow">Web design &amp; development · Bulacan, Philippines</p>
          <h1
            id="hero-title"
            className="animate-fade-up mt-6 text-[2.65rem] leading-[1.03] sm:text-6xl lg:text-[4.25rem]"
            style={{ animationDelay: '80ms' }}
          >
            Websites that make your business look its{' '}
            <span className="relative inline-block font-normal whitespace-nowrap italic">
              best.
              <svg
                aria-hidden="true"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-[0.2em] w-full text-sun"
              >
                <path d="M2 9C50 3 120 2 198 6" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="animate-fade-up mt-7 max-w-md text-[1.075rem] text-muted" style={{ animationDelay: '160ms' }}>
            Clean, fast and mobile-friendly websites, online stores and custom systems for small businesses, at prices
            made for starting out.
          </p>

          <div className="animate-fade-up mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: '240ms' }}>
            <a href="#contact" className="btn-accent">
              Get a Free Quote <Icon name="arrowRight" className="size-4" />
            </a>
            <a href="#work" className="btn-ghost">
              View Sample Work
            </a>
          </div>

          <ul
            className="animate-fade-up mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted"
            style={{ animationDelay: '320ms' }}
          >
            <li className="flex items-baseline gap-1.5">
              <span>Starts at</span>
              <Price amount={startsAt} className="font-serif text-xl text-deep" />
            </li>
            {['Free quote', 'Free hosting on Starter'].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Icon name="check" className="size-4 text-royal" strokeWidth={2} /> {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-fade-up relative" style={{ animationDelay: '200ms' }}>
          <DeviceMockup
            eager
            desktop={sample?.desktop_image}
            mobile={sample?.mobile_image}
            alt={sample ? `${sample.title} sample design` : undefined}
            className="mx-auto max-w-[36rem] lg:max-w-none"
          />
          {sample && (
            <p className="badge-sample absolute top-3 left-3 sm:top-4 sm:left-4">
              <Icon name="sparkle" className="size-3.5 text-sun" strokeWidth={2} /> Sample Design
            </p>
          )}
        </div>
      </div>

      {/* Feature strip */}
      <div className="container-x pb-6">
        <ul className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <li
              key={f.title}
              className={`animate-fade-up flex gap-3.5 py-6 pr-4 sm:py-7 ${i % 2 === 1 ? 'pl-4 sm:pl-6' : ''} ${
                i > 0 ? 'lg:border-l lg:border-line lg:pl-6' : ''
              } ${i % 2 === 1 ? 'border-l border-line' : ''} ${i >= 2 ? 'border-t border-line lg:border-t-0' : ''}`}
              style={{ animationDelay: `${380 + i * 60}ms` }}
            >
              <Icon name={f.icon} className="mt-0.5 size-5 shrink-0 text-royal" />
              <div>
                <p className="text-sm font-medium text-deep">{f.title}</p>
                <p className="mt-0.5 text-[0.8rem] leading-snug text-muted">{f.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
