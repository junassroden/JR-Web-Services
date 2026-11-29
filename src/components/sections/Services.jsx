import { usePackages } from '../../hooks/useApi'
import Icon from '../ui/Icon'
import Price from '../ui/Price'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

// Each row shows the lowest live price (from the API) of the packages it covers.
const SERVICES = [
  {
    title: 'Websites',
    text: 'One to five pages with what customers look for: services, photos, a map and contact buttons. Hand-coded on request.',
    match: (p) => p.category === 'website' && p.slug !== 'wordpress-website',
    target: '#pricing',
  },
  {
    title: 'Online stores',
    text: 'Your own shop with a product catalog, cart, checkout and an admin panel for orders.',
    match: (p) => p.slug === 'custom-store',
    target: '#pricing',
  },
  {
    title: 'Custom systems',
    text: 'Inventory, POS, booking, attendance, payroll and more, shaped around how your business runs.',
    match: (p) => p.category === 'system',
    target: '#systems',
  },
  {
    title: 'WordPress',
    text: 'A WordPress site you can update yourself, with pages, a blog and easy editing.',
    match: (p) => p.slug === 'wordpress-website',
    target: '#pricing',
  },
  {
    title: 'Shopify / WooCommerce',
    text: 'A store on a trusted e-commerce platform, set up with your products and payments.',
    match: (p) => p.slug === 'shopify-woocommerce-store',
    target: '#pricing',
  },
  {
    title: 'Maintenance & add-ons',
    text: 'Monthly updates, extra pages, a simple logo, and domain and hosting setup.',
    match: (p) => p.category === 'addon',
    target: '#addons',
  },
]

export default function Services() {
  const { data: packages } = usePackages()

  const cheapest = (s) => {
    const list = (packages ?? []).filter(s.match)
    return list.length ? list.reduce((min, p) => (p.price < min.price ? p : min)) : null
  }

  return (
    <section id="services" aria-labelledby="services-title" className="section-y bg-paper">
      <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="services-title"
            index="01"
            eyebrow="Services"
            title={
              <>
                What I can <em className="accent text-royal">build</em> for you
              </>
            }
            intro="From a simple one-page site to an online store or a system made for your business."
          />
          <Reveal className="mt-8">
            <a href="#contact" className="link-arrow">
              Not sure what you need? Ask me <Icon name="arrowRight" className="size-4" />
            </a>
          </Reveal>
        </div>

        <ol className="border-t border-line">
          {SERVICES.map((s, i) => {
            const from = cheapest(s)
            return (
              <Reveal as="li" key={s.title} delay={i * 50} className="border-b border-line">
                <a href={s.target} className="group grid grid-cols-[2.5rem_1fr] gap-x-4 py-7 sm:grid-cols-[3rem_1fr_auto] sm:gap-x-6 sm:py-8">
                  <span className="num pt-1 text-sm text-royal">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-[1.45rem] transition-colors duration-200 group-hover:text-royal sm:text-[1.6rem]">{s.title}</h3>
                      <Icon
                        name="arrowUpRight"
                        className="size-5 -translate-x-1 text-royal opacity-0 transition duration-300 ease-out-soft group-hover:translate-x-0 group-hover:opacity-100"
                      />
                    </div>
                    <p className="mt-2 max-w-[34rem] text-[0.98rem] text-muted">{s.text}</p>
                  </div>
                  <span className="col-start-2 mt-4 text-sm text-muted sm:col-start-3 sm:mt-1.5 sm:text-right">
                    {from ? (
                      <>
                        <span className="block text-xs">from</span>
                        <Price amount={from.price} suffix={from.price_suffix} className="text-lg font-semibold text-ink" />
                      </>
                    ) : (
                      <span className="skeleton inline-block h-6 w-16 align-middle" />
                    )}
                  </span>
                </a>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
