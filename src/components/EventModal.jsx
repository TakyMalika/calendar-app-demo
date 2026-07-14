import { useEffect, useState } from 'react'
import { CATEGORIES, DEFAULT_CATEGORY } from '../constants.js'
import { validateEvent } from '../utils/validation.js'

// Shared styling for the form inputs and the action buttons.
const fieldInput =
  'w-full rounded-lg border border-gc-border bg-white px-2.5 py-2.5 text-[0.95rem] text-gc-text focus:outline-2 focus:outline-gc-blue focus:[outline-offset:-1px]'
const btn =
  'rounded-lg border border-gc-border bg-white px-[18px] py-2.5 text-[0.9rem] text-gc-text cursor-pointer hover:bg-gc-hover'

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
    <div
      className="fixed inset-0 z-20 flex items-center justify-center bg-[rgba(32,33,36,0.4)] p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[400px] rounded-xl bg-white p-5 shadow-[0_12px_40px_rgba(0,0,0,0.28)]"
        role="dialog"
        aria-modal="true"
        aria-label={mode === 'edit' ? 'Edit event' : 'Add event'}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="m-0 mb-4 text-xl font-normal text-gc-strong">
          {mode === 'edit' ? 'Edit event' : 'Add event'}
        </h2>
        <form onSubmit={handleSubmit} noValidate>
          <label className="mb-3.5 block">
            <span className="mb-1 block text-[0.8rem] font-medium text-gc-muted">
              Title
            </span>
            <input
              type="text"
              className={fieldInput}
              value={title}
              autoFocus
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Event title"
            />
            {errors.title && (
              <span className="mt-1 block text-[0.8rem] text-gc-danger">
                {errors.title}
              </span>
            )}
          </label>

          <label className="mb-3.5 block">
            <span className="mb-1 block text-[0.8rem] font-medium text-gc-muted">
              Date
            </span>
            <input
              type="date"
              className={fieldInput}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
            {errors.date && (
              <span className="mt-1 block text-[0.8rem] text-gc-danger">
                {errors.date}
              </span>
            )}
          </label>

          <label className="mb-3.5 block">
            <span className="mb-1 block text-[0.8rem] font-medium text-gc-muted">
              Category
            </span>
            <select
              className={fieldInput}
              value={color}
              onChange={(e) => setColor(e.target.value)}
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            {errors.color && (
              <span className="mt-1 block text-[0.8rem] text-gc-danger">
                {errors.color}
              </span>
            )}
          </label>

          <div className="mt-5 flex items-center justify-between gap-2">
            {mode === 'edit' && (
              <button
                type="button"
                className={`${btn} text-gc-danger hover:bg-[#fce8e6]`}
                onClick={() => onDelete(event.id)}
              >
                Delete
              </button>
            )}
            <div className="ml-auto flex gap-2">
              <button type="button" className={btn} onClick={onClose}>
                Cancel
              </button>
              <button
                type="submit"
                className={`${btn} border-gc-blue bg-gc-blue text-white hover:bg-gc-blue-dark`}
              >
                Save
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
