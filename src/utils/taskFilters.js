import { isOverdue } from './dates.js'

const PRIORITY_RANK = { high: 0, medium: 1, low: 2 }

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'due', label: 'Due date' },
  { value: 'priority', label: 'Priority' },
  { value: 'title', label: 'Title A-Z' },
]

export const DEFAULT_FILTERS = {
  search: '',
  status: 'all',
  priority: 'all',
  sort: 'newest',
}

function sortTasks(tasks, sort) {
  const copy = [...tasks]
  switch (sort) {
    case 'due':
      return copy.sort((a, b) => (a.dueDate || '').localeCompare(b.dueDate || ''))
    case 'priority':
      return copy.sort(
        (a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority],
      )
    case 'title':
      return copy.sort((a, b) => a.title.localeCompare(b.title))
    case 'newest':
    default:
      return copy.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
  }
}

/** Search + filter + sort in one place so the page stays readable. */
export function filterTasks(tasks, filters = DEFAULT_FILTERS) {
  const term = (filters.search || '').trim().toLowerCase()

  const filtered = tasks.filter((task) => {
    if (filters.status !== 'all' && task.status !== filters.status) return false
    if (filters.priority !== 'all' && task.priority !== filters.priority) return false
    if (!term) return true
    return `${task.title} ${task.description || ''}`.toLowerCase().includes(term)
  })

  return sortTasks(filtered, filters.sort)
}

export function getStats(tasks, today = new Date()) {
  return {
    total: tasks.length,
    open: tasks.filter((task) => task.status !== 'done').length,
    done: tasks.filter((task) => task.status === 'done').length,
    overdue: tasks.filter((task) => isOverdue(task, today)).length,
  }
}
