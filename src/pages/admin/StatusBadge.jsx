const STYLES = {
  new: 'bg-sun-soft/70 text-ink',
  contacted: 'bg-mist text-royal',
  closed: 'bg-[#e8f3ec] text-[#1f6b3d]',
}

export const STATUSES = ['new', 'contacted', 'closed']

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${STYLES[status] ?? 'bg-mist text-muted'}`}>
      {status}
    </span>
  )
}

export function SourceBadge({ source }) {
  const chat = source === 'chat_widget'
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${chat ? 'bg-royal/10 text-royal' : 'bg-soft text-muted ring-1 ring-line'}`}>
      {chat ? 'Chat widget' : 'Contact form'}
    </span>
  )
}
