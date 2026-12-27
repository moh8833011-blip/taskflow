/** Small date helpers. Dates are stored as plain "YYYY-MM-DD" strings. */

export function toDateInput(value) {
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value
  const date = value instanceof Date ? value : new Date(value)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function addDays(date, days) {
  const copy = new Date(date)
  copy.setDate(copy.getDate() + days)
  return copy
}

export function formatDate(value) {
  if (!value) return 'No date'
  const date = new Date(`${toDateInput(value)}T00:00:00`)
  if (Number.isNaN(date.getTime())) return 'No date'
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

/** True when the task is still open and its due date is before today. */
export function isOverdue(task, today = new Date()) {
  if (!task.dueDate || task.status === 'done') return false
  return toDateInput(task.dueDate) < toDateInput(today)
}

export function todayInput() {
  return toDateInput(new Date())
}
