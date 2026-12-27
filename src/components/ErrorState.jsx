import { AlertIcon, RefreshIcon } from './Icons.jsx'

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="error-state" role="alert">
      <span className="error-icon">
        <AlertIcon width={22} height={22} />
      </span>
      <div>
        <h3>We could not load your tasks</h3>
        <p>{message}</p>
      </div>
      <button type="button" className="btn btn-secondary" onClick={onRetry}>
        <RefreshIcon width={16} height={16} />
        Try again
      </button>
    </div>
  )
}
