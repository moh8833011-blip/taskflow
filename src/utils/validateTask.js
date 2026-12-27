import { toDateInput } from './dates.js'

export const PRIORITIES = ['low', 'medium', 'high']
export const STATUSES = ['todo', 'in_progress', 'done']

export const PRIORITY_LABELS = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
}

export const STATUS_LABELS = {
  todo: 'To do',
  in_progress: 'In progress',
  done: 'Done',
}

export function emptyTask() {
  return {
    title: '',
    description: '',
    priority: 'medium',
    status: 'todo',
    dueDate: '',
  }
}

/**
 * Pure validation: takes the form values and returns a map of field -> message.
 * An empty object means the values are valid.
 */
export function validateTask(values, today = new Date()) {
  const errors = {}
  const title = (values.title || '').trim()

  if (!title) {
    errors.title = 'Title is required.'
  } else if (title.length < 3) {
    errors.title = 'Use at least 3 characters.'
  } else if (title.length > 80) {
    errors.title = 'Keep the title under 80 characters.'
  }

  if ((values.description || '').length > 300) {
    errors.description = 'Keep the notes under 300 characters.'
  }

  if (!PRIORITIES.includes(values.priority)) {
    errors.priority = 'Choose a priority.'
  }

  if (!STATUSES.includes(values.status)) {
    errors.status = 'Choose a status.'
  }

  if (!values.dueDate) {
    errors.dueDate = 'Pick a due date.'
  } else if (Number.isNaN(Date.parse(values.dueDate))) {
    errors.dueDate = 'That date is not valid.'
  } else if (toDateInput(values.dueDate) < toDateInput(today)) {
    errors.dueDate = 'The due date cannot be in the past.'
  }

  return errors
}
