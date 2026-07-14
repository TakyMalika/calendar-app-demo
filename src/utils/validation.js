import { CATEGORY_VALUES } from '../constants.js'

const MAX_TITLE_LENGTH = 80
const YMD_RE = /^\d{4}-\d{2}-\d{2}$/

// Returns true only for a well-formed 'YYYY-MM-DD' that names a real calendar
// day (e.g. rejects 2026-02-30).
function isValidYMD(value) {
  if (!YMD_RE.test(value)) return false
  const [y, m, d] = value.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return (
    date.getFullYear() === y &&
    date.getMonth() === m - 1 &&
    date.getDate() === d
  )
}

// Validate an event draft. Returns { valid, errors } where errors maps a field
// name ('title' | 'date' | 'color') to a message string.
export function validateEvent({ title, date, color }) {
  const errors = {}

  const trimmedTitle = (title ?? '').trim()
  if (!trimmedTitle) {
    errors.title = 'Title is required.'
  } else if (trimmedTitle.length > MAX_TITLE_LENGTH) {
    errors.title = `Title must be ${MAX_TITLE_LENGTH} characters or fewer.`
  }

  if (!date) {
    errors.date = 'Date is required.'
  } else if (!isValidYMD(date)) {
    errors.date = 'Enter a valid date.'
  }

  if (!CATEGORY_VALUES.includes(color)) {
    errors.color = 'Choose a category.'
  }

  return { valid: Object.keys(errors).length === 0, errors }
}
