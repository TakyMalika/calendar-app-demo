# Calendar App

A simple, dependency-light **month-view calendar** built with React + Vite. Add, edit,
and delete events on a monthly grid — everything is stored locally in your browser via
`localStorage`, so there's no backend, no accounts, and no setup beyond `npm install`.

![Calendar month view](docs/screenshot.png)

> _Screenshot placeholder — drop a `docs/screenshot.png` in to render it here._

---

## Features

- 📅 **Month grid** — a full 6×7 grid, week starts on Sunday, with today highlighted.
- ➕ **Add events** — click any day to open a modal prefilled with that date.
- ✏️ **Edit & delete** — click an event chip to update or remove it.
- 🎨 **Categories** — tag events with a color/category (Work, Personal, Urgent, Other).
- 💾 **Local persistence** — events are saved to `localStorage` as JSON and survive reloads.
- ✅ **Validation** — inline errors for missing titles and invalid dates.
- 📱 **Responsive** — usable from ~375px mobile widths up to desktop.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer (includes `npm`)

### Installation

```bash
git clone <repository-url>
cd calendar-app-demo
npm install
```

### Running locally

```bash
npm run dev
```

Then open the URL printed in the terminal (default **http://localhost:5173/**; Vite picks
the next free port if it's taken).

---

## Usage

| Action | How |
| --- | --- |
| Add an event | Click any day cell → fill in title, date, category → **Save** |
| Edit an event | Click the event chip → change fields → **Save** |
| Delete an event | Click the event chip → **Delete** |
| Change month | Use the **‹** / **›** arrows in the header |
| Jump to current month | Click **Today** |
| Close the modal | **Cancel**, click the backdrop, or press **Esc** |

Events persist automatically. To inspect the raw data, open your browser devtools →
Application → Local Storage → key `calendar-events`.

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Build a production bundle into `dist/` |
| `npm run preview` | Serve the production build locally |

---

## Project Structure

```
calendar-app-demo/
├── index.html              # Vite entry point
├── vite.config.js
├── src/
│   ├── main.jsx            # React root
│   ├── App.jsx             # Owns view month + modal state, wires everything together
│   ├── constants.js        # Categories/colors, storage key, weekday labels
│   ├── styles.css          # All styling (responsive grid + modal)
│   ├── hooks/
│   │   └── useEvents.js     # localStorage CRUD + events grouped by date
│   ├── utils/
│   │   ├── date.js          # buildMonthGrid(), formatYMD(), monthLabel()
│   │   └── validation.js    # validateEvent() → { valid, errors }
│   └── components/
│       ├── CalendarHeader.jsx  # Month nav + Today button
│       ├── MonthGrid.jsx       # Weekday row + 42-cell grid
│       ├── DayCell.jsx         # One day: number, chips, "+N more"
│       ├── EventChip.jsx       # Colored event pill
│       └── EventModal.jsx      # Add/edit form with validation + delete
└── tasks/
    └── todo.md             # Build checklist with acceptance criteria
```

### Data model

Events are stored as a JSON array under the `calendar-events` key:

```js
{
  id: "uuid",           // crypto.randomUUID()
  title: "Team sync",   // required, ≤ 80 chars
  date: "2026-07-14",   // "YYYY-MM-DD" (local date)
  color: "blue"         // one of the category values in constants.js
}
```

---

## Tech Stack

- **[React 18](https://react.dev/)** — UI components and state
- **[Vite 5](https://vitejs.dev/)** — dev server and build tooling
- **localStorage** — persistence (no backend)

No routing, state-management, or date libraries — kept intentionally minimal.

---

## Roadmap

Possible enhancements (not yet implemented):

- [ ] Event times and descriptions
- [ ] Week and day views
- [ ] Drag-and-drop to move events between days
- [ ] Import/export events as JSON
- [ ] Recurring events

---

## License

Released under the [MIT License](LICENSE).
