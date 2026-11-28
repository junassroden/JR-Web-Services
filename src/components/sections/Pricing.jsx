import { useInquiry } from '../../context/InquiryContext'
import { usePackages } from '../../hooks/useApi'
import Icon from '../ui/Icon'
import LoadError from '../ui/LoadError'
import Price from '../ui/Price'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

function PlanCard({ plan, onChoose, delay }) {
  const popular = plan.is_popular
  return (
    <Reveal
      as="li"
      delay={delay}
      className={`relative flex flex-col rounded-2xl p-8 transition duration-500 ease-out-soft hover:-translate-y-1 sm:p-9 ${
        popular
          ? 'bg-deep text-white shadow-lift lg:-my-4 lg:py-12'
          : 'border border-line bg-white hover:border-royal/25 hover:shadow-soft'
      }`}
    >
      {popular && (
        <p className="absolute -top-3.5 left-8 rounded-full bg-sun px-3.5 py-1 text-xs font-medium tracking-wide text-ink">
          Most Popular
        </p>
      )}
      <h3 className={`text-2xl ${popular ? 'text-white' : ''}`}>{plan.name}</h3>
      <p className={`mt-2 min-h-12 text-sm ${popular ? 'text-white/70' : 'text-muted'}`}>{plan.description}</p>
      <p className="mt-6">
        <Price
          amount={plan.price}
          prefix={plan.price_prefix}
          suffix={plan.price_suffix}
          className={`font-serif text-5xl tracking-tight ${popular ? 'text-white' : 'text-deep'}`}
          pesoClassName="text-[0.8em]"
        />
      </p>
      <ul className={`mt-8 flex-1 space-y-3.5 border-t pt-8 text-[0.95rem] ${popular ? 'border-white/15' : 'border-line/70'}`}>
        {plan.features.map((f) => (
          <li key={f} className="flex gap-3">
            <Icon
              name="check"
              strokeWidth={2.2}
              className={`mt-0.5 size-[1.1rem] shrink-0 ${popular ? 'text-sun' : 'text-royal'}`}
            />
            <span className={popular ? 'text-white/90' : ''}>{f}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => onChoose(plan.id)}
        className={`mt-9 w-full ${popular ? 'btn-accent' : 'btn-primary'}`}
        aria-label={`Choose the ${plan.name} plan`}
      >
        Choose {plan.name}
      </button>
    </Reveal>
  )
}

function PlanSkeleton() {
  return (
    <li className="card space-y-4 p-9">
      <div className="skeleton h-7 w-28" />
      <div className="skeleton h-4 w-full" />
      <div className="skeleton h-12 w-36" />
      <div className="space-y-3 pt-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="skeleton h-4 w-4/5" />
        ))}
      </div>
      <div className="skeleton mt-6 h-11 w-full rounded-full" />
    </li>
  )
}

export default function Pricing() {
  const { data: packages, loading, error, retry } = usePackages()
  const { choosePackage } = useInquiry()

  const plans = packages?.filter((p) => p.category === 'website' && !p.price_prefix) ?? []
  const bigger = packages?.filter((p) => ['website', 'store'].includes(p.category) && p.price_prefix) ?? []
  const addons = packages?.filter((p) => p.category === 'addon') ?? []

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="pricing-title"
          eyebrow="Pricing"
          align="center"
          title="Simple, honest prices"
          intro="Student-friendly rates to help small businesses get online. You'll know the full price before any work starts."
        />

        {error ? (
          <div className="mt-14">
            <LoadError error={error} onRetry={retry} what="the prices" />
          </div>
        ) : (
          <>
            <ul className="mt-16 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
              {loading
                ? [1, 2, 3].map((i) => <PlanSkeleton key={i} />)
                : plans.map((plan, i) => <PlanCard key={plan.id} plan={plan} onChoose={choosePackage} delay={i * 90} />)}
            </ul>

            {/* Bigger builds */}
            {!loading && bigger.length > 0 && (
              <Reveal className="mt-20">
                <h3 className="text-center font-sans text-xs font-medium tracking-[0.18em] text-muted uppercase">
                  Need something bigger?
                </h3>
                <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {bigger.map((p) => (
                    <li key={p.id}>
                      <button
                        type="button"
                        onClick={() => choosePackage(p.id)}
                        className="group flex h-full w-full flex-col rounded-2xl border border-line/80 bg-paper p-6 text-left transition duration-500 ease-out-soft hover:-translate-y-1 hover:border-royal/25 hover:bg-white hover:shadow-soft"
                      >
                        <span className="flex items-center gap-2 text-xs text-muted">
                          <Icon name={p.category === 'store' ? 'bag' : 'monitor'} className="size-4 text-royal" />
                          {p.category === 'store' ? 'Online store' : 'Website'}
                        </span>
                        <span className="mt-3 font-serif text-xl text-deep">{p.name}</span>
                        <span className="mt-2 flex-1 text-sm text-muted">{p.description}</span>
                        <span className="mt-5 flex items-end justify-between">
                          <Price amount={p.price} prefix={p.price_prefix} className="font-serif text-3xl text-deep" />
                          <span className="inline-flex items-center gap-1 text-sm text-royal">
                            Inquire
                            <Icon name="arrowRight" className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            {/* Add-ons */}
            {!loading && addons.length > 0 && (
              <Reveal id="addons" className="mx-auto mt-16 max-w-4xl scroll-mt-28">
                <div className="rounded-3xl bg-cream/70 p-7 sm:p-9">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-2xl">Add-ons</h3>
                    <p className="text-sm text-muted">Own .com domain: optional, paid separately.</p>
                  </div>
                  <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
                    {addons.map((a) => (
                      <li key={a.id} className="flex items-baseline justify-between gap-4 border-b border-deep/10 py-3.5">
                        <span>
                          <span className="block text-[0.95rem] font-medium text-deep">{a.name}</span>
                          <span className="block text-sm text-muted">{a.description}</span>
                        </span>
                        <Price amount={a.price} suffix={a.price_suffix} className="shrink-0 font-serif text-xl text-deep" />
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}
          </>
        )}
      </div>
    </section>
  )
}
