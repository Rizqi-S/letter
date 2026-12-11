import { describe, expect, it } from 'vitest'
import {
  BIRTHDAY_LETTER_CLOSING,
  BIRTHDAY_LETTER_PARAGRAPHS,
  FINAL_MESSAGE_PARAGRAPHS,
} from '../letters'
import { GALLERY_PHOTOS } from '../photos'
import { MEMORY_CHRONOLOGY } from '../stories'
import { SPOTIFY_TRACKS } from '../tracks'

describe('Supplied personal content integrity', () => {
  it('preserves all 12 supplied Google Photos URLs', () => {
    expect(GALLERY_PHOTOS).toHaveLength(12)
    for (const photo of GALLERY_PHOTOS) {
      expect(photo.url).toMatch(/^https:\/\/photos\.fife\.usercontent\.google\.com\/pw\//)
    }
  })

  it('preserves all 4 supplied Spotify embed track URLs', () => {
    expect(SPOTIFY_TRACKS).toHaveLength(4)
    expect(SPOTIFY_TRACKS[0].embedUrl).toContain('35o9a4iAfLl5jRmqMX9c1D')
    expect(SPOTIFY_TRACKS[1].embedUrl).toContain('1HNkqx9Ahdgi1Ixy2xkKkL')
    expect(SPOTIFY_TRACKS[2].embedUrl).toContain('43wROOsAEK0F3Fu46Vjn7W')
    expect(SPOTIFY_TRACKS[3].embedUrl).toContain('35MvhJkyuiL0AuzvCK3O8M')
  })

  it('preserves exact birthday letter opening and closing', () => {
    expect(BIRTHDAY_LETTER_PARAGRAPHS[0]).toBe('Happy birthday, Cyell.')
    expect(BIRTHDAY_LETTER_PARAGRAPHS).toHaveLength(14)
    expect(BIRTHDAY_LETTER_CLOSING).toEqual(['With love,', 'Me.'])
  })

  it('preserves exact final message opening and closing', () => {
    expect(FINAL_MESSAGE_PARAGRAPHS[0]).toContain('Aku harap kamu selalu bahagia')
    expect(FINAL_MESSAGE_PARAGRAPHS).toHaveLength(12)
    expect(FINAL_MESSAGE_PARAGRAPHS.at(-1)).toBe('I love you.')
  })

  it('preserves exact 6-point story chronology', () => {
    expect(MEMORY_CHRONOLOGY).toHaveLength(6)
    expect(MEMORY_CHRONOLOGY.map((m) => m.dateLabel)).toEqual([
      'December 2025',
      'Fish It Era',
      '15 March 2026',
      'The Next Day',
      'Getting Closer',
      '28 November 2026',
    ])
  })
})
