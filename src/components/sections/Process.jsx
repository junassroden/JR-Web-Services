import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const STEPS = [
  { title: 'Message me', text: 'Tell me about your business and what you need, on Messenger, by email or with the form below.' },
  { title: 'Free quote & plan', text: 'I suggest the right plan and send a clear price, with the pages and features we agreed on.' },
  { title: 'Design & build', text: 'I design and build your site, then share it with you for feedback and revisions.' },
  { title: 'Launch', text: 'Your website goes live. If you need changes later, you message the same person.' },
]

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="section-y border-y border-line bg-soft">
      <div className="container-x">
        <SectionHeading
          id="process-title"
          index="04"
          eyebrow="Process"
          title={
            <>
              From first message to <em className="accent text-royal">launch</em>
            </>
          }
        />

        <ol className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 90} className="border-t border-ink/20 pt-6">
              <span className="num text-[2.6rem] leading-none font-light tracking-tight text-royal" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-6 text-xl">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-2.5 text-[0.95rem] text-muted">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
