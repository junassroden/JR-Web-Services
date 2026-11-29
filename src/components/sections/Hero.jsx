import { Link } from 'react-router-dom'
import { usePackages, useProjects } from '../../hooks/useApi'
import Icon from '../ui/Icon'
import Price from '../ui/Price'

const HERO_SAMPLE = 'brewlune-coffee'

export default function Hero() {
  const { data: projects } = useProjects()
  const { data: packages } = usePackages()
  const sample = projects?.find((p) => p.slug === HERO_SAMPLE) ?? projects?.[0]
  const websites = (packages ?? []).filter((p) => p.category === 'website')
  const startsAt = websites.length ? Math.min(...websites.map((p) => p.price)) : 199

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-line bg-paper pt-[4.5rem]">
      <div className="container-x grid items-center gap-16 pt-14 pb-20 sm:pt-20 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pt-24 lg:pb-28">
        <div className="max-w-xl">
          <p className="animate-fade-up index-label">
            <span className="size-1.5 rounded-full bg-sun" aria-hidden="true" />
            Web design for small businesses · Philippines
          </p>
          <h1
            id="hero-title"
            className="animate-fade-up mt-7 text-[2.9rem] leading-[1.02] sm:text-6xl lg:text-[4.5rem]"
            style={{ animationDelay: '80ms' }}
          >
            Websites that make your business look its <em className="accent text-royal">best</em>.
          </h1>
          <p className="animate-fade-up mt-7 max-w-[30rem] text-lg text-muted" style={{ animationDelay: '160ms' }}>
            Clean, fast, mobile-friendly websites, online stores and custom systems. Built by a student developer, priced
            for businesses that are just starting out.
          </p>

          <div className="animate-fade-up mt-10 flex flex-wrap items-center gap-x-6 gap-y-4" style={{ animationDelay: '240ms' }}>
            <a href="#contact" className="btn-primary px-7">
              Get a free quote
            </a>
            <a href="#work" className="link-arrow">
              View sample work <Icon name="arrowRight" className="size-4" />
            </a>
          </div>

          <dl className="animate-fade-up mt-14 grid max-w-md grid-cols-3 border-t border-line pt-6" style={{ animationDelay: '320ms' }}>
            <div>
              <dt className="text-xs text-muted">Websites from</dt>
              <dd className="mt-1 text-xl font-semibold tracking-tight">
                <Price amount={startsAt} />
              </dd>
            </div>
            <div className="border-l border-line pl-5">
              <dt className="text-xs text-muted">Quote</dt>
              <dd className="mt-1 text-xl font-semibold tracking-tight">Free</dd>
            </div>
            <div className="border-l border-line pl-5">
              <dt className="text-xs text-muted">Support</dt>
              <dd className="mt-1 text-xl font-semibold tracking-tight">1-on-1</dd>
            </div>
          </dl>
        </div>

        {/* Browser window with an overlapping phone */}
        <figure className="animate-fade-up relative mx-auto w-full max-w-[38rem] pb-10 lg:max-w-none lg:pb-12" style={{ animationDelay: '200ms' }}>
          <div className="overflow-hidden rounded-xl bg-white shadow-device ring-1 ring-ink/10">
            <div className="flex items-center gap-3 border-b border-line bg-soft px-3.5 py-2.5" aria-hidden="true">
              <span className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-ink/15" />
                <span className="size-2.5 rounded-full bg-ink/15" />
                <span className="size-2.5 rounded-full bg-ink/15" />
              </span>
              <span className="mx-auto w-1/2 truncate rounded-md bg-white px-3 py-0.5 text-center text-[0.68rem] text-muted ring-1 ring-line">
                {sample ? `${sample.slug.replace(/-/g, '')}.com` : 'yourbusiness.com'}
              </span>
              <span className="w-9" />
            </div>
            <div className="aspect-[16/10] bg-mist">
              {sample ? (
                <img
                  src={sample.desktop_image}
                  alt={`${sample.title} sample design, desktop view`}
                  fetchPriority="high"
                  decoding="async"
                  width="1440"
                  height="900"
                  className="size-full object-cover object-top"
                />
              ) : (
                <div className="skeleton size-full rounded-none" />
              )}
            </div>
          </div>

          <div className="absolute bottom-0 -left-3 w-[24%] rounded-[1.35rem] bg-ink p-[5px] shadow-device sm:-left-8 lg:-left-10">
            <div className="aspect-[500/1083] overflow-hidden rounded-[1.1rem] bg-mist">
              {sample?.mobile_image ? (
                <img
                  src={sample.mobile_image}
                  alt={`${sample.title} sample design, mobile view`}
                  decoding="async"
                  width="500"
                  height="1083"
                  className="size-full object-cover object-top"
                />
              ) : (
                <div className="skeleton size-full rounded-none" />
              )}
            </div>
          </div>

          {sample && (
            <figcaption className="absolute right-0 bottom-0 flex items-center gap-2 text-xs text-muted sm:text-sm">
              <span className="badge-sample">Sample design</span>
              <Link to={`/work/${sample.slug}`} className="hover:text-ink">
                {sample.title}
                <span className="hidden sm:inline"> · {sample.industry}</span>
              </Link>
            </figcaption>
          )}
        </figure>
      </div>
    </section>
  )
}
