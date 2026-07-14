import { monthLabel } from '../utils/date.js'

// Top bar: previous/next month arrows, the current month label, and a Today
// button that jumps back to the current month.
export default function CalendarHeader({ year, month, onPrev, onNext, onToday }) {
  return (
    <header className="calendar-header">
      <div className="calendar-nav">
        <button
          type="button"
          className="nav-btn"
          onClick={onPrev}
          aria-label="Previous month"
        >
          ‹
        </button>
        <h1 className="month-label">{monthLabel(year, month)}</h1>
        <button
          type="button"
          className="nav-btn"
          onClick={onNext}
          aria-label="Next month"
        >
          ›
        </button>
      </div>
      <button type="button" className="today-btn" onClick={onToday}>
        Today
      </button>
    </header>
  )
}
