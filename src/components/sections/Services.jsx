import { usePackages } from '../../hooks/useApi'
import Icon from '../ui/Icon'
import Price from '../ui/Price'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

// Each card shows the lowest live price of the packages it covers (from the API).
const SERVICES = [
  {
    title: 'Business Websites',
    text: 'One to five pages with everything customers look for: services, photos, map and contact buttons.',
    slugs: ['starter', 'basic', 'standard'],
    target: '#pricing',
    link: 'See plans',
  },
  {
    title: 'Custom Coded Websites',
    text: 'Hand-coded in HTML, CSS, JavaScript and PHP. No page builder, nothing you don’t need.',
    slugs: ['custom-website'],
    target: '#pricing',
    link: 'See pricing',
  },
  {
    title: 'WordPress Websites',
    text: 'A site you can update yourself, with pages, a blog and easy editing.',
    slugs: ['wordpress-website'],
    target: '#pricing',
    link: 'See pricing',
  },
  {
    title: 'Online Stores',
    text: 'Sell online with a product catalog, cart and checkout. Custom built, Shopify or WooCommerce.',
    category: 'store',
    target: '#pricing',
    link: 'See pricing',
  },
  {
    title: 'Custom Systems',
    text: 'Inventory, POS, booking, attendance, payroll and more, built around how you work.',
    category: 'system',
    target: '#systems',
    link: 'See systems',
  },
  {
    title: 'Updates & Add-ons',
    text: 'Extra pages, a simple logo, domain and hosting setup, and monthly website updates.',
    category: 'addon',
    target: '#addons',
    link: 'See add-ons',
  },
]

export default function Services() {
  const { data: packages } = usePackages()

  const from = (s) => {
    const list = (packages ?? []).filter((p) => (s.slugs ? s.slugs.includes(p.slug) : p.category === s.category))
    if (!list.length) return null
    return list.reduce((min, p) => (p.price < min.price ? p : min))
  }

  return (
    <section id="services" aria-labelledby="services-title" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="services-title"
            eyebrow="Services"
            title="What I can build for you"
            intro="From a simple one-page site to an online store or a system made just for your business."
          />
          <Reveal>
            <a href="#contact" className="btn-ghost">
              Not sure what you need? Ask me
            </a>
          </Reveal>
        </div>

        <ul className="mt-14 grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const cheapest = from(s)
            return (
              <Reveal as="li" key={s.title} delay={(i % 3) * 80} className="border-r border-b border-line">
                <a
                  href={s.target}
                  className="group flex h-full flex-col p-7 transition-colors duration-500 hover:bg-paper sm:p-9"
                >
                  <span className="num">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-8 text-[1.6rem]">{s.title}</h3>
                  <p className="mt-3 flex-1 text-[0.95rem] text-muted">{s.text}</p>
                  <span className="mt-8 flex items-end justify-between gap-4">
                    <span className="text-sm text-muted">
                      {cheapest ? (
                        <>
                          from{' '}
                          <Price amount={cheapest.price} suffix={cheapest.price_suffix} className="font-serif text-xl text-deep" />
                        </>
                      ) : (
                        <span className="skeleton inline-block h-5 w-20 align-middle" />
                      )}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm text-royal">
                      {s.link}
                      <Icon
                        name="arrowRight"
                        className="size-4 transition-transform duration-500 ease-out-soft group-hover:translate-x-1"
                      />
                    </span>
                  </span>
                </a>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
