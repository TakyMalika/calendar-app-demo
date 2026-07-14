import { categoryColor } from '../constants.js'

// A single colored event pill inside a day cell. Clicking it edits the event;
// stopPropagation prevents the day-cell's add handler from also firing.
export default function EventChip({ event, onClick }) {
  return (
    <button
      type="button"
      className="event-chip"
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
