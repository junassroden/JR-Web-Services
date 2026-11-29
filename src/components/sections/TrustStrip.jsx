// Honest points only: no client logos, no years or client counts.
const POINTS = ['Student-friendly prices', 'Mobile-first design', 'Fast-loading pages', 'You talk to the developer']

export default function TrustStrip() {
  return (
    <section aria-label="Why work with JR Web Services" className="border-b border-line bg-soft">
      <ul className="container-x flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6 text-[0.95rem] text-muted">
        {POINTS.map((p, i) => (
          <li key={p} className="flex items-center gap-3">
            <span className="num text-xs text-royal">{String(i + 1).padStart(2, '0')}</span>
            <span className="text-ink">{p}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
