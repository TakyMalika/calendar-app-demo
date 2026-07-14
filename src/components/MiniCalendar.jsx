import { buildMonthGrid, monthLabel } from '../utils/date.js'

// Weekday initials, Sunday first (Google-style single letters).
const MINI_WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

const navBtn =
  'flex h-7 w-7 items-center justify-center rounded-full bg-transparent text-base leading-none text-gc-subtle cursor-pointer hover:bg-gc-hover'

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
    <div className="px-2 pb-2">
      <div className="mb-1 flex items-center justify-between p-1">
        <span className="text-[0.85rem] font-medium text-gc-strong">
          {monthLabel(year, month)}
        </span>
        <div className="flex gap-0.5">
          <button
            type="button"
            className={navBtn}
            onClick={onPrev}
            aria-label="Previous month"
          >
            ‹
          </button>
          <button
            type="button"
            className={navBtn}
            onClick={onNext}
            aria-label="Next month"
          >
            ›
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7">
        {MINI_WEEKDAYS.map((d, i) => (
          <span
            key={i}
            className="py-1 text-center text-[0.7rem] text-gc-muted"
          >
            {d}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7">
        {cells.map((cell) => {
          const isSelected = cell.ymd === selectedYmd && !cell.isToday
          const classNames = [
            'aspect-square rounded-full text-[0.72rem] cursor-pointer',
            cell.isToday
              ? 'bg-gc-blue font-semibold text-white'
              : isSelected
                ? 'bg-gc-today font-semibold text-gc-blue'
                : cell.inMonth
                  ? 'text-gc-text hover:bg-gc-hover'
                  : 'text-gc-out hover:bg-gc-hover',
          ].join(' ')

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
