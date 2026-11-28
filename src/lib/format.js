const peso = new Intl.NumberFormat('en-PH', { maximumFractionDigits: 0 })

/** 1499 -> "1,499" (the ₱ sign is rendered separately so it can use a font that has it). */
export const formatNumber = (n) => peso.format(n ?? 0)

/** Plain-text price for dropdowns: "Basic · ₱499" / "from ₱1,499" */
export function priceText(pkg) {
  const parts = []
  if (pkg.price_prefix) parts.push(pkg.price_prefix)
  parts.push(`₱${formatNumber(pkg.price)}${pkg.price_suffix ?? ''}`)
  return parts.join(' ')
}

export const CATEGORY_LABELS = {
  website: 'Websites',
  store: 'Online Stores',
  system: 'Custom Systems',
  addon: 'Add-ons',
}

export function formatDate(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleString('en-PH', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}
