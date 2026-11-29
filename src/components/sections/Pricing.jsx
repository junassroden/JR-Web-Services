import { usePackages, useProjects } from '../../hooks/useApi'
import Icon from '../ui/Icon'
import LoadError from '../ui/LoadError'
import Price from '../ui/Price'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

// Which sample design illustrates each package (same pairing as the Facebook posts).
const SAMPLE_FOR = {
  starter: 'brewlune-coffee',
  basic: 'nailora-studio',
  standard: 'dentara-family-dental',
  'custom-website': 'ironvale-builders',
  'custom-store': 'mirabake-merienda',
  'wordpress-website': 'islavia-travel',
  'shopify-woocommerce-store': 'telaya-atelier',
}

// Short tags shown on the bigger builds.
const TAGS = {
  'custom-website': 'HTML · CSS · JS · PHP',
  'custom-store': 'Cart · checkout · admin',
  'wordpress-website': 'Easy to update yourself',
  'shopify-woocommerce-store': 'Shopify or WooCommerce',
}

function GroupTitle({ children, note, id }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <h3 id={id} className="text-lg">
        {children}
      </h3>
      <span aria-hidden="true" className="hidden h-px flex-1 translate-y-[-0.3rem] bg-line sm:block" />
      {note && <p className="text-sm text-muted">{note}</p>}
    </div>
  )
}

function Thumb({ project, className = '' }) {
  return (
    <div className={`overflow-hidden rounded-lg bg-mist ring-1 ring-ink/10 ${className}`}>
      {project ? (
        <img
          src={project.thumbnail ?? project.desktop_image}
          alt={`${project.title} sample design`}
          loading="lazy"
          decoding="async"
          width="720"
          height="450"
          className="aspect-[16/10] size-full object-cover object-left-top"
        />
      ) : (
        <div className="skeleton aspect-[16/10] w-full rounded-none" />
      )}
    </div>
  )
}

