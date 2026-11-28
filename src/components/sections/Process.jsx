import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const STEPS = [
  { label: 'Message', title: 'Tell me what you need', text: 'Send a message on Messenger, by email or with the form below.' },
  { label: 'Plan', title: 'Free quote & plan', text: 'I suggest the right plan and give you a clear price, pages and features.' },
  { label: 'Build', title: 'Design & build', text: 'I design and build your site, then share it with you for feedback and revisions.' },
  { label: 'Launch', title: 'Go live', text: 'Your website goes live, and I am here if you need changes later.' },
]

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="process-title"
          eyebrow="Process"
          title="From first message to launch"
          intro="A simple process, with you involved at every step."
        />

        <ol className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.label} delay={i * 100} className="group border-t border-deep/15 pt-6">
              <p className="num">
                {String(i + 1).padStart(2, '0')} <span className="mx-1 text-line">/</span>
                <span className="text-royal">{s.label.toUpperCase()}</span>
              </p>
              <h3 className="mt-6 text-2xl">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-3 text-[0.95rem] text-muted">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
