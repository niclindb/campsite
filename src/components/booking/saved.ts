import type { Stay } from '../../content/booking'

// The booking form's choices, kept for this browser tab only (sessionStorage),
// so a guest who backs out of Stripe, refreshes or switches apps comes back to
// a filled-in form. Cleared once a booking is sent or paid.

export type SavedDetails = { name: string; email: string; phone: string; note: string }
export type SavedForm = { stay: Stay; details: SavedDetails; agreed: boolean }

const KEY = 'northern-oasis-booking'

const isText = (v: unknown): v is string => typeof v === 'string'
const isCount = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < 100

export const loadForm = (): SavedForm | null => {
  try {
    const raw = JSON.parse(window.sessionStorage.getItem(KEY) ?? 'null') as Partial<SavedForm> | null
    const s = raw?.stay
    const d = raw?.details
    if (!s || !d || !isText(s.arrive) || !isText(s.depart) || !isCount(s.sites) || !isCount(s.guests)) return null
    if (![d.name, d.email, d.phone, d.note].every(isText)) return null
    const extras = Object.fromEntries(
      Object.entries(s.extras ?? {}).filter((e): e is [string, number] => isCount(e[1]) && e[1] > 0),
    )
    return {
      stay: { arrive: s.arrive, depart: s.depart, sites: Math.max(1, s.sites), guests: Math.max(1, s.guests), extras },
      details: { name: d.name, email: d.email, phone: d.phone, note: d.note },
      agreed: raw?.agreed === true,
    }
  } catch {
    return null
  }
}

export const saveForm = (form: SavedForm) => {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(form))
  } catch {
    // Private mode or storage full: the form still works, it just won't be restored.
  }
}

export const clearForm = () => {
  try {
    window.sessionStorage.removeItem(KEY)
  } catch {
    // Nothing to clear.
  }
}
