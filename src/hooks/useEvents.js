import { useEffect, useMemo, useState } from 'react'
import { STORAGE_KEY } from '../constants.js'

// Read + parse the events array from localStorage. Any problem (missing key,
// corrupt JSON, non-array) yields an empty list rather than throwing.
function loadEvents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

// Manages the event list and keeps it synced to localStorage.
// Exposes CRUD helpers plus `eventsByDate`, a map of ymd -> event[] for O(1)
// lookup when rendering day cells.
export function useEvents() {
  const [events, setEvents] = useState(loadEvents)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(events))
    } catch {
      // Storage full / unavailable — keep the in-memory list working.
    }
  }, [events])

  const eventsByDate = useMemo(() => {
    const map = {}
    for (const event of events) {
      ;(map[event.date] ||= []).push(event)
    }
    return map
  }, [events])

  function addEvent({ title, date, color }) {
    const event = { id: crypto.randomUUID(), title: title.trim(), date, color }
    setEvents((prev) => [...prev, event])
    return event
  }

  function updateEvent(id, { title, date, color }) {
    setEvents((prev) =>
      prev.map((e) => (e.id === id ? { ...e, title: title.trim(), date, color } : e)),
    )
  }

  function deleteEvent(id) {
    setEvents((prev) => prev.filter((e) => e.id !== id))
  }

  return { events, eventsByDate, addEvent, updateEvent, deleteEvent }
}
