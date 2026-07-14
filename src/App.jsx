import { useMemo, useState } from 'react'
import TopBar from './components/TopBar.jsx'
import Sidebar from './components/Sidebar.jsx'
import MonthGrid from './components/MonthGrid.jsx'
import EventModal from './components/EventModal.jsx'
import { useEvents } from './hooks/useEvents.js'
import { buildMonthGrid, formatYMD } from './utils/date.js'

const CLOSED_MODAL = { open: false, mode: 'add', event: null, date: null }

export default function App() {
  const today = new Date()
  const [view, setView] = useState({ year: today.getFullYear(), month: today.getMonth() })
  const [selectedYmd, setSelectedYmd] = useState(formatYMD(today))
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [modal, setModal] = useState(CLOSED_MODAL)

  const { eventsByDate, addEvent, updateEvent, deleteEvent } = useEvents()

  const cells = useMemo(() => buildMonthGrid(view.year, view.month), [view])

  // month is 0-11; wrap across year boundaries.
  function changeMonth(delta) {
    setView((v) => {
      const next = new Date(v.year, v.month + delta, 1)
      return { year: next.getFullYear(), month: next.getMonth() }
    })
  }

  function goToday() {
    const now = new Date()
    setView({ year: now.getFullYear(), month: now.getMonth() })
    setSelectedYmd(formatYMD(now))
  }

  // Clicking a day in the mini calendar: highlight it and move the main grid
  // to its month.
  function selectDate(cell) {
    setView({ year: cell.date.getFullYear(), month: cell.date.getMonth() })
    setSelectedYmd(cell.ymd)
  }

  function openAdd(date) {
    setModal({ open: true, mode: 'add', event: null, date })
  }

  function openEdit(event) {
    setModal({ open: true, mode: 'edit', event, date: null })
  }

  function closeModal() {
    setModal(CLOSED_MODAL)
  }

  function handleSave(draft) {
    if (modal.mode === 'edit') {
      updateEvent(modal.event.id, draft)
    } else {
      addEvent(draft)
    }
    closeModal()
  }

  function handleDelete(id) {
    deleteEvent(id)
    closeModal()
  }

  return (
    <div className="flex h-full flex-col">
      <TopBar
        year={view.year}
        month={view.month}
        onPrev={() => changeMonth(-1)}
        onNext={() => changeMonth(1)}
        onToday={goToday}
        onToggleSidebar={() => setSidebarOpen((o) => !o)}
      />
      <div className="flex min-h-0 flex-1">
        <Sidebar
          open={sidebarOpen}
          year={view.year}
          month={view.month}
          selectedYmd={selectedYmd}
          onSelectDate={selectDate}
          onPrev={() => changeMonth(-1)}
          onNext={() => changeMonth(1)}
          onCreate={() => openAdd(selectedYmd)}
        />
        <main className="min-w-0 flex-1 overflow-auto">
          <MonthGrid
            cells={cells}
            eventsByDate={eventsByDate}
            onAddEvent={openAdd}
            onEditEvent={openEdit}
          />
        </main>
      </div>
      {modal.open && (
        <EventModal
          mode={modal.mode}
          event={modal.event}
          initialDate={modal.date}
          onSave={handleSave}
          onDelete={handleDelete}
          onClose={closeModal}
        />
      )}
    </div>
  )
}
