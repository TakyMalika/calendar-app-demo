import EventChip from './EventChip.jsx'
import { MAX_VISIBLE_CHIPS } from '../constants.js'

// One day in the grid: the date number plus its event chips. Clicking empty
// space in the cell adds an event on that day; clicking a chip edits it.
export default function DayCell({ cell, events, onAddEvent, onEditEvent }) {
  const visible = events.slice(0, MAX_VISIBLE_CHIPS)
  const hiddenCount = events.length - visible.length

  // Right border on every cell except the last of each row (nth-child(7n)).
  const cellClass =
    'flex min-h-[84px] cursor-pointer flex-col gap-0.5 overflow-hidden border-b border-r border-gc-border px-1 pt-0.5 pb-1 hover:bg-[#f8faff] [&:nth-child(7n)]:border-r-0 max-md:min-h-[60px]'

  const numberClass = [
    'mt-0.5 inline-flex h-6 w-6 items-center justify-center self-center rounded-full text-[0.72rem] font-medium',
    cell.isToday
      ? 'bg-gc-blue text-white'
      : cell.inMonth
        ? 'text-gc-text'
        : 'text-gc-out',
  ].join(' ')

  return (
    <div className={cellClass} onClick={() => onAddEvent(cell.ymd)}>
      <div className={numberClass}>{cell.date.getDate()}</div>
      <div className="flex flex-col gap-0.5 overflow-hidden">
        {visible.map((event) => (
          <EventChip key={event.id} event={event} onClick={onEditEvent} />
        ))}
        {hiddenCount > 0 && (
          <div className="pl-1 text-[0.7rem] text-gc-muted">+{hiddenCount} more</div>
        )}
      </div>
    </div>
  )
}
