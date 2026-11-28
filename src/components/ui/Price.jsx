import { formatNumber } from '../../lib/format'

/**
 * Renders "₱1,499" with the ₱ sign in a font that actually has the glyph.
 * Screen readers hear "1,499 pesos".
 */
export default function Price({ amount, prefix, suffix, className = '', pesoClassName = '' }) {
  const spoken = `${prefix ? `${prefix} ` : ''}${formatNumber(amount)} pesos${suffix ? ` per month` : ''}`
  return (
    <span className={className}>
      <span className="sr-only">{spoken}</span>
      <span aria-hidden="true">
        {prefix && <span className="mr-1.5 font-sans text-[0.45em] font-normal tracking-normal text-muted">{prefix}</span>}
        <span className={`peso mr-[0.04em] ${pesoClassName}`}>₱</span>
        {formatNumber(amount)}
        {suffix && <span className="ml-0.5 font-sans text-[0.45em] font-normal tracking-normal text-muted">{suffix}</span>}
      </span>
    </span>
  )
}
