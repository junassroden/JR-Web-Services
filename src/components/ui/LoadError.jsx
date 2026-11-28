import { errorMessage } from '../../lib/api'

export default function LoadError({ error, onRetry, what = 'this section', light = false }) {
  return (
    <div
      role="alert"
      className={`rounded-2xl border border-dashed px-6 py-8 text-center ${light ? 'border-white/25 text-white/80' : 'border-line text-muted'}`}
    >
      <p>
        Sorry, {what} could not be loaded. <span className="block text-sm opacity-80">{errorMessage(error)}</span>
      </p>
      {onRetry && (
        <button type="button" onClick={onRetry} className={`mt-4 ${light ? 'btn-accent' : 'btn-ghost'}`}>
          Try again
        </button>
      )}
    </div>
  )
}
