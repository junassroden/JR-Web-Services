import { useInquiry } from '../../context/InquiryContext'
import { usePackages, useProjects } from '../../hooks/useApi'
import Icon from '../ui/Icon'
import LoadError from '../ui/LoadError'
import Price from '../ui/Price'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export default function Systems() {
  const { data: packages, loading, error, retry } = usePackages()
  const { data: projects } = useProjects()
  const { choosePackage } = useInquiry()

  const systems = packages?.filter((p) => p.category === 'system') ?? []
  const preview = projects?.find((p) => p.category === 'system')

  return (
    <section id="systems" aria-labelledby="systems-title" className="section-y overflow-hidden border-y border-line bg-soft">
      <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        <div>
          <SectionHeading
            id="systems-title"
            index="03"
            eyebrow="Custom systems"
            title={
              <>
                Systems built around <em className="accent text-royal">how</em> you work
              </>
            }
            intro="Web-based and custom coded, so your team can use them on any computer or phone with a browser."
          />

          {error ? (
            <div className="mt-10">
              <LoadError error={error} onRetry={retry} what="the systems list" />
            </div>
          ) : (
            <Reveal as="ul" className="mt-10 grid gap-x-8 sm:grid-cols-2">
              {(loading ? Array.from({ length: 8 }, (_, i) => ({ id: i })) : systems).map((s) => (
                <li key={s.id} className="border-b border-line">
                  {loading ? (
                    <div className="skeleton my-4 h-5" />
                  ) : (
                    <button
                      type="button"
                      onClick={() => choosePackage(s.id)}
                      className="group flex w-full items-baseline justify-between gap-4 py-3.5 text-left"
                      aria-label={`Ask about the ${s.name}, from ${s.price} pesos`}
                    >
                      <span className="text-[0.95rem] text-ink transition-colors group-hover:text-royal">{s.name}</span>
                      <Price amount={s.price} prefix={s.price_prefix} className="shrink-0 font-semibold text-ink" />
                    </button>
                  )}
                </li>
              ))}
              {!loading && <li className="border-b border-line py-3.5 text-[0.95rem] text-muted">and many more, just ask</li>}
            </Reveal>
          )}

          <Reveal className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex max-w-xs gap-2.5 text-sm text-muted">
              <Icon name="tag" className="mt-0.5 size-4 shrink-0 text-royal" />
              POS price is software only; hardware (barcode scanner, receipt printer) is not included.
            </p>
            <a href="#contact" className="btn-ghost shrink-0">
              Ask about a system
            </a>
          </Reveal>
        </div>

        <Reveal delay={120} className="relative">
          <figure className="overflow-hidden rounded-xl bg-white shadow-device ring-1 ring-ink/10">
            <div className="flex items-center gap-1.5 border-b border-line bg-soft px-4 py-3" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-ink/15" />
              <span className="size-2.5 rounded-full bg-ink/15" />
              <span className="size-2.5 rounded-full bg-ink/15" />
            </div>
            {preview ? (
              <img
                src={preview.desktop_image}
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
            <figcaption className="flex items-center justify-between border-t border-line px-4 py-3 text-xs text-muted">
              <span>Inventory dashboard preview</span>
              <span className="tag">Sample design</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
