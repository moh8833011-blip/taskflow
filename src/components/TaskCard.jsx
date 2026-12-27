import { isOverdue, formatDate } from '../utils/dates.js'
import { PRIORITY_LABELS, STATUS_LABELS } from '../utils/validateTask.js'
import { EditIcon, TrashIcon } from './Icons.jsx'

export default function TaskCard({ task, onEdit, onDelete, isDeleting }) {
  const overdue = isOverdue(task)
  const done = task.status === 'done'

  return (
    <article className={`task-card${done ? ' is-done' : ''}`}>
      <header className="task-card-head">
        <h3 className="task-title">{task.title}</h3>
        <span className={`badge badge-${task.priority}`}>
          {PRIORITY_LABELS[task.priority]}
        </span>
      </header>

      {task.description ? (
        <p className="task-notes">{task.description}</p>
      ) : (
        <p className="task-notes task-notes-empty">No notes for this task.</p>
      )}

      <dl className="task-meta">
        <div>
          <dt>Status</dt>
          <dd>
            <span className={`status-dot status-${task.status}`} aria-hidden="true" />
            {STATUS_LABELS[task.status]}
          </dd>
        </div>
        <div>
          <dt>Due</dt>
          <dd className={overdue ? 'is-overdue' : undefined}>
            {formatDate(task.dueDate)}
            {overdue && <span className="overdue-tag">overdue</span>}
          </dd>
        </div>
      </dl>

      <footer className="task-actions">
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => onEdit(task)}
        >
          <EditIcon width={15} height={15} />
          Edit
        </button>
        <button
          type="button"
          className="btn btn-danger-ghost btn-sm"
          onClick={() => onDelete(task)}
          disabled={isDeleting}
        >
          <TrashIcon width={15} height={15} />
          {isDeleting ? 'Deleting...' : 'Delete'}
        </button>
      </footer>
    </article>
  )
}
