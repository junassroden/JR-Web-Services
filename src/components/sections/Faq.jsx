import { useId, useState } from 'react'
import { useFaqs } from '../../hooks/useApi'
import Icon, { MessengerIcon } from '../ui/Icon'
import LoadError from '../ui/LoadError'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

function FaqItem({ faq, open, onToggle }) {
  const id = useId()
  return (
    <li className="border-b border-line">
      <h3 className="font-sans text-base">
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="group flex w-full items-center justify-between gap-6 py-6 text-left text-[1.05rem] font-medium text-deep"
        >
          <span className="transition-colors group-hover:text-royal">{faq.question}</span>
          <span
            className={`flex size-9 shrink-0 items-center justify-center rounded-full border transition duration-500 ease-out-soft ${
              open ? 'rotate-45 border-deep bg-deep text-white' : 'border-line text-deep group-hover:border-deep/40'
            }`}
          >
            <Icon name="plus" className="size-4" />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        className={`grid transition-[grid-template-rows] duration-500 ease-out-soft ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
        inert={!open}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl pr-12 pb-7 text-muted">{faq.answer}</p>
        </div>
      </div>
    </li>
  )
}

export default function Faq() {
  const { data: faqs, loading, error, retry } = useFaqs()
  const [openId, setOpenId] = useState(null)

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-white py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading id="faq-title" eyebrow="FAQ" title="Questions, answered" intro="Can't find what you're looking for? Just send me a message." />
          <Reveal className="mt-8">
            <a href="https://m.me/jfwebservice" target="_blank" rel="noreferrer" className="btn-ghost">
              <MessengerIcon className="size-4 text-royal" /> Ask on Messenger
            </a>
          </Reveal>
        </div>

        <Reveal>
          {error ? (
            <LoadError error={error} onRetry={retry} what="the FAQ" />
          ) : (
            <ul className="border-t border-line">
              {loading
                ? [1, 2, 3, 4, 5].map((i) => (
                    <li key={i} className="border-b border-line py-6">
                      <div className="skeleton h-5 w-3/4" />
                    </li>
                  ))
                : faqs.map((f) => (
                    <FaqItem key={f.id} faq={f} open={openId === f.id} onToggle={() => setOpenId(openId === f.id ? null : f.id)} />
                  ))}
            </ul>
          )}
        </Reveal>
      </div>
    </section>
  )
}
