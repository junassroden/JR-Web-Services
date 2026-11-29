import Reveal from './Reveal'

/**
 * Section label ("01 — Services") + headline + intro.
 * `title` may contain <span className="highlight"> or <em className="accent">.
 */
export default function SectionHeading({ id, index, eyebrow, title, intro, align = 'left', light = false, className = '' }) {
  const center = align === 'center'
  return (
    <Reveal className={`max-w-3xl ${center ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && (
        <p className={`index-label ${light ? 'text-white/60' : ''}`}>
          {index && <span className={`num ${light ? 'text-sun' : 'text-royal'}`}>{index}</span>}
          {index && <span aria-hidden="true" className={`h-px w-6 ${light ? 'bg-white/30' : 'bg-line'}`} />}
          {eyebrow}
        </p>
      )}
      <h2 id={id} className={`mt-5 text-[2.3rem] sm:text-5xl lg:text-[3.6rem] ${light ? 'text-white' : ''}`}>
        {title}
      </h2>
      {intro && (
        <p className={`mt-6 max-w-[38rem] text-lg ${center ? 'mx-auto' : ''} ${light ? 'text-white/70' : 'text-muted'}`}>{intro}</p>
      )}
    </Reveal>
  )
}
