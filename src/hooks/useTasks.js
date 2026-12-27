import { useCallback, useEffect, useState } from 'react'
import * as tasksApi from '../api/tasksApi.js'

/**
 * Owns the task list and every request to the API layer:
 * loading, errors, saving flags and the four CRUD operations.
 */
export function useTasks() {
  const [tasks, setTasks] = useState([])
  const [status, setStatus] = useState('loading') // loading | ready | error
  const [error, setError] = useState(null)
  const [isSaving, setIsSaving] = useState(false)
  const [busyId, setBusyId] = useState(null)

  const load = useCallback(async () => {
    setStatus('loading')
    setError(null)
    try {
      const data = await tasksApi.listTasks()
      setTasks(data)
      setStatus('ready')
    } catch (err) {
      setError(err.message || 'Something went wrong while loading your tasks.')
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const addTask = useCallback(async (input) => {
    setIsSaving(true)
    try {
      const created = await tasksApi.createTask(input)
      setTasks((current) => [created, ...current])
      return created
    } finally {
      setIsSaving(false)
    }
  }, [])

  const editTask = useCallback(async (id, input) => {
    setIsSaving(true)
    try {
      const updated = await tasksApi.updateTask(id, input)
      setTasks((current) =>
        current.map((task) => (task.id === id ? updated : task)),
      )
      return updated
    } finally {
      setIsSaving(false)
    }
  }, [])

  const removeTask = useCallback(async (id) => {
    setBusyId(id)
    try {
      await tasksApi.deleteTask(id)
      setTasks((current) => current.filter((task) => task.id !== id))
    } finally {
      setBusyId(null)
    }
  }, [])

  return {
    tasks,
    status,
    error,
    isSaving,
    busyId,
    reload: load,
    addTask,
    editTask,
    removeTask,
  }
}
