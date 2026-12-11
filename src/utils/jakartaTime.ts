export type BirthdayPhase = 'pre_countdown' | 'countdown_day' | 'birthday_day' | 'late_birthday'

export interface JakartaDateParts {
  year: number
  month: number
  day: number
  hour: number
  minute: number
  second: number
  millisecond: number
}

export interface CountdownBreakdown {
  totalMs: number
  days: number
  hours: number
  minutes: number
  seconds: number
  milliseconds: number
}

/**
 * 11 December 2026 00:00:00.000 Asia/Jakarta (UTC+7 -> 2026-12-10T17:00:00.000Z).
 * Indonesia WIB has no DST (permanent UTC+7).
 */
export const BIRTHDAY_MIDNIGHT_WIB_UTC_MS = Date.UTC(2026, 11, 10, 17, 0, 0, 0)
export const DEC_10_MIDNIGHT_WIB_UTC_MS = Date.UTC(2026, 11, 9, 17, 0, 0, 0)
export const DEC_12_MIDNIGHT_WIB_UTC_MS = Date.UTC(2026, 11, 11, 17, 0, 0, 0)

const jakartaFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Jakarta',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
})

export function getJakartaDateParts(utcMs: number): JakartaDateParts {
  const date = new Date(utcMs)
  const parts = jakartaFormatter.formatToParts(date)
  const lookup: Record<string, number> = {}
  for (const part of parts) {
    if (part.type !== 'literal') {
      lookup[part.type] = Number(part.value)
    }
  }
  const hour = lookup.hour === 24 ? 0 : (lookup.hour ?? 0)
  return {
    year: lookup.year ?? 2026,
    month: lookup.month ?? 1,
    day: lookup.day ?? 1,
    hour,
    minute: lookup.minute ?? 0,
    second: lookup.second ?? 0,
    millisecond: date.getUTCMilliseconds(),
  }
}

export function getBirthdayPhase(utcMs: number): BirthdayPhase {
  const { year, month, day } = getJakartaDateParts(utcMs)

  if (year === 2026 && month === 12 && day === 10) {
    return 'countdown_day'
  }
  if (year === 2026 && month === 12 && day === 11) {
    return 'birthday_day'
  }
  if (utcMs >= DEC_12_MIDNIGHT_WIB_UTC_MS) {
    return 'late_birthday'
  }
  return 'pre_countdown'
}

export function getCountdownToBirthday(utcMs: number): CountdownBreakdown {
  const diff = Math.max(0, BIRTHDAY_MIDNIGHT_WIB_UTC_MS - utcMs)
  const days = Math.floor(diff / 86_400_000)
  const hours = Math.floor((diff % 86_400_000) / 3_600_000)
  const minutes = Math.floor((diff % 3_600_000) / 60_000)
  const seconds = Math.floor((diff % 60_000) / 1000)
  const milliseconds = diff % 1000

  return {
    totalMs: diff,
    days,
    hours,
    minutes,
    seconds,
    milliseconds,
  }
}

export function pad2(value: number): string {
  return String(value).padStart(2, '0')
}

export function pad3(value: number): string {
  return String(value).padStart(3, '0')
}

/**
 * Allows optional `?date=2026-12-10T23:59:45+07:00` query parameter so all
 * date branches can be tested deterministically without altering real clock behavior.
 */
export function resolveCurrentTimeOffsetMs(search: string): number {
  if (!search) return 0
  const params = new URLSearchParams(search)
  const raw = params.get('date')
  if (!raw) return 0
  const parsed = Date.parse(raw)
  if (Number.isNaN(parsed)) return 0
  return parsed - Date.now()
}
