import MiniCalendar from './MiniCalendar.jsx'
import { CATEGORIES } from '../constants.js'

// On desktop the sidebar is in-flow and simply hidden when collapsed. On narrow
// screens it becomes a fixed overlay that slides in/out from the left.
const base =
  'w-64 shrink-0 overflow-y-auto px-2 py-3 max-md:absolute max-md:top-16 max-md:bottom-0 max-md:left-0 max-md:z-10 max-md:bg-white max-md:shadow-[2px_0_8px_rgba(0,0,0,0.15)] max-md:transition-transform'

// Left sidebar: Create button, the mini month calendar, and the calendars list.
export default function Sidebar({
  open,
  year,
  month,
  selectedYmd,
  onSelectDate,
  onPrev,
  onNext,
  onCreate,
}) {
  const state = open
    ? 'max-md:translate-x-0'
    : 'hidden max-md:block max-md:-translate-x-full'

  return (
    <aside className={`${base} ${state}`}>
      <button
        type="button"
        className="mx-2 mt-1 mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#dfe1e5] bg-white py-3 pl-3.5 pr-6 text-[0.95rem] text-gc-text shadow-[0_1px_3px_rgba(60,64,67,0.2)] cursor-pointer hover:bg-[#f8faff] hover:shadow-[0_1px_3px_rgba(60,64,67,0.3)]"
        onClick={onCreate}
      >
        <span className="text-[1.4rem] leading-none text-gc-blue">+</span>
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

      <div className="px-3 pt-3">
        <div className="mb-2 text-[0.85rem] font-medium text-gc-strong">
          My calendars
        </div>
        {CATEGORIES.map((c) => (
          <label
            key={c.value}
            className="flex items-center gap-2.5 rounded-lg px-1 py-1.5 text-[0.85rem] cursor-pointer hover:bg-gc-hover"
          >
            <input
              type="checkbox"
              defaultChecked
              className="h-4 w-4 cursor-pointer"
              style={{ accentColor: c.color }}
            />
            <span>{c.label}</span>
          </label>
        ))}
      </div>
    </aside>
  )
}
