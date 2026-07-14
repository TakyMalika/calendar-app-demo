import MiniCalendar from './MiniCalendar.jsx'
import { CATEGORIES } from '../constants.js'

// Left sidebar: Create button, the mini month calendar, and the calendars list.
export default function Sidebar({
  year,
  month,
  selectedYmd,
  onSelectDate,
  onPrev,
  onNext,
  onCreate,
}) {
  return (
    <aside className="sidebar">
      <button type="button" className="create-btn" onClick={onCreate}>
        <span className="create-plus">+</span>
        <span>Create</span>
      </button>

      <MiniCalendar
        year={year}
        month={month}
        selectedYmd={selectedYmd}
        onSelectDate={onSelectDate}
        onPrev={onPrev}
        onNext={onNext}
      />

      <div className="cal-section">
        <div className="cal-section-title">My calendars</div>
        {CATEGORIES.map((c) => (
          <label key={c.value} className="cal-item">
            <input type="checkbox" defaultChecked style={{ accentColor: c.color }} />
            <span>{c.label}</span>
          </label>
        ))}
      </div>
    </aside>
  )
}
