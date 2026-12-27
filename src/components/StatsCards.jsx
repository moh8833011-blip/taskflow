import { AlertIcon, CalendarIcon, CheckIcon, ListIcon } from './Icons.jsx'

const CARDS = [
  { key: 'total', label: 'All tasks', tone: 'neutral', Icon: ListIcon },
  { key: 'open', label: 'Open', tone: 'brand', Icon: CalendarIcon },
  { key: 'done', label: 'Completed', tone: 'ok', Icon: CheckIcon },
  { key: 'overdue', label: 'Overdue', tone: 'danger', Icon: AlertIcon },
]

export default function StatsCards({ stats, loading }) {
  return (
    <section className="stats" aria-label="Task summary">
      {CARDS.map(({ key, label, tone, Icon }) => (
        <article key={key} className={`stat-card stat-${tone}`}>
          <span className="stat-icon">
            <Icon width={18} height={18} />
          </span>
          <div>
            <p className="stat-label">{label}</p>
            {loading ? (
              <span className="skeleton skeleton-number" aria-hidden="true" />
            ) : (
              <p className="stat-value">{stats[key]}</p>
            )}
          </div>
        </article>
      ))}
    </section>
  )
}
