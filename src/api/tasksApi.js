import { createSeedTasks } from '../data/seed.js'
import { readStoredTasks, writeStoredTasks } from './storage.js'

/**
 * A tiny fake REST API in front of localStorage.
 *
 * Every function is async and waits a moment before answering, so the UI has
 * real loading and error states to deal with - exactly like it would with a
 * real server. Swapping this file for fetch() calls is the only change needed
 * to talk to a real back end.
 */
const LATENCY_MS = 320

export class ApiError extends Error {
  constructor(message) {
    super(message)
    this.name = 'ApiError'
  }
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function makeId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `task_${Date.now()}_${Math.random().toString(16).slice(2)}`
}

function normalise(input) {
  return {
    title: String(input.title || '').trim(),
    description: String(input.description || '').trim(),
    priority: input.priority,
    status: input.status,
    dueDate: input.dueDate,
  }
}

function loadAll() {
  try {
    const stored = readStoredTasks()
    if (stored !== null) return stored
    const seeded = createSeedTasks()
    writeStoredTasks(seeded)
    return seeded
  } catch {
    throw new ApiError(
      'Your saved tasks could not be read. The stored data looks corrupted.',
    )
  }
}

function persist(tasks) {
  try {
    writeStoredTasks(tasks)
  } catch {
    throw new ApiError('The task could not be saved in this browser.')
  }
}

export async function listTasks() {
  await wait(LATENCY_MS)
  return loadAll()
}

export async function createTask(input) {
  await wait(LATENCY_MS)
  const tasks = loadAll()
  const task = {
    id: makeId(),
    ...normalise(input),
    createdAt: new Date().toISOString(),
  }
  persist([task, ...tasks])
  return task
}

export async function updateTask(id, input) {
  await wait(LATENCY_MS)
  const tasks = loadAll()
  const index = tasks.findIndex((task) => task.id === id)
  if (index === -1) throw new ApiError('This task no longer exists.')

  const updated = { ...tasks[index], ...normalise(input), id }
  const next = [...tasks]
  next[index] = updated
  persist(next)
  return updated
}

export async function deleteTask(id) {
  await wait(LATENCY_MS)
  const tasks = loadAll()
  const next = tasks.filter((task) => task.id !== id)
  if (next.length === tasks.length) throw new ApiError('This task no longer exists.')
  persist(next)
  return { id }
}

/** Used by the "Reset demo data" button on the About page. */
export async function resetDemoData() {
  await wait(LATENCY_MS)
  const seeded = createSeedTasks()
  persist(seeded)
  return seeded
}
