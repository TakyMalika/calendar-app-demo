import { monthLabel } from '../utils/date.js'

// Google-Calendar-style top app bar: brand on the left; Today + month nav in
// the middle; a static "Month" view chip on the right.
export default function TopBar({
  year,
  month,
  onPrev,
  onNext,
  onToday,
  onToggleSidebar,
}) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="icon-btn"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          ☰
        </button>
        <span className="brand-logo" aria-hidden="true">
          {new Date().getDate()}
        </span>
        <span className="brand-title">Calendar</span>
      </div>

      <div className="topbar-center">
        <button type="button" className="today-btn" onClick={onToday}>
          Today
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={onPrev}
          aria-label="Previous month"
        >
          ‹
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={onNext}
          aria-label="Next month"
        >
          ›
        </button>
        <h1 className="topbar-month">{monthLabel(year, month)}</h1>
      </div>

      <div className="topbar-right">
        <span className="view-chip">Month</span>
      </div>
    </header>
  )
}
