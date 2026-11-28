import { usePackages } from '../../hooks/useApi'
import Price from '../ui/Price'
import Reveal from '../ui/Reveal'

// Honest numbers only: no years of experience or client counts (just starting out).
export default function Facts() {
  const { data: packages } = usePackages()
  const websites = (packages ?? []).filter((p) => p.category === 'website')
  const lowest = websites.length ? Math.min(...websites.map((p) => p.price)) : 199

  const facts = [
    { value: <Price amount={lowest} pesoClassName="text-[0.8em]" />, label: 'Starting price', note: 'for a one-page website' },
    { value: '1–3', label: 'Revisions included', note: 'depending on your plan' },
    { value: '1-on-1', label: 'Direct support', note: 'you talk to the developer' },
    { value: 'Free', label: 'Quote & plan', note: 'before any work starts' },
  ]

  return (
    <section aria-labelledby="facts-title" className="py-20 sm:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.6fr] lg:items-end lg:gap-16">
        <Reveal>
          <p className="eyebrow">Why it works</p>
          <h2 id="facts-title" className="mt-4 text-3xl sm:text-[2.6rem]">
            Good websites, built properly underneath.
          </h2>
        </Reveal>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 80} className="border-t border-deep/15 pt-5">
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="block font-serif text-4xl text-deep sm:text-[2.6rem]">{f.value}</span>
                <span className="mt-3 block text-sm font-medium text-deep">{f.label}</span>
                <span className="block text-[0.8rem] text-muted">{f.note}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
