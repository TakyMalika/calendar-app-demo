// Date helpers. Everything works in LOCAL time and formats dates as
// 'YYYY-MM-DD' from local year/month/day (never UTC ISO) so a day cell always
// matches the date the user actually sees.

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

// Format a Date (or a local y/m/d) as 'YYYY-MM-DD'.
export function formatYMD(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

// Human label for the header, e.g. "July 2026".
export function monthLabel(year, month) {
  return `${MONTH_NAMES[month]} ${year}`
}

function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

// Build a fixed 6x7 = 42 cell grid for the given month, aligned to a Sunday
// start. Leading cells come from the previous month, trailing from the next,
// so the grid is always full. Returns an array of:
//   { date: Date, ymd: string, inMonth: boolean, isToday: boolean }
export function buildMonthGrid(year, month) {
  const firstOfMonth = new Date(year, month, 1)
  // getDay(): 0 = Sunday. Step back to the Sunday on/before the 1st.
  const start = new Date(year, month, 1 - firstOfMonth.getDay())
  const today = new Date()

  const cells = []
  for (let i = 0; i < 42; i++) {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i)
    cells.push({
      date,
      ymd: formatYMD(date),
      inMonth: date.getMonth() === month,
      isToday: isSameDay(date, today),
    })
  }
  return cells
}
