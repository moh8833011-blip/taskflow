import { useEffect, useRef, useState } from 'react'
import { todayInput } from '../utils/dates.js'
import {
  PRIORITIES,
  PRIORITY_LABELS,
  STATUSES,
  STATUS_LABELS,
  validateTask,
} from '../utils/validateTask.js'
import { CloseIcon } from './Icons.jsx'

const MAX_NOTES = 300

/**
 * One modal for both creating and editing.
 * Validation runs on submit and on blur, errors stay next to their field.
 */
export default function TaskFormModal({ mode, initialValues, onClose, onSubmit }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const titleRef = useRef(null)
  const isEdit = mode === 'edit'

  useEffect(() => {
    titleRef.current?.focus()
  }, [])

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  function update(name, value) {
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
  }

  function handleBlur(name) {
    const nextErrors = validateTask(values)
    setErrors((current) => ({ ...current, [name]: nextErrors[name] }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateTask(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    setFormError('')
    try {
      await onSubmit(values)
    } catch (error) {
      setFormError(error.message || 'The task could not be saved.')
      setSubmitting(false)
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-form-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="modal-head">
          <h2 id="task-form-title">{isEdit ? 'Edit task' : 'New task'}</h2>
          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label="Close"
          >
            <CloseIcon width={18} height={18} />
          </button>
        </header>

        <form className="task-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              name="title"
              ref={titleRef}
              className={`input${errors.title ? ' has-error' : ''}`}
              value={values.title}
              maxLength={120}
              placeholder="What needs to be done?"
              onChange={(event) => update('title', event.target.value)}
              onBlur={() => handleBlur('title')}
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? 'title-error' : undefined}
            />
            {errors.title && (
              <p className="field-error" id="title-error">
                {errors.title}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="description">
              Notes <span className="field-hint">optional</span>
            </label>
            <textarea
              id="description"
              name="description"
              className={`input textarea${errors.description ? ' has-error' : ''}`}
              rows={3}
              value={values.description}
              placeholder="Add a little detail, a link, or the next step"
              onChange={(event) => update('description', event.target.value)}
              onBlur={() => handleBlur('description')}
              aria-invalid={Boolean(errors.description)}
            />
            <div className="field-foot">
              {errors.description ? (
                <p className="field-error">{errors.description}</p>
              ) : (
                <span />
              )}
              <span className="counter">
                {values.description.length}/{MAX_NOTES}
              </span>
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="priority">Priority</label>
              <select
                id="priority"
                name="priority"
                className="select"
                value={values.priority}
                onChange={(event) => update('priority', event.target.value)}
              >
                {PRIORITIES.map((priority) => (
                  <option key={priority} value={priority}>
                    {PRIORITY_LABELS[priority]}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                name="status"
                className="select"
                value={values.status}
                onChange={(event) => update('status', event.target.value)}
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {STATUS_LABELS[status]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="dueDate">Due date</label>
            <input
              id="dueDate"
              name="dueDate"
              type="date"
              className={`input${errors.dueDate ? ' has-error' : ''}`}
              value={values.dueDate}
              min={todayInput()}
              onChange={(event) => update('dueDate', event.target.value)}
              onBlur={() => handleBlur('dueDate')}
              aria-invalid={Boolean(errors.dueDate)}
            />
            {errors.dueDate && <p className="field-error">{errors.dueDate}</p>}
          </div>

          {formError && (
            <p className="form-error" role="alert">
              {formError}
            </p>
          )}

          <footer className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting
                ? 'Saving...'
                : isEdit
                  ? 'Save changes'
                  : 'Create task'}
            </button>
          </footer>
        </form>
      </div>
    </div>
  )
}
