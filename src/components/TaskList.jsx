import EmptyState from './EmptyState.jsx'
import SkeletonCard from './SkeletonCard.jsx'
import TaskCard from './TaskCard.jsx'

/** Renders the four states of the list: loading, error-free empty, filtered empty, ready. */
export default function TaskList({
  tasks,
  loading,
  busyId,
  isFiltering,
  onEdit,
  onDelete,
  onNewTask,
  onResetFilters,
}) {
  if (loading) {
    return (
      <div className="task-grid">
        {[0, 1, 2, 3].map((key) => (
          <SkeletonCard key={key} />
        ))}
      </div>
    )
  }

  if (tasks.length === 0) {
    return isFiltering ? (
      <EmptyState
        title="No tasks match your filters"
        description="Try a different search word, or clear the filters to see every task."
        actionLabel="Clear filters"
        onAction={onResetFilters}
      />
    ) : (
      <EmptyState
        title="Your board is empty"
        description="Add your first task and it will show up here right away."
        actionLabel="New task"
        onAction={onNewTask}
      />
    )
  }

  return (
    <ul className="task-grid">
      {tasks.map((task) => (
        <li key={task.id}>
          <TaskCard
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            isDeleting={busyId === task.id}
          />
        </li>
      ))}
    </ul>
  )
}
