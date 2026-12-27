import { Link } from 'react-router-dom'
import { useToast } from '../context/ToastContext.jsx'
import { resetDemoData } from '../api/tasksApi.js'
import { useState } from 'react'

const STACK = [
  ['React 19', 'Components, hooks and state. No class components except the error boundary.'],
  ['Vite', 'Development server and the production build.'],
  ['React Router', 'Two routes, a shared layout route and a 404 page.'],
  ['localStorage', 'A small API layer saves the tasks in the browser, so the app works offline.'],
]

const STRUCTURE = `src/
  api/          fake REST API + localStorage helpers
  components/   small reusable UI pieces
  context/      toast notifications provider
  data/         demo tasks for the first run
  hooks/        useTasks (data + requests), useDebounce
  pages/        Board, About, 404
  utils/        dates, validation, filtering
  styles/       one stylesheet with CSS variables`

export default function AboutPage() {
  const { notify } = useToast()
  const [resetting, setResetting] = useState(false)

  async function handleReset() {
    setResetting(true)
    try {
      await resetDemoData()
      notify('Demo tasks restored. Reload the board to see them.', 'info')
    } catch (error) {
      notify(error.message || 'The demo data could not be restored.', 'error')
    } finally {
      setResetting(false)
    }
  }

  return (
    <div className="about">
      <section className="page-head">
        <div>
          <h1>About this project</h1>
          <p className="page-sub">
            TaskFlow is a small task manager I built to practise React: routing, hooks,
            forms, validation and the loading and error states a real app needs.
          </p>
        </div>
      </section>

      <section className="panel">
        <h2>What it does</h2>
        <ul className="feature-list">
          <li>Create, edit and delete tasks with a validated form.</li>
          <li>Search by title or notes, filter by status and priority, and sort the list.</li>
          <li>Summary cards for open, completed and overdue tasks.</li>
          <li>Loading skeletons, empty states, error state with a retry button and toast messages.</li>
          <li>Everything is saved in the browser, so the list survives a page reload.</li>
        </ul>
      </section>

      <section className="panel">
        <h2>The stack</h2>
        <dl className="stack-list">
          {STACK.map(([name, description]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="panel">
        <h2>Folder structure</h2>
        <pre className="code-block">{STRUCTURE}</pre>
      </section>

      <section className="panel">
        <h2>Data</h2>
        <p className="panel-text">
          There is no back end yet. <code>src/api/tasksApi.js</code> behaves like a small
          REST API: every function is async, it waits a moment and it can fail. Replacing
          that one file with <code>fetch()</code> calls is all it takes to connect a real
          server later.
        </p>
        <div className="panel-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleReset}
            disabled={resetting}
          >
            {resetting ? 'Restoring...' : 'Restore demo tasks'}
          </button>
          <Link to="/" className="btn btn-ghost">
            Back to the board
          </Link>
        </div>
      </section>
    </div>
  )
}
