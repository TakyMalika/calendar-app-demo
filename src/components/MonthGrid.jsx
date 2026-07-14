import DayCell from './DayCell.jsx'
import { WEEKDAYS } from '../constants.js'

// The weekday header row plus the 42-cell month grid.
export default function MonthGrid({ cells, eventsByDate, onAddEvent, onEditEvent }) {
  return (
    <div className="month">
      <div className="weekday-row">
        {WEEKDAYS.map((day) => (
          <div key={day} className="weekday">
            {day}
          </div>
        ))}
      </div>
      <div className="month-grid">
        {cells.map((cell) => (
          <DayCell
            key={cell.ymd}
            cell={cell}
            events={eventsByDate[cell.ymd] || []}
            onAddEvent={onAddEvent}
            onEditEvent={onEditEvent}
          />
        ))}
      </div>
    </div>
  )
}
