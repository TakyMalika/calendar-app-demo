import { buildMonthGrid, monthLabel } from '../utils/date.js'

// Weekday initials, Sunday first (Google-style single letters).
const MINI_WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

// Compact month calendar shown in the sidebar. Stays in sync with the main
// view's month; clicking a day navigates the main grid to that day's month.
export default function MiniCalendar({
  year,
  month,
  selectedYmd,
  onSelectDate,
  onPrev,
  onNext,
}) {
  const cells = buildMonthGrid(year, month)

  return (
    <div className="mini-cal">
      <div className="mini-header">
        <span className="mini-label">{monthLabel(year, month)}</span>
        <div className="mini-nav">
          <button
            type="button"
            className="mini-nav-btn"
            onClick={onPrev}
            aria-label="Previous month"
          >
            ‹
          </button>
          <button
            type="button"
            className="mini-nav-btn"
            onClick={onNext}
            aria-label="Next month"
          >
            ›
          </button>
        </div>
      </div>

      <div className="mini-grid">
        {MINI_WEEKDAYS.map((d, i) => (
          <span key={i} className="mini-weekday">
            {d}
          </span>
        ))}
      </div>

      <div className="mini-grid">
        {cells.map((cell) => {
          const classNames = [
            'mini-day',
            cell.inMonth ? '' : 'mini-day--out',
            cell.isToday ? 'mini-day--today' : '',
            cell.ymd === selectedYmd && !cell.isToday ? 'mini-day--selected' : '',
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <button
              key={cell.ymd}
              type="button"
              className={classNames}
              onClick={() => onSelectDate(cell)}
            >
              {cell.date.getDate()}
            </button>
          )
        })}
      </div>
    </div>
  )
}
