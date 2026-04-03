// iCal feed parser for Airbnb and Booking.com availability sync

export type BlockedPeriod = {
  start: string // ISO date string YYYY-MM-DD
  end: string   // ISO date string YYYY-MM-DD
  summary?: string
  source: 'airbnb' | 'booking_com' | 'manual'
}

/**
 * Parse an iCal feed text and extract blocked date ranges
 */
export function parseICal(text: string, source: 'airbnb' | 'booking_com'): BlockedPeriod[] {
  const periods: BlockedPeriod[] = []
  const lines = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n')

  let inEvent = false
  let dtstart = ''
  let dtend = ''
  let summary = ''

  for (const line of lines) {
    if (line.startsWith('BEGIN:VEVENT')) {
      inEvent = true
      dtstart = ''
      dtend = ''
      summary = ''
    } else if (line.startsWith('END:VEVENT') && inEvent) {
      inEvent = false
      if (dtstart && dtend) {
        periods.push({
          start: formatICalDate(dtstart),
          end: formatICalDate(dtend),
          summary,
          source,
        })
      }
    } else if (inEvent) {
      if (line.startsWith('DTSTART')) {
        dtstart = line.split(':')[1]?.trim() || ''
      } else if (line.startsWith('DTEND')) {
        dtend = line.split(':')[1]?.trim() || ''
      } else if (line.startsWith('SUMMARY')) {
        summary = line.replace(/^SUMMARY[^:]*:/, '').trim()
      }
    }
  }

  return periods
}

/**
 * Convert iCal date format (YYYYMMDD or YYYYMMDDTHHMMSSZ) to YYYY-MM-DD
 */
function formatICalDate(icalDate: string): string {
  const cleaned = icalDate.replace(/T.*$/, '').replace(/-/g, '')
  if (cleaned.length === 8) {
    return `${cleaned.slice(0, 4)}-${cleaned.slice(4, 6)}-${cleaned.slice(6, 8)}`
  }
  return icalDate
}

/**
 * Fetch and parse an iCal feed from a URL (server-side only)
 */
export async function fetchICal(url: string, source: 'airbnb' | 'booking_com'): Promise<BlockedPeriod[]> {
  try {
    const res = await fetch(url, {
      next: { revalidate: 1800 }, // cache 30 minutes
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const text = await res.text()
    return parseICal(text, source)
  } catch (err) {
    console.error(`Failed to fetch iCal from ${source}:`, err)
    return []
  }
}

/**
 * Check if a date range overlaps with any blocked period
 */
export function isDateRangeBlocked(
  checkIn: Date,
  checkOut: Date,
  blockedPeriods: BlockedPeriod[]
): boolean {
  return blockedPeriods.some((period) => {
    const start = new Date(period.start)
    const end = new Date(period.end)
    return checkIn < end && checkOut > start
  })
}

/**
 * Convert blocked periods to an array of individual blocked dates
 */
export function getBlockedDates(periods: BlockedPeriod[]): Date[] {
  const dates: Date[] = []
  for (const period of periods) {
    const start = new Date(period.start)
    const end = new Date(period.end)
    const current = new Date(start)
    while (current < end) {
      dates.push(new Date(current))
      current.setDate(current.getDate() + 1)
    }
  }
  return dates
}
