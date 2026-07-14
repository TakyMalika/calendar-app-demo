import { useMemo, useState } from 'react'
import CalendarHeader from './components/CalendarHeader.jsx'
import MonthGrid from './components/MonthGrid.jsx'
import EventModal from './components/EventModal.jsx'
import { useEvents } from './hooks/useEvents.js'
import { buildMonthGrid } from './utils/date.js'

const CLOSED_MODAL = { open: false, mode: 'add', event: null, date: null }

export default function App() {
  const today = new Date()
  const [view, setView] = useState({ year: today.getFullYear(), month: today.getMonth() })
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
    <div className="app">
      <CalendarHeader
        year={view.year}
        month={view.month}
        onPrev={() => changeMonth(-1)}
        onNext={() => changeMonth(1)}
        onToday={goToday}
      />
      <MonthGrid
        cells={cells}
        eventsByDate={eventsByDate}
        onAddEvent={openAdd}
        onEditEvent={openEdit}
      />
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
