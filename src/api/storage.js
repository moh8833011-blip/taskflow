/**
 * The only place that talks to localStorage.
 * Everything above this file works with plain JavaScript objects.
 */
export const STORAGE_KEY = 'taskflow.tasks.v1'

export function readStoredTasks() {
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (raw === null) return null
  // JSON.parse throws when the stored text is not valid JSON. That is on
  // purpose: the API layer turns it into a readable error for the UI.
  const parsed = JSON.parse(raw)
  if (!Array.isArray(parsed)) {
    throw new Error('Stored tasks are not a list.')
  }
  return parsed
}

export function writeStoredTasks(tasks) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

export function clearStoredTasks() {
  window.localStorage.removeItem(STORAGE_KEY)
}
