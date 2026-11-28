import Reveal from '../ui/Reveal'

const INDUSTRIES = [
  'Cafés & Restaurants',
  'Beauty & Wellness',
  'Clinics & Healthcare',
  'Construction & Home Services',
  'Retail & Online Shops',
  'Travel & Tourism',
  'Schools & Tutorials',
  'Professional Services',
  'Small Offices & Startups',
]

export default function Industries() {
  return (
    <section aria-labelledby="industries-title" className="py-20 sm:py-24">
      <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.6fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow">Who it's for</p>
          <h2 id="industries-title" className="mt-4 text-3xl sm:text-[2.6rem]">
            Made for local businesses
          </h2>
          <p className="mt-4 max-w-sm text-muted">
            Whatever you do, your website should make it easy for customers to trust you and get in touch.
          </p>
        </Reveal>
        <Reveal as="ul" delay={100} className="flex flex-wrap content-center gap-2.5">
          {INDUSTRIES.map((name) => (
            <li
              key={name}
              className="rounded-full border border-line bg-white px-4 py-2.5 text-sm text-deep transition-colors duration-300 hover:border-royal/30"
            >
              {name}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
