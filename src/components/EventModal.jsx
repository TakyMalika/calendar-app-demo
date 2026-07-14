import { useEffect, useState } from 'react'
import { CATEGORIES, DEFAULT_CATEGORY } from '../constants.js'
import { validateEvent } from '../utils/validation.js'

// Add/edit event form shown in a modal overlay.
// - mode 'add':  `initialDate` prefills the date field.
// - mode 'edit': `event` prefills all fields and a Delete button appears.
// Closes on save, Cancel, backdrop click, or Escape.
export default function EventModal({
  mode,
  event,
  initialDate,
  onSave,
  onDelete,
  onClose,
}) {
  const [title, setTitle] = useState(event?.title ?? '')
  const [date, setDate] = useState(event?.date ?? initialDate ?? '')
  const [color, setColor] = useState(event?.color ?? DEFAULT_CATEGORY)
  const [errors, setErrors] = useState({})

  // Close on Escape.
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  function handleSubmit(e) {
    e.preventDefault()
    const draft = { title, date, color }
    const { valid, errors: found } = validateEvent(draft)
    if (!valid) {
      setErrors(found)
      return
    }
    onSave(draft)
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={mode === 'edit' ? 'Edit event' : 'Add event'}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="modal-title">{mode === 'edit' ? 'Edit event' : 'Add event'}</h2>
        <form onSubmit={handleSubmit} noValidate>
          <label className="field">
            <span className="field-label">Title</span>
            <input
              type="text"
              value={title}
              autoFocus
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Event title"
            />
            {errors.title && <span className="field-error">{errors.title}</span>}
          </label>

          <label className="field">
            <span className="field-label">Date</span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
            {errors.date && <span className="field-error">{errors.date}</span>}
          </label>

          <label className="field">
            <span className="field-label">Category</span>
            <select value={color} onChange={(e) => setColor(e.target.value)}>
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            {errors.color && <span className="field-error">{errors.color}</span>}
          </label>

          <div className="modal-actions">
            {mode === 'edit' && (
              <button
                type="button"
                className="btn btn--danger"
                onClick={() => onDelete(event.id)}
              >
                Delete
              </button>
            )}
            <div className="modal-actions-right">
              <button type="button" className="btn" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn--primary">
                Save
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
