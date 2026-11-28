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
    <section id="systems" aria-labelledby="systems-title" className="relative overflow-hidden bg-deep py-24 text-white sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-0 size-[34rem] rounded-full bg-royal/40 blur-3xl" />
      <div className="relative container-x grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <SectionHeading
            id="systems-title"
            eyebrow="Custom systems"
            light
            title="Systems built around how you work"
            intro="Web-based and custom coded, so you can use them on any computer or phone with a browser."
          />

          {error ? (
            <div className="mt-10">
              <LoadError error={error} onRetry={retry} what="the systems list" light />
            </div>
          ) : (
            <Reveal as="ul" className="mt-10 grid gap-x-8 sm:grid-cols-2">
              {(loading ? Array.from({ length: 8 }, (_, i) => ({ id: i })) : systems).map((s) => (
                <li key={s.id} className="border-b border-white/12">
                  {loading ? (
                    <div className="my-4 h-5 animate-pulse rounded bg-white/10" />
                  ) : (
                    <button
                      type="button"
                      onClick={() => choosePackage(s.id)}
                      className="group flex w-full items-baseline justify-between gap-4 py-3.5 text-left"
                      aria-label={`Ask about the ${s.name}, from ${s.price} pesos`}
                    >
                      <span className="text-[0.95rem] text-white/90 transition-colors group-hover:text-sun">{s.name}</span>
                      <Price amount={s.price} prefix={s.price_prefix} className="shrink-0 font-serif text-lg text-white [&_.text-muted]:text-white/50" />
                    </button>
                  )}
                </li>
              ))}
              {!loading && (
                <li className="border-b border-white/12 py-3.5 text-[0.95rem] text-white/60 italic">…and many more</li>
              )}
            </Reveal>
          )}

          <Reveal className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex max-w-xs gap-2.5 text-sm text-white/65">
              <Icon name="tag" className="mt-0.5 size-4 shrink-0 text-sun" />
              POS price is software only; hardware (barcode scanner, receipt printer) is not included.
            </p>
            <a href="#contact" className="btn-accent shrink-0">
              Ask about a system
            </a>
          </Reveal>
        </div>

        <Reveal delay={120} className="relative">
          <figure className="overflow-hidden rounded-2xl bg-white/5 p-2 shadow-device ring-1 ring-white/15">
            <div className="flex items-center gap-1.5 px-3 py-2" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-white/25" />
              <span className="size-2.5 rounded-full bg-white/25" />
              <span className="size-2.5 rounded-full bg-white/25" />
            </div>
            {preview ? (
              <img
                src={preview.desktop_image}
                alt="StockWise inventory dashboard sample: stock movement chart, low-stock alerts and recent products"
                loading="lazy"
                decoding="async"
                width="1440"
                height="900"
                className="aspect-[16/10] w-full rounded-xl object-cover object-top"
              />
            ) : (
              <div className="aspect-[16/10] w-full animate-pulse rounded-xl bg-white/10" />
            )}
            <figcaption className="flex items-center justify-between px-3 pt-3 pb-1 text-xs text-white/60">
              <span>Inventory dashboard preview</span>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 tracking-wide uppercase">Sample Design</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
