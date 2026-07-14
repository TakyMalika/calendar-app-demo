# Calendar App — Tasks

Simple month-view calendar. React + Vite. Events stored in `localStorage` as JSON.
Week starts Sunday. Events have title, date, and a color/category.

## Checklist

### 1. Scaffold Vite + React project
- [x] `package.json` with react, react-dom, vite, @vitejs/plugin-react
- [x] `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`
- **AC:** `npm install && npm run dev` serves the app with no console errors.

### 2. Date utilities + month grid
- [x] `buildMonthGrid(year, month)` returns 42 cells (6×7), Sunday-first
- [x] Each cell has `{ date, ymd, inMonth, isToday }`
- **AC:** Grid is always 42 aligned cells; in-month/today flags correct across month
  boundaries including leap February.

### 3. Month grid UI + header nav
- [x] Weekday header row (Sun–Sat)
- [x] `CalendarHeader` with ‹ Month YYYY › and Today button
- **AC:** Grid renders; prev/next change month; Today returns to current month.

### 4. Event storage hook
- [x] `useEvents` loads from localStorage, saves on change
- [x] `addEvent`, `updateEvent`, `deleteEvent`
- **AC:** Events persist across reload; corrupt/empty storage → empty list, no crash.

### 5. Add-event modal + validation
- [x] Clicking a day opens modal prefilled with that date
- [x] `validateEvent` blocks empty title / invalid date with inline errors
- **AC:** Empty title or cleared date blocks save; valid save adds a chip to the day.

### 6. Edit + delete events
- [x] Clicking a chip opens modal in edit mode
- [x] Save updates the chip; Delete removes it
- **AC:** Edits and deletes persist across reload.

### 7. Colors/categories
- [x] Category selectable in modal (`src/constants.js`)
- [x] Chip renders its category color
- **AC:** Selected category color shows on the chip.

### 8. Responsive styling
- [x] CSS grid layout, modal overlay
- [x] `@media` for narrow screens, "+N more" overflow
- **AC:** Usable at 375px and desktop; no horizontal scroll.

### 9. Review
- [x] Append review section summarizing changes

## Review

Built a complete month-view calendar as a React + Vite app with no runtime dependencies
beyond React itself. Summary of what was created:

- **Scaffold:** `package.json`, `vite.config.js`, `index.html`, `src/main.jsx` — standard
  Vite + React setup, `npm run dev` to start.
- **Date logic (`src/utils/date.js`):** `buildMonthGrid` produces a fixed 42-cell,
  Sunday-aligned grid using local-time dates; plus `formatYMD` and `monthLabel` helpers.
  Pure functions, no timezone surprises (uses local Y/M/D, not UTC ISO).
- **Storage (`src/hooks/useEvents.js`):** loads/parses `localStorage` under
  `calendar-events` with try/catch (bad data → `[]`), writes back on every change, and
  exposes add/update/delete plus an events-grouped-by-date map.
- **Validation (`src/utils/validation.js`):** title required (≤80 chars), date required &
  valid `YYYY-MM-DD`, color must be a known category. Returns per-field errors.
- **UI components:** `CalendarHeader` (month nav + Today), `MonthGrid` + `DayCell`
  (grid, "+N more" overflow, click-to-add), `EventChip` (colored pill, click-to-edit),
  `EventModal` (add/edit form, inline errors, delete, close on Esc/backdrop).
- **Styling (`src/styles.css`):** responsive 7-column grid, category colors, modal overlay,
  mobile breakpoint at 640px.

All changes are additive to an empty project — no rewrites. Kept minimal and dependency-light.

---

# Migrate styling to Tailwind CSS v4

Latest Tailwind (v4) uses the `@tailwindcss/vite` plugin — no `tailwind.config.js`,
no PostCSS. Tokens live in a `@theme {}` block; existing CSS vars map cleanly to it.

## Plan

### Setup
- [x] 1. `npm install tailwindcss @tailwindcss/vite`
- [x] 2. Add `tailwindcss()` plugin to `vite.config.js`
- [x] 3. Replace `styles.css` body with `@import "tailwindcss";` + a `@theme {}`
      block mapping the `--gc-*` tokens to Tailwind color tokens

### Component conversion (Full conversion — user approved)
- [x] 4. Convert all components to utility classes, deleting the old CSS:
      TopBar, Sidebar, MiniCalendar, MonthGrid, DayCell, EventChip, EventModal, App
- [x] 5. Verify: `npm run build` clean; dev HMR applied with no errors
- [x] 6. Review section (below)

## Review

Migrated the calendar app's styling from a hand-written stylesheet to
**Tailwind CSS v4** (latest, per Context7 docs) with no visual change intended.

- **Build setup:** installed `tailwindcss` + `@tailwindcss/vite`; added the
  `tailwindcss()` plugin to `vite.config.js`. No `tailwind.config.js` or PostCSS
  needed — v4's Vite plugin handles everything.
- **`src/styles.css`:** replaced the ~600 lines of `.gc-*` rules with
  `@import "tailwindcss";` plus a `@theme {}` block. The old `--gc-*` CSS
  variables became Tailwind color tokens (e.g. `--color-gc-blue`), so they're now
  usable as utilities like `bg-gc-blue`, `text-gc-muted`, `border-gc-border`. Kept
  a small base block for `html/body/#root` sizing and the body font.
- **All 8 components** converted to utility classes: TopBar, Sidebar,
  MiniCalendar, MonthGrid, DayCell, EventChip, EventModal, and the App shell.
  Repeated primitives (icon button, nav button, form input, action button) are
  small shared class-string consts to avoid duplication.
- **Two behavioral notes:**
  - The sidebar collapse used a parent descendant selector
    (`.gc-body--collapsed .sidebar`). That's now a plain `open` prop passed from
    `App` to `Sidebar`, which is more idiomatic in React/Tailwind.
  - The grid's "no right border on every 7th cell" uses the Tailwind arbitrary
    variant `[&:nth-child(7n)]:border-r-0`.
- **Verified:** `npm run build` succeeds (CSS 14.6 kB / 3.9 kB gzip); dev server
  HMR applied all changes with no errors.

# Deploy to Netlify

## Plan (Git-connected / CI deploy)

- [x] 1. Verify a clean production build (`npm run build` → outputs to `dist/`)
- [x] 2. Add `netlify.toml` (build command, publish dir = `dist`, SPA redirect fallback)
- [x] 3. Commit config + push `main` to GitHub (remote already set)
- [ ] 4. Connect the repo in the Netlify dashboard — **user does this** in browser
      (Netlify auto-detects Vite; auto-deploys on every push)

## Notes
- Vite + React SPA, no backend/env vars needed.
- Remote already exists: github.com/TakyMalika/calendar-app-demo
- `dist/` and `node_modules/` are gitignored — Netlify builds from source in CI.
- Step 4 is a browser step in your Netlify account; I'll give exact settings.

## Review

Prepared the repo for Netlify Git-connected CI deploys:
- Verified `npm run build` produces a clean `dist/` (Vite, ~49 kB gzip JS).
- Added `netlify.toml`: build = `npm run build`, publish = `dist`, plus an SPA
  redirect (`/* → /index.html` 200) so client routes resolve.
- Committed and pushed to `origin/main`.

Remaining (user, in browser): connect the GitHub repo in the Netlify dashboard.
Netlify reads `netlify.toml`, so no manual build settings are needed. Every push
to `main` then auto-deploys.