function PlanCard({ plan, project, delay }) {
  const popular = plan.is_popular
  return (
    <Reveal as="li" delay={delay} className={`relative flex flex-col rounded-2xl p-3 ${popular ? 'bg-ink text-white' : 'border border-line bg-white'}`}>
      <div className="relative">
        <Thumb project={project} />
        {popular && <span className="absolute top-2.5 right-2.5 rounded-md bg-sun px-2 py-0.5 text-xs font-semibold text-ink">Most popular</span>}
      </div>
      <div className="flex flex-1 flex-col px-4 pt-6 pb-5 sm:px-5">
        <h4 className={`text-lg font-semibold tracking-tight ${popular ? 'text-white' : 'text-ink'}`}>{plan.name}</h4>
        <p className={`mt-1 min-h-[2.75rem] text-sm ${popular ? 'text-white/65' : 'text-muted'}`}>{plan.description}</p>
        <p className="mt-4">
          <Price
            amount={plan.price}
            className={`text-[2.75rem] leading-none font-semibold tracking-tight ${popular ? 'text-white' : 'text-ink'}`}
            pesoClassName="text-[0.75em]"
          />
        </p>
        <ul className={`mt-6 space-y-2.5 border-t pt-5 text-[0.93rem] ${popular ? 'border-white/15' : 'border-line'}`}>
          {plan.features.map((f) => (
            <li key={f} className="flex gap-2.5">
              <Icon name="check" strokeWidth={2.4} className={`mt-1 size-4 shrink-0 ${popular ? 'text-sun' : 'text-royal'}`} />
              <span className={popular ? 'text-white/90' : ''}>{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}

function BuildCard({ pkg, project, dark = false, delay }) {
  return (
    <Reveal
      as="li"
      delay={delay}
      className={`flex flex-col gap-5 rounded-2xl p-3 sm:flex-row sm:items-center ${dark ? 'bg-ink text-white' : 'border border-line bg-white'}`}
    >
      <Thumb project={project} className="sm:w-48 sm:shrink-0" />
      <div className="px-3 pb-3 sm:px-0 sm:py-2 sm:pr-4">
        {TAGS[pkg.slug] && <p className={`text-xs font-medium ${dark ? 'text-sun' : 'text-royal'}`}>{TAGS[pkg.slug]}</p>}
        <h4 className={`mt-1.5 text-lg font-semibold tracking-tight ${dark ? 'text-white' : 'text-ink'}`}>{pkg.name}</h4>
        <p className={`mt-1 text-sm ${dark ? 'text-white/65' : 'text-muted'}`}>{pkg.description}</p>
        <p className="mt-3">
          <Price
            amount={pkg.price}
            prefix={pkg.price_prefix}
            className={`text-2xl font-semibold tracking-tight ${dark ? 'text-white [&_.text-muted]:text-white/55' : 'text-ink'}`}
          />
        </p>
      </div>
    </Reveal>
  )
}

export default function Pricing() {
  const { data: packages, loading, error, retry } = usePackages()
  const { data: projects } = useProjects()

  const sample = (slug) => projects?.find((p) => p.slug === SAMPLE_FOR[slug])
  const by = (fn) => (packages ?? []).filter(fn)

  const plans = by((p) => p.category === 'website' && !p.price_prefix)
  const customCoded = by((p) => ['custom-website', 'custom-store'].includes(p.slug))
  const platform = by((p) => ['wordpress-website', 'shopify-woocommerce-store'].includes(p.slug))
  const systems = by((p) => p.category === 'system')
  const addons = by((p) => p.category === 'addon')
  const dashboard = projects?.find((p) => p.category === 'system')

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section-y bg-paper">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="pricing-title"
            index="02"
            eyebrow="Pricing"
            title={
              <>
                Simple, <em className="accent text-royal">honest</em> prices
              </>
            }
            intro="Every offer, in one place. Student-friendly rates, and you'll know the full price before any work starts."
          />
          <Reveal className="text-sm text-muted lg:max-w-[15rem] lg:pb-2 lg:text-right">
            Own .com domain is optional and paid separately.
          </Reveal>
        </div>

        {error ? (
          <div className="mt-14">
            <LoadError error={error} onRetry={retry} what="the prices" />
          </div>
        ) : loading ? (
          <ul className="mt-16 grid gap-5 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <li key={i} className="card space-y-4 p-3">
                <div className="skeleton aspect-[16/10] w-full" />
                <div className="space-y-3 p-4">
                  <div className="skeleton h-5 w-24" />
                  <div className="skeleton h-10 w-28" />
                  <div className="skeleton h-4 w-4/5" />
                  <div className="skeleton h-4 w-3/5" />
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-16 space-y-20">
            {/* 1. Website packages */}
            <div role="group" aria-labelledby="price-websites">
              <GroupTitle id="price-websites" note="Pick the size that fits your business">
                Website packages
              </GroupTitle>
              <ul className="mt-6 grid gap-5 lg:grid-cols-3">
                {plans.map((plan, i) => (
                  <PlanCard key={plan.id} plan={plan} project={sample(plan.slug)} delay={i * 80} />
                ))}
              </ul>
            </div>

            {/* 2 + 3. Bigger builds */}
            <div className="grid gap-16 xl:grid-cols-2 xl:gap-10">
              <div role="group" aria-labelledby="price-custom">
                <GroupTitle id="price-custom">Custom coded</GroupTitle>
                <ul className="mt-6 grid gap-4">
                  {customCoded.map((p, i) => (
                    <BuildCard key={p.id} pkg={p} project={sample(p.slug)} delay={i * 80} />
                  ))}
                </ul>
              </div>
              <div role="group" aria-labelledby="price-platform">
                <GroupTitle id="price-platform">Platform based</GroupTitle>
                <ul className="mt-6 grid gap-4">
                  {platform.map((p, i) => (
                    <BuildCard key={p.id} pkg={p} project={sample(p.slug)} dark={i === 1} delay={i * 80} />
                  ))}
                </ul>
              </div>
            </div>

            {/* 4. Custom systems */}
            <div id="systems" role="group" aria-labelledby="price-systems" className="scroll-mt-28">
              <GroupTitle id="price-systems" note="Web-based and custom coded">
                Custom systems
              </GroupTitle>
              <div className="mt-6 grid gap-8 rounded-2xl border border-line bg-soft p-6 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-12">
                <div>
                  <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-1">
                    {systems.map((s) => (
                      <li key={s.id} className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                        <span className="text-[0.95rem] text-ink">{s.name}</span>
                        <Price amount={s.price} prefix={s.price_prefix} className="shrink-0 font-semibold text-ink" />
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 rounded-xl bg-white px-4 py-3 text-sm ring-1 ring-line">
                    <span className="font-semibold text-ink">And many more.</span>{' '}
                    <span className="text-muted">Tell me your idea and I&rsquo;ll quote it.</span>
                  </p>
                  <p className="mt-4 flex gap-2 text-xs text-muted">
                    <Icon name="tag" className="mt-px size-4 shrink-0 text-royal" />
                    POS price is software only; hardware (barcode scanner, receipt printer) is not included.
                  </p>
                </div>
                <figure>
                  <div className="overflow-hidden rounded-xl bg-white shadow-device ring-1 ring-ink/10">
                    <div className="flex gap-1.5 border-b border-line bg-soft px-3.5 py-2.5" aria-hidden="true">
                      <span className="size-2.5 rounded-full bg-ink/15" />
                      <span className="size-2.5 rounded-full bg-ink/15" />
                      <span className="size-2.5 rounded-full bg-ink/15" />
                    </div>
                    {dashboard ? (
                      <img
                        src={dashboard.desktop_image}
                        alt="Stoklio inventory dashboard sample: stock movement chart, low-stock alerts and recent products"
                        loading="lazy"
                        decoding="async"
                        width="1440"
                        height="900"
                        className="aspect-[16/10] w-full object-cover object-top"
                      />
                    ) : (
                      <div className="skeleton aspect-[16/10] w-full rounded-none" />
                    )}
                  </div>
                  <figcaption className="mt-3 flex items-center gap-2 text-sm text-muted">
                    <span className="badge-sample">Sample design</span> Inventory system dashboard
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* 5. Add-ons */}
            <div id="addons" role="group" aria-labelledby="price-addons" className="scroll-mt-28">
              <GroupTitle id="price-addons" note="Add to any package">
                Add-ons
              </GroupTitle>
              <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {addons.map((a, i) => (
                  <Reveal as="li" key={a.id} delay={i * 60} className="flex flex-col justify-between rounded-2xl border border-line bg-white p-5">
                    <span>
                      <span className="block font-medium text-ink">{a.name}</span>
                      <span className="mt-1 block text-sm text-muted">{a.description}</span>
                    </span>
                    <Price amount={a.price} suffix={a.price_suffix} className="mt-5 text-xl font-semibold tracking-tight text-ink" />
                  </Reveal>
                ))}
              </ul>
            </div>

            {/* One call to action for the whole price list */}
            <Reveal className="flex flex-col items-start justify-between gap-6 border-t border-line pt-10 sm:flex-row sm:items-center">
              <p className="max-w-lg text-lg text-muted">
                <span className="font-semibold text-ink">Not sure which one fits?</span> Tell me about your business and
                I&rsquo;ll recommend the right option.
              </p>
              <a href="#contact" className="btn-primary shrink-0 px-7">
                Get a free quote <Icon name="arrowRight" className="size-4" />
              </a>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  )
}
