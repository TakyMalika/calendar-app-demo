import { categoryColor } from '../constants.js'

// A single colored event pill inside a day cell. Clicking it edits the event;
// stopPropagation prevents the day-cell's add handler from also firing.
export default function EventChip({ event, onClick }) {
  return (
    <button
      type="button"
      className="w-full overflow-hidden text-ellipsis whitespace-nowrap rounded px-1.5 py-0.5 text-left text-[0.72rem] font-medium text-white cursor-pointer"
      style={{ backgroundColor: categoryColor(event.color) }}
      title={event.title}
      onClick={(e) => {
        e.stopPropagation()
        onClick(event)
      }}
    >
      {event.title}
    </button>
  )
}
