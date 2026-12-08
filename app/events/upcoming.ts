// app/events/upcoming.ts
// Hides upcoming events whose date has passed and sorts the rest soonest-first.
import type { UpcomingEvent } from '@/types/events'

const MONTHS = [
  'january', 'february', 'march', 'april', 'may', 'june',
  'july', 'august', 'september', 'october', 'november', 'december',
]

const pad = (n: number | string) => String(n).padStart(2, '0')

function monthIndex(name: string): number {
  const abbr = name.toLowerCase().slice(0, 3)
  return MONTHS.findIndex((m) => m.startsWith(abbr))
}

/**
 * Turns "May 6, 2026", "6 May 2026" or "2026-05-06" into "2026-05-06".
 * Returns null if the format isn't recognised (e.g. "TBA").
 */
export function toISODate(date: string): string | null {
  const text = date.trim()

  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text

  // "May 6, 2026" / "May 6th 2026"
  let m = /([A-Za-z]{3,})\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})/.exec(text)
  if (m) {
    const mi = monthIndex(m[1])
    return mi >= 0 ? `${m[3]}-${pad(mi + 1)}-${pad(m[2])}` : null
  }

  // "6 May 2026"
  m = /(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]{3,})\.?,?\s+(\d{4})/.exec(text)
  if (m) {
    const mi = monthIndex(m[2])
    return mi >= 0 ? `${m[3]}-${pad(mi + 1)}-${pad(m[1])}` : null
  }

  return null
}

/** Today's date in Melbourne as YYYY-MM-DD, whatever timezone the server runs in. */
export function todayInMelbourne(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Australia/Melbourne' }).format(now)
}

/**
 * Keeps events happening today or later (an event stays visible all day on
 * its date). Events with an unrecognised date are kept, so a typo never
 * silently hides one, and are warned about in development.
 */
export function getUpcomingEvents(
  events: UpcomingEvent[],
  today: string = todayInMelbourne()
): UpcomingEvent[] {
  const dated = events.map((event) => {
    const iso = toISODate(event.date)
    if (!iso && process.env.NODE_ENV !== 'production') {
      console.warn(`[events] Could not read date "${event.date}" for "${event.id}"`)
    }
    return { event, iso }
  })

  return dated
    .filter(({ iso }) => iso === null || iso >= today)
    .sort((a, b) => (a.iso ?? '9999').localeCompare(b.iso ?? '9999'))
    .map(({ event }) => event)
}
