import EventChip from './EventChip.jsx'
import { MAX_VISIBLE_CHIPS } from '../constants.js'

// One day in the grid: the date number plus its event chips. Clicking empty
// space in the cell adds an event on that day; clicking a chip edits it.
export default function DayCell({ cell, events, onAddEvent, onEditEvent }) {
  const visible = events.slice(0, MAX_VISIBLE_CHIPS)
  const hiddenCount = events.length - visible.length

  const classNames = [
    'day-cell',
    cell.inMonth ? '' : 'day-cell--outside',
    cell.isToday ? 'day-cell--today' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classNames} onClick={() => onAddEvent(cell.ymd)}>
      <div className="day-number">{cell.date.getDate()}</div>
      <div className="day-events">
        {visible.map((event) => (
          <EventChip key={event.id} event={event} onClick={onEditEvent} />
        ))}
        {hiddenCount > 0 && <div className="more-events">+{hiddenCount} more</div>}
      </div>
    </div>
  )
}
