import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { bookPage, site } from '../../content/site'
import { addDays, addMonths, formatDay, nightsBetween } from '../../content/booking'
import Icon from '../Icon'

// One calendar for both dates: the first tap picks the arrival, the second
// the departure. Nothing is picked until the guest taps a day.

type Props = {
  arrive: string
  depart: string
  today: string
  latest?: string
  onChange: (arrive: string, depart: string) => void
  // A problem with the dates (missing, not allowed, or full), shown under the field.
  error?: string
  // Good news or progress about the chosen dates ("Checking…", "free"), when there's no error.
  status?: { text: string; busy?: boolean }
  // Instant booking: mark nights that can't fit this many sites in the calendar.
  sites?: number
}

// Free sites per night, as the calendar learns them (night -> sites free).
type FreeMap = Record<string, number>

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const firstOfMonth = (iso: string) => `${iso.slice(0, 7)}-01`
const monthTitle = (first: string) =>
  new Date(`${first}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const monthIso = (year: number, m: number) => `${year}-${String(m + 1).padStart(2, '0')}-01`
const longDay = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

// The first month worth showing: the arrival's, otherwise this month.
const startMonth = (arrive: string, today: string) => (arrive ? firstOfMonth(arrive) : today ? firstOfMonth(today) : '')

// The days of one month, padded with blanks so the 1st lands on its weekday.
const monthDays = (first: string) => {
  const blanks = new Date(`${first}T00:00:00Z`).getUTCDay()
  const next = addMonths(first, 1)
  const days: (string | null)[] = Array(blanks).fill(null)
  for (let d = first; d < next; d = addDays(d, 1)) days.push(d)
  return days
}

const DateRangePicker = ({ arrive, depart, today, latest, onChange, error, status, sites }: Props) => {
  const [open, setOpen] = useState(false)
  const [view, setView] = useState('')
  // Tapping a month's name swaps the days for a month and year chooser.
  const [choosing, setChoosing] = useState(false)
  const [chooseYear, setChooseYear] = useState(0)
  const wrap = useRef<HTMLDivElement>(null)
  const pickingDepart = !!arrive && !depart
  // The day that should get keyboard focus once it's on screen.
  const [focusDay, setFocusDay] = useState('')
  // Live availability for the months shown (instant booking only), fetched once per month.
  const [free, setFree] = useState<FreeMap>({})
  const fetched = useRef(new Set<string>())

  useEffect(() => {
    if (!open || !view || !sites) return
    const controllers: AbortController[] = []
    for (const first of [view, addMonths(view, 1)]) {
      if (fetched.current.has(first)) continue
      fetched.current.add(first)
      const controller = new AbortController()
      controllers.push(controller)
      fetch(`/api/availability?arrive=${first}&depart=${addMonths(first, 1)}`, { signal: controller.signal })
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
        .then((d: { nights: { night: string; sitesFree: number }[] }) =>
          setFree((f) => ({ ...f, ...Object.fromEntries(d.nights.map((n) => [n.night, n.sitesFree])) })),
        )
        // Try that month again next time it's shown.
        .catch(() => fetched.current.delete(first))
    }
    return () => controllers.forEach((c) => c.abort())
  }, [open, view, sites])

  // Close on a tap outside or Escape.
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false)
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      wrap.current?.querySelector<HTMLElement>('.bk-dates-trigger')?.focus()
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const toggle = () => {
    if (!open) {
      setView(startMonth(arrive, today))
      // Keyboard and screen reader users land on a day, not back on the field.
      setFocusDay(arrive || today || '')
    }
    setChoosing(false)
    setOpen(!open)
  }

  // Move focus to focusDay (or the nearest bookable day after it) once rendered.
  useEffect(() => {
    if (!open || choosing || !focusDay) return
    const days = [...(wrap.current?.querySelectorAll<HTMLButtonElement>('.bk-cal-day') ?? [])]
    const target = days.find((b) => b.dataset.day === focusDay && !b.disabled) ?? days.find((b) => !b.disabled && (b.dataset.day ?? '') >= focusDay)
    target?.focus()
    setFocusDay('')
  }, [open, choosing, focusDay, view])

  // Arrow keys move a day or a week; Page Up/Down move a month.
  const onDayKey = (e: ReactKeyboardEvent, d: string) => {
    const step: Record<string, () => string> = {
      ArrowLeft: () => addDays(d, -1),
      ArrowRight: () => addDays(d, 1),
      ArrowUp: () => addDays(d, -7),
      ArrowDown: () => addDays(d, 7),
      PageUp: () => addMonths(d, -1),
      PageDown: () => addMonths(d, 1),
    }
    if (!step[e.key]) return
    e.preventDefault()
    const next = step[e.key]()
    if ((today && next < today) || (latest && next > latest)) return
    const first = firstOfMonth(next)
    if (view && (first < view || first > addMonths(view, 1))) setView(first < view ? first : addMonths(first, -1))
    setFocusDay(next)
  }

  // A day can start a stay if it's bookable; it can end one if it's after the
  // arrival and the stay is no longer than site.maxNights.
  // A night is too full when fewer sites are free than the guest wants.
  const tooFull = (d: string) => !!sites && d in free && free[d] < sites
  const canArrive = (d: string) => (!today || d >= today) && (!latest || d <= latest) && !tooFull(d)
  const nightsFree = (from: string, to: string) => {
    for (let d = from; d < to; d = addDays(d, 1)) if (tooFull(d)) return false
    return true
  }
  const canDepart = (d: string) => d > arrive && nightsBetween(arrive, d) <= site.maxNights && nightsFree(arrive, d)
  const enabled = (d: string) => (pickingDepart ? canDepart(d) || canArrive(d) : canArrive(d))

  const pick = (d: string) => {
    if (pickingDepart && canDepart(d)) {
      onChange(arrive, d)
      setOpen(false)
    } else {
      onChange(d, '')
    }
  }

  const firstAllowed = today ? firstOfMonth(today) : ''
  const lastAllowed = latest ? firstOfMonth(latest) : ''
  const months = view ? [view, addMonths(view, 1)] : []
  const firstYear = firstAllowed ? Number(firstAllowed.slice(0, 4)) : 0
  const lastYear = lastAllowed ? Number(lastAllowed.slice(0, 4)) : Infinity
  const monthAllowed = (m: string) => (!firstAllowed || m >= firstAllowed) && (!lastAllowed || m <= lastAllowed)
  const openChooser = (first: string) => {
    setChooseYear(Number(first.slice(0, 4)))
    setChoosing(true)
  }
  const chooseMonth = (m: string) => {
    // Show the chosen month first, unless it's the last bookable one.
    setView(lastAllowed && m >= lastAllowed && m > firstAllowed ? addMonths(m, -1) : m)
    setChoosing(false)
  }

  return (
    <div className="bk-field bk-wide bk-dates-field" ref={wrap}>
      <span className="bk-label" id="bk-dates-label">{bookPage.datesLabel}</span>
      <button
        type="button"
        className={`bk-dates-trigger${open ? ' is-open' : ''}${error ? ' is-invalid' : ''}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-labelledby="bk-dates-label bk-dates-value"
        aria-describedby={error ? 'bk-dates-error' : undefined}
        onClick={toggle}
      >
        <Icon name="calendar" size={20} />
        <span className="bk-dates-value" id="bk-dates-value">
          <span className={arrive ? '' : 'is-empty'}>
            <small>Arrive</small>
            {arrive ? formatDay(arrive) : bookPage.datesPlaceholder}
          </span>
          <span className="bk-dates-sep" aria-hidden="true">&rarr;</span>
          <span className={depart ? '' : 'is-empty'}>
            <small>Depart</small>
            {depart ? formatDay(depart) : bookPage.datesPlaceholder}
          </span>
        </span>
      </button>
      {error && <span className="bk-field-error bk-dates-error" id="bk-dates-error" role="alert">{error}</span>}
      {/* Always in the page so screen readers hear each change. */}
      <span className={`bk-dates-status${status?.busy ? ' is-busy' : ''}`} role="status">
        {!error && status ? status.text : ''}
      </span>

      {open && view && (
        <div className="bk-cal" role="dialog" aria-label={bookPage.datesLabel}>
          <p className="bk-cal-hint" aria-live="polite">{pickingDepart ? bookPage.pickDepart : bookPage.pickArrive}</p>
          {choosing ? (
            <div className="bk-cal-chooser">
              <div className="bk-cal-year">
                <button type="button" aria-label="Previous year" disabled={chooseYear <= firstYear} onClick={() => setChooseYear(chooseYear - 1)}>
                  &lsaquo;
                </button>
                <h3 aria-live="polite">{chooseYear}</h3>
                <button type="button" aria-label="Next year" disabled={chooseYear >= lastYear} onClick={() => setChooseYear(chooseYear + 1)}>
                  &rsaquo;
                </button>
              </div>
              <div className="bk-cal-month-grid">
                {MONTHS.map((name, m) => {
                  const iso = monthIso(chooseYear, m)
                  return (
                    <button
                      key={name}
                      type="button"
                      className={`bk-cal-mo${iso === view ? ' is-current' : ''}`}
                      disabled={!monthAllowed(iso)}
                      aria-pressed={iso === view}
                      onClick={() => chooseMonth(iso)}
                    >
                      {name}
                    </button>
                  )
                })}
              </div>
            </div>
          ) : (
            <>
            <div className="bk-cal-nav">
              <button type="button" aria-label="Previous month" disabled={view <= firstAllowed} onClick={() => setView(addMonths(view, -1))}>
                &lsaquo;
              </button>
              <button type="button" aria-label="Next month" disabled={!!lastAllowed && addMonths(view, 1) >= lastAllowed} onClick={() => setView(addMonths(view, 1))}>
                &rsaquo;
              </button>
            </div>
            <div className="bk-cal-months">
              {months.map((first, i) => (
                <div key={first} className={`bk-cal-month${i ? ' is-second' : ''}`}>
                  <h3>
                    <button type="button" className="bk-cal-title" aria-label={`${monthTitle(first)}: choose another month`} onClick={() => openChooser(first)}>
                      {monthTitle(first)} <span aria-hidden="true">&#9662;</span>
                    </button>
                  </h3>
                  <div className="bk-cal-grid" role="group" aria-label={monthTitle(first)}>
                    {WEEKDAYS.map((w, k) => (
                      <span key={k} className="bk-cal-wd" aria-hidden="true">{w}</span>
                    ))}
                    {monthDays(first).map((d, k) => {
                      if (!d) return <span key={k} />
                      const isStart = d === arrive
                      const isEnd = d === depart
                      const between = !!arrive && !!depart && d > arrive && d < depart
                      const full = tooFull(d) && (!today || d >= today)
                      const cls = ['bk-cal-day', isStart && 'is-start', isEnd && 'is-end', between && 'is-between', d === today && 'is-today', full && 'is-full']
                        .filter(Boolean)
                        .join(' ')
                      return (
                        <button
                          key={d}
                          type="button"
                          className={cls}
                          disabled={!enabled(d)}
                          aria-pressed={isStart || isEnd}
                          aria-label={full ? `${longDay(d)}, full` : longDay(d)}
                          data-day={d}
                          onKeyDown={(e) => onDayKey(e, d)}
                          onClick={() => pick(d)}
                        >
                          {Number(d.slice(8))}
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
            </>
          )}
          {!choosing && months.some((m) => monthDays(m).some((d) => !!d && tooFull(d) && (!today || d >= today))) && (
            <p className="bk-cal-full-hint">{bookPage.fullNightsHint}</p>
          )}
          <div className="bk-cal-foot">
            <button type="button" className="bk-cal-clear" disabled={!arrive} onClick={() => onChange('', '')}>
              {bookPage.clearDates}
            </button>
            <button type="button" className="bk-cal-done" onClick={() => setOpen(false)}>
              {bookPage.doneDates}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default DateRangePicker
