import { monthLabel } from '../utils/date.js'

// Round, transparent icon button used throughout the top bar.
const iconBtn =
  'inline-flex h-10 w-10 items-center justify-center rounded-full bg-transparent text-[1.4rem] leading-none text-gc-subtle cursor-pointer hover:bg-gc-hover'

// Google-Calendar-style top app bar: brand on the left; Today + month nav in
// the middle; a static "Month" view chip on the right.
export default function TopBar({
  year,
  month,
  onPrev,
  onNext,
  onToday,
  onToggleSidebar,
}) {
  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b border-gc-border px-4">
      <div className="flex min-w-[220px] items-center gap-3 max-md:min-w-0">
        <button
          type="button"
          className={iconBtn}
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          ☰
        </button>
        <span
          className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-[7px] bg-gc-blue text-base font-semibold text-white"
          aria-hidden="true"
        >
          {new Date().getDate()}
        </span>
        <span className="text-[1.35rem] font-normal text-gc-subtle max-md:hidden">
          Calendar
        </span>
      </div>

      <div className="flex flex-1 items-center gap-2">
        <button
          type="button"
          className="rounded-lg border border-gc-border bg-white px-[18px] py-[9px] text-[0.9rem] text-gc-text cursor-pointer hover:bg-gc-hover"
          onClick={onToday}
        >
          Today
        </button>
        <button
          type="button"
          className={iconBtn}
          onClick={onPrev}
          aria-label="Previous month"
        >
          ‹
        </button>
        <button
          type="button"
          className={iconBtn}
          onClick={onNext}
          aria-label="Next month"
        >
          ›
        </button>
        <h1 className="m-0 ml-2 text-[1.35rem] font-normal text-gc-strong max-md:text-[1.1rem]">
          {monthLabel(year, month)}
        </h1>
      </div>

      <div className="flex items-center">
        <span className="rounded-lg border border-gc-border px-4 py-2 text-[0.9rem] text-gc-text">
          Month
        </span>
      </div>
    </header>
  )
}
