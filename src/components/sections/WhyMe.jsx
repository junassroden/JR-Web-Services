import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const REASONS = [
  {
    icon: 'wallet',
    title: 'Student-friendly prices',
    text: 'I am a student just starting out, so my prices are made for small businesses on a tight budget.',
  },
  {
    icon: 'phone',
    title: 'Mobile friendly',
    text: 'Most of your customers are on their phones. Every site is designed to look great on any screen.',
  },
  {
    icon: 'zap',
    title: 'Fast and lightweight',
    text: 'Clean code and optimized images, so your pages load quickly, even on mobile data.',
  },
  {
    icon: 'chat',
    title: 'Personal support',
    text: 'You talk directly to the person building your website. No middlemen, just quick, friendly replies.',
  },
]

const PHOTO = 'https://images.unsplash.com/photo-1498050108023-c5249f4df085'

export default function WhyMe() {
  return (
    <section id="why" aria-labelledby="why-title" className="border-t border-line py-24 sm:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-last lg:order-first">
          <div className="overflow-hidden rounded-[2rem] bg-mist">
            <img
              src={`${PHOTO}?auto=format&fit=crop&w=900&h=1000&q=70`}
              srcSet={`${PHOTO}?auto=format&fit=crop&w=600&h=667&q=70 600w, ${PHOTO}?auto=format&fit=crop&w=900&h=1000&q=70 900w, ${PHOTO}?auto=format&fit=crop&w=1200&h=1333&q=70 1200w`}
              sizes="(min-width: 1024px) 34rem, 100vw"
              alt="A laptop showing code on a bright, tidy desk"
              loading="lazy"
              decoding="async"
              width="900"
              height="1000"
              className="aspect-[4/3] w-full object-cover sm:aspect-[9/10]"
            />
          </div>
          <div className="absolute -right-3 -bottom-6 max-w-[15rem] rounded-2xl bg-deep p-5 text-white shadow-lift sm:-right-6">
            <p className="text-xs tracking-wide text-sun-soft uppercase">Free quote</p>
            <p className="mt-1.5 font-serif text-lg leading-snug">Tell me what you need and I'll suggest the right plan.</p>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            id="why-title"
            eyebrow="Why choose me"
            title="Small studio, careful work"
            intro="I am just getting started, which means every project gets my full attention and my best work."
          />
          <ul className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2">
            {REASONS.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 80}>
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-cream text-deep">
                  <Icon name={r.icon} className="size-5" />
                </span>
                <h3 className="mt-4 text-xl">{r.title}</h3>
                <p className="mt-2 text-[0.95rem] text-muted">{r.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
