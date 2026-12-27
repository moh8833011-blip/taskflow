import { CloseIcon } from './Icons.jsx'

/** Small messages that confirm what just happened (create, edit, delete, error). */
export default function Toasts({ toasts, onDismiss }) {
  if (toasts.length === 0) return null

  return (
    <div className="toast-stack" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.tone}`}>
          <span>{toast.message}</span>
          <button
            type="button"
            className="toast-close"
            onClick={() => onDismiss(toast.id)}
            aria-label="Dismiss message"
          >
            <CloseIcon width={14} height={14} />
          </button>
        </div>
      ))}
    </div>
  )
}
