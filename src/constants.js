// localStorage key for the events JSON array.
export const STORAGE_KEY = 'calendar-events'

// Fixed set of event categories. `color` is used for the chip background,
// `label` is shown in the modal's category picker and as the accessible name.
export const CATEGORIES = [
  { value: 'blue', label: 'Work', color: '#3b82f6' },
  { value: 'green', label: 'Personal', color: '#22c55e' },
  { value: 'red', label: 'Urgent', color: '#ef4444' },
  { value: 'purple', label: 'Other', color: '#a855f7' },
]

export const DEFAULT_CATEGORY = CATEGORIES[0].value

// Lookup helpers.
export const CATEGORY_VALUES = CATEGORIES.map((c) => c.value)

export function categoryColor(value) {
  const match = CATEGORIES.find((c) => c.value === value)
  return match ? match.color : CATEGORIES[0].color
}

// Weekday labels, Sunday first.
export const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

// Max event chips shown in a day cell before collapsing into "+N more".
export const MAX_VISIBLE_CHIPS = 3
