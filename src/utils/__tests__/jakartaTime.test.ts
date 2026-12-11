import { describe, expect, it } from 'vitest'
import {
  BIRTHDAY_MIDNIGHT_WIB_UTC_MS,
  getBirthdayPhase,
  getCountdownToBirthday,
  getJakartaDateParts,
} from '../jakartaTime'

describe('Asia/Jakarta birthday date logic', () => {
  it('treats 2026-12-10 in WIB as countdown_day regardless of UTC day', () => {
    // 2026-12-09 18:30 UTC is already 2026-12-10 01:30 WIB
    const earlyDec10Wib = Date.parse('2026-12-09T18:30:00Z')
    expect(getJakartaDateParts(earlyDec10Wib)).toMatchObject({
      year: 2026,
      month: 12,
      day: 10,
      hour: 1,
      minute: 30,
    })
    expect(getBirthdayPhase(earlyDec10Wib)).toBe('countdown_day')

    // 2026-12-10 23:59:59.500 WIB -> 2026-12-10 16:59:59.500Z
    const justBeforeBirthday = Date.parse('2026-12-10T16:59:59.500Z')
    expect(getBirthdayPhase(justBeforeBirthday)).toBe('countdown_day')
    const breakdown = getCountdownToBirthday(justBeforeBirthday)
    expect(breakdown.hours).toBe(0)
    expect(breakdown.minutes).toBe(0)
    expect(breakdown.seconds).toBe(0)
    expect(breakdown.milliseconds).toBe(500)
  })

  it('treats 2026-12-11 in WIB as birthday_day from 00:00 WIB to 23:59 WIB', () => {
    expect(getBirthdayPhase(BIRTHDAY_MIDNIGHT_WIB_UTC_MS)).toBe('birthday_day')
    const dec11NightWib = Date.parse('2026-12-11T16:59:59.999Z') // 23:59:59.999 WIB
    expect(getBirthdayPhase(dec11NightWib)).toBe('birthday_day')
  })

  it('treats dates after 2026-12-11 WIB as late_birthday', () => {
    // 2026-12-11 17:00:00Z is 2026-12-12 00:00:00 WIB
    const dec12MidnightWib = Date.parse('2026-12-11T17:00:00Z')
    expect(getBirthdayPhase(dec12MidnightWib)).toBe('late_birthday')
  })

  it('treats dates before 2026-12-10 WIB as pre_countdown', () => {
    const dec09NightWib = Date.parse('2026-12-09T16:59:59Z') // 2026-12-09 23:59:59 WIB
    expect(getBirthdayPhase(dec09NightWib)).toBe('pre_countdown')
  })
})
