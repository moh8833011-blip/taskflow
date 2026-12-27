import { SearchIcon, CloseIcon, PlusIcon } from './Icons.jsx'
import { PRIORITY_LABELS, PRIORITIES, STATUS_LABELS, STATUSES } from '../utils/validateTask.js'
import { SORT_OPTIONS } from '../utils/taskFilters.js'

/**
 * Search box, three dropdowns and the "New task" button.
 * It is a controlled component: the page owns the filter state.
 */
export default function FilterBar({ filters, onChange, resultCount, onReset, onNewTask, isFiltering }) {
  function update(patch) {
    onChange({ ...filters, ...patch })
  }

  return (
    <section className="toolbar" aria-label="Search and filters">
      <div className="search-field">
        <SearchIcon className="search-icon" width={17} height={17} />
        <input
          type="search"
          className="input search-input"
          placeholder="Search tasks by title or notes"
          aria-label="Search tasks"
          value={filters.search}
          onChange={(event) => update({ search: event.target.value })}
        />
        {filters.search && (
          <button
            type="button"
            className="search-clear"
            onClick={() => update({ search: '' })}
            aria-label="Clear search"
          >
            <CloseIcon width={14} height={14} />
          </button>
        )}
      </div>

      <div className="toolbar-selects">
        <label className="sr-only" htmlFor="filter-status">
          Filter by status
        </label>
        <select
          id="filter-status"
          className="select"
          value={filters.status}
          onChange={(event) => update({ status: event.target.value })}
        >
          <option value="all">All statuses</option>
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {STATUS_LABELS[status]}
            </option>
          ))}
        </select>

        <label className="sr-only" htmlFor="filter-priority">
          Filter by priority
        </label>
        <select
          id="filter-priority"
          className="select"
          value={filters.priority}
          onChange={(event) => update({ priority: event.target.value })}
        >
          <option value="all">All priorities</option>
          {PRIORITIES.map((priority) => (
            <option key={priority} value={priority}>
              {PRIORITY_LABELS[priority]}
            </option>
          ))}
        </select>

        <label className="sr-only" htmlFor="filter-sort">
          Sort tasks
        </label>
        <select
          id="filter-sort"
          className="select"
          value={filters.sort}
          onChange={(event) => update({ sort: event.target.value })}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <button type="button" className="btn btn-primary" onClick={onNewTask}>
          <PlusIcon width={16} height={16} />
          New task
        </button>
      </div>

      <p className="toolbar-summary" aria-live="polite">
        Showing <strong>{resultCount}</strong> {resultCount === 1 ? 'task' : 'tasks'}
        {isFiltering && (
          <button type="button" className="link-button" onClick={onReset}>
            Clear filters
          </button>
        )}
      </p>
    </section>
  )
}
