// Phosphor icons behind one small <Icon name="..."> API (one consistent weight everywhere).
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CaretDown,
  ClipboardText,
  Gauge,
  Tray,
  SquaresFour,
  SignOut,
  EnvelopeSimple,
  List,
  ChatCircle,
  ChatsCircle,
  Monitor,
  PenNib,
  Plus,
  Lightning,
  MagnifyingGlass,
  PaperPlaneTilt,
  Bag,
  DeviceMobile,
  Sparkle,
  Tag,
  Trash,
  Wallet,
  Wrench,
  X,
  Flag,
} from '@phosphor-icons/react'

const ICONS = {
  arrowLeft: ArrowLeft,
  arrowRight: ArrowRight,
  arrowUpRight: ArrowUpRight,
  check: Check,
  chevronDown: CaretDown,
  clipboard: ClipboardText,
  gauge: Gauge,
  inbox: Tray,
  grid: SquaresFour,
  logout: SignOut,
  mail: EnvelopeSimple,
  menu: List,
  chat: ChatCircle,
  chats: ChatsCircle,
  monitor: Monitor,
  pen: PenNib,
  plus: Plus,
  launch: Flag,
  search: MagnifyingGlass,
  send: PaperPlaneTilt,
  bag: Bag,
  phone: DeviceMobile,
  sparkle: Sparkle,
  tag: Tag,
  trash: Trash,
  wallet: Wallet,
  wrench: Wrench,
  close: X,
  zap: Lightning,
}

/** `strokeWidth` is kept for API compatibility: >= 2.2 uses the bold weight. */
export default function Icon({ name, className = 'size-5', label, strokeWidth }) {
  const Component = ICONS[name]
  if (!Component) return null
  return (
    <Component
      className={className}
      weight={strokeWidth >= 2.2 ? 'bold' : 'regular'}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
      focusable="false"
    />
  )
}

/** Brand icons (filled). */
export function FacebookIcon({ className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" />
    </svg>
  )
}

export function MessengerIcon({ className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 2.5C6.6 2.5 2.5 6.4 2.5 11.6c0 2.7 1.1 5.1 3 6.7v3.2l2.9-1.6c1.1.3 2.3.5 3.6.5 5.4 0 9.5-3.9 9.5-9.1S17.4 2.5 12 2.5Zm1 12.2-2.4-2.6-4.7 2.6 5.2-5.5 2.5 2.6 4.6-2.6-5.2 5.5Z" />
    </svg>
  )
}
