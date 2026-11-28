import Reveal from './Reveal'

export default function SectionHeading({ id, eyebrow, title, intro, align = 'left', light = false, className = '' }) {
  const center = align === 'center'
  return (
    <Reveal className={`max-w-2xl ${center ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && <p className={`eyebrow ${light ? 'text-sun-soft' : ''}`}>{eyebrow}</p>}
      <h2 id={id} className={`mt-4 text-[2.1rem] sm:text-5xl ${light ? 'text-white' : ''}`}>
        {title}
      </h2>
      {intro && <p className={`mt-5 text-[1.05rem] ${light ? 'text-white/75' : 'text-muted'}`}>{intro}</p>}
    </Reveal>
  )
}
