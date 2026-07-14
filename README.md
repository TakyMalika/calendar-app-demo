# Calendar App

A simple month-view calendar you run in your browser. Add events to any day, and they're
saved automatically on your computer — no account and no internet connection needed.

Built with **React** and **Vite**. Events are stored in your browser's `localStorage`.

---

## Features

- 📅 **Month grid** — see a full month, with today highlighted.
- ➕ **Add events** — click any day to create an event.
- ✏️ **Edit & delete** — click an event to change or remove it.
- 🎨 **Color categories** — tag each event as Work, Personal, Urgent, or Other.
- 💾 **Auto-save** — events stay after you close or reload the page.
- 🗓️ **Sidebar mini-calendar** — jump to any month quickly.
- 📱 **Responsive** — works on phone and desktop screens.

---

## Setup

### 1. Install Node.js

You need [Node.js](https://nodejs.org/) version 18 or newer. To check if you already
have it, run:

```bash
node --version
```

### 2. Install the app's dependencies

From the project folder, run this once:

```bash
npm install
```

### 3. Start the app

```bash
npm run dev
```

This starts a local server. Open the link it prints in your terminal — usually
**http://localhost:5173/** (if that port is busy, Vite picks the next free one and shows
the correct link).

To stop the app, press `Ctrl + C` in the terminal.

### Other commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Run the app locally while you develop |
| `npm run build` | Create an optimized version in a `dist/` folder |
| `npm run preview` | Preview the built version locally |

---

## Example Usage

Here's how to add your first event:

1. **Start the app** with `npm run dev` and open the link in your browser.
2. **Click on any day** in the calendar grid. A pop-up window (modal) appears.
3. **Fill in the form:**
   - **Title** — for example, `Dentist appointment` (required)
   - **Date** — already filled in with the day you clicked; you can change it
   - **Category** — pick a color, like `Personal`
4. **Click Save.** A colored label for your event now shows on that day.
5. **Reload the page.** Your event is still there — it was saved automatically.

To **edit or delete** an event, click its colored label, then change the details and
click **Save**, or click **Delete** to remove it.

You can also click **+ Create** in the sidebar to add an event, use the **‹** and **›**
arrows to change months, or click **Today** to jump back to the current month.

> Tip: your events are stored in your browser under the name `calendar-events`. Using a
> different browser or clearing your browser data will start you with an empty calendar.

---

## Tech Stack

- [React 18](https://react.dev/) — builds the interface
- [Vite](https://vitejs.dev/) — runs and builds the app
- Browser `localStorage` — saves your events (no backend or database)
