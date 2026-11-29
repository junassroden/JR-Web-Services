import { SITE } from '../../lib/site'
import Icon, { MessengerIcon } from '../ui/Icon'
import Reveal from '../ui/Reveal'

export default function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="border-y border-line bg-soft">
      <Reveal className="container-x flex flex-col gap-10 py-20 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 id="cta-title" className="max-w-2xl text-[2.3rem] sm:text-5xl lg:text-[3.6rem]">
            Ready to get your business <em className="accent text-royal">online</em>?
          </h2>
          <p className="mt-5 max-w-xl text-lg text-muted">Tell me what you need. I&rsquo;ll reply with a clear price and a simple plan.</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-4">
          <a href="#contact" className="btn-primary px-7">
            Get a free quote <Icon name="arrowRight" className="size-4" />
          </a>
          <a href={SITE.messenger} target="_blank" rel="noreferrer" className="link-arrow">
            <MessengerIcon className="size-4 text-royal" /> Message on Messenger
          </a>
        </div>
      </Reveal>
    </section>
  )
}
