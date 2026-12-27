import { useMemo, useState } from 'react'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import ErrorState from '../components/ErrorState.jsx'
import FilterBar from '../components/FilterBar.jsx'
import StatsCards from '../components/StatsCards.jsx'
import TaskFormModal from '../components/TaskFormModal.jsx'
import TaskList from '../components/TaskList.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { useDebounce } from '../hooks/useDebounce.js'
import { useTasks } from '../hooks/useTasks.js'
import { DEFAULT_FILTERS, filterTasks, getStats } from '../utils/taskFilters.js'
import { emptyTask } from '../utils/validateTask.js'

/**
 * The main page. It owns the filter state, the open modal and the delete
 * confirmation, and everything else is passed down to small components.
 */
export default function DashboardPage() {
  const {
    tasks,
    status,
    error,
    isSaving,
    busyId,
    reload,
    addTask,
    editTask,
    removeTask,
  } = useTasks()
  const { notify } = useToast()

  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [editor, setEditor] = useState(null) // { mode, task }
  const [pendingDelete, setPendingDelete] = useState(null)

  const debouncedSearch = useDebounce(filters.search, 250)

  const visibleTasks = useMemo(
    () => filterTasks(tasks, { ...filters, search: debouncedSearch }),
    [tasks, filters, debouncedSearch],
  )
  const stats = useMemo(() => getStats(tasks), [tasks])
  const isFiltering =
    Boolean(filters.search) || filters.status !== 'all' || filters.priority !== 'all'

  function openCreate() {
    setEditor({ mode: 'create', task: emptyTask() })
  }

  function openEdit(task) {
    setEditor({
      mode: 'edit',
      task: {
        title: task.title,
        description: task.description || '',
        priority: task.priority,
        status: task.status,
        dueDate: task.dueDate,
      },
      id: task.id,
    })
  }

  async function handleSubmit(values) {
    if (editor.mode === 'edit') {
      await editTask(editor.id, values)
      notify('Task updated.')
    } else {
      await addTask(values)
      notify('Task created.')
    }
    setEditor(null)
  }

  async function handleDelete() {
    try {
      await removeTask(pendingDelete.id)
      notify('Task deleted.', 'info')
      setPendingDelete(null)
    } catch (err) {
      notify(err.message || 'The task could not be deleted.', 'error')
      setPendingDelete(null)
    }
  }

  return (
    <>
      <section className="page-head">
        <div>
          <h1>Your board</h1>
          <p className="page-sub">
            Plan the week, keep track of what is left, and close tasks when they are done.
          </p>
        </div>
        <button type="button" className="btn btn-primary page-cta" onClick={openCreate}>
          New task
        </button>
      </section>

      {status !== 'error' && <StatsCards stats={stats} loading={status === 'loading'} />}

      {status === 'error' ? (
        <ErrorState message={error} onRetry={reload} />
      ) : (
        <>
          <FilterBar
            filters={filters}
            onChange={setFilters}
            resultCount={visibleTasks.length}
            isFiltering={isFiltering}
            onReset={() => setFilters(DEFAULT_FILTERS)}
            onNewTask={openCreate}
          />

          <TaskList
            tasks={visibleTasks}
            loading={status === 'loading'}
            busyId={busyId}
            isFiltering={isFiltering}
            onEdit={openEdit}
            onDelete={setPendingDelete}
            onNewTask={openCreate}
            onResetFilters={() => setFilters(DEFAULT_FILTERS)}
          />
        </>
      )}

      {editor && (
        <TaskFormModal
          mode={editor.mode}
          initialValues={editor.task}
          onClose={() => setEditor(null)}
          onSubmit={handleSubmit}
          isSaving={isSaving}
        />
      )}

      {pendingDelete && (
        <ConfirmDialog
          title="Delete this task?"
          message={`"${pendingDelete.title}" will be removed from your board. This cannot be undone.`}
          confirmLabel="Delete task"
          busy={busyId === pendingDelete.id}
          onCancel={() => setPendingDelete(null)}
          onConfirm={handleDelete}
        />
      )}
    </>
  )
}
