import { Link } from 'react-router-dom'

/** Text version of the </JR> logo + "JR WEB / SERVICES" wordmark. */
export default function Logo({ light = false, onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="group inline-flex items-center gap-2.5 rounded-lg"
      aria-label="JR Web Services, home"
    >
      <span
        className={`font-sans text-[1.35rem] leading-none font-semibold tracking-tight transition-transform duration-500 ease-out-soft group-hover:-translate-y-px ${light ? 'text-[#9AA8FF]' : 'text-royal'}`}
        aria-hidden="true"
      >
        &lt;/<span className="text-sun">JR&gt;</span>
      </span>
      <span
        className={`flex flex-col font-sans text-[0.62rem] leading-[1.15] font-semibold tracking-[0.2em] ${light ? 'text-white' : 'text-deep'}`}
        aria-hidden="true"
      >
        <span>JR WEB</span>
        <span className={light ? 'text-white/70' : 'text-muted'}>SERVICES</span>
      </span>
    </Link>
  )
}
