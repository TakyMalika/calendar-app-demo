import DayCell from './DayCell.jsx'
import { WEEKDAYS } from '../constants.js'

// The weekday header row plus the 42-cell month grid.
export default function MonthGrid({ cells, eventsByDate, onAddEvent, onEditEvent }) {
  return (
    <div className="flex h-full min-h-[520px] flex-col">
      <div className="grid grid-cols-7 border-b border-gc-border">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="px-1 py-2 text-center text-[0.7rem] font-medium uppercase tracking-[0.5px] text-gc-muted"
          >
            {day}
          </div>
        ))}
      </div>
      <div className="grid flex-1 grid-cols-7 grid-rows-6">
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
