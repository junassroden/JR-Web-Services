import { useFaqs } from '../../hooks/useApi'
import { SITE } from '../../lib/site'
import Icon from '../ui/Icon'
import LoadError from '../ui/LoadError'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

// Open question list (all answers visible) instead of an accordion: easier to scan, nothing hidden.
export default function Faq() {
  const { data: faqs, loading, error, retry } = useFaqs()

  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y bg-paper">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="faq-title"
            index="05"
            eyebrow="FAQ"
            title={
              <>
                Questions, <em className="accent text-royal">answered</em>
              </>
            }
          />
          <Reveal className="lg:pb-2">
            <a href={SITE.messenger} target="_blank" rel="noreferrer" className="link-arrow">
              Ask something else on Messenger <Icon name="arrowUpRight" className="size-4" />
            </a>
          </Reveal>
        </div>

        {error ? (
          <div className="mt-14">
            <LoadError error={error} onRetry={retry} what="the FAQ" />
          </div>
        ) : (
          <dl className="mt-14 grid gap-x-16 border-t border-line md:grid-cols-2">
            {loading
              ? [1, 2, 3, 4].map((i) => (
                  <div key={i} className="border-b border-line py-8">
                    <div className="skeleton h-5 w-3/4" />
                    <div className="skeleton mt-4 h-4 w-full" />
                  </div>
                ))
              : faqs.map((f, i) => (
                  <Reveal key={f.id} delay={(i % 2) * 80} className="border-b border-line py-8">
                    <dt className="text-[1.1rem] font-semibold tracking-tight text-ink">{f.question}</dt>
                    <dd className="mt-3 text-[0.98rem] text-muted">{f.answer}</dd>
                  </Reveal>
                ))}
          </dl>
        )}
      </div>
    </section>
  )
}
