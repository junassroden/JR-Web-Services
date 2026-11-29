import Reveal from '../ui/Reveal'

export default function Statement() {
  return (
    <section aria-labelledby="statement-title" className="section-y border-y border-line bg-soft">
      <div className="container-x grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-20">
        <Reveal>
          <h2 id="statement-title" className="text-[2.3rem] sm:text-5xl lg:text-[3.6rem]">
            More than a website. A clean online <em className="accent text-royal">home</em> for your business.
          </h2>
        </Reveal>
        <Reveal delay={120} className="max-w-[32rem] space-y-5 text-lg text-muted">
          <p>
            People look you up before they visit, call or buy. A clear, fast site tells them who you are, what you
            offer and how to reach you, on any phone.
          </p>
          <p>
            I keep things simple and well built underneath: tidy code, quick pages and a design that fits your brand,
            so the site keeps working long after launch.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
