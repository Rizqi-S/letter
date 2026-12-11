import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../App'

/**
 * Advances through all 3 candle gag rounds + final settle timeout (5 phases x 3 rounds + 1 settle = 16 timers).
 */
function advanceCandleIntroAutoTransition() {
  const beginButton = screen.queryByRole('button', { name: /Tap to begin/i })
  if (beginButton) fireEvent.click(beginButton)

  for (let i = 0; i < 16; i++) {
    act(() => {
      vi.advanceTimersToNextTimer()
    })
  }
}

describe('A Little World for Cyell - Full Journey Flow', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    window.scrollTo = vi.fn()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('auto-advances from candle intro to live countdown on 10 Dec 2026 WIB and triggers gift box at 00:00 WIB', () => {
    // 2026-12-10 23:59:40.000 WIB -> after ~13.5s candle intro it lands at 23:59:53.490 WIB
    const twentySecBefore = Date.parse('2026-12-10T16:59:40.000Z')
    vi.setSystemTime(twentySecBefore)

    render(<App initialTimeOffsetMs={0} />)

    // Verify no Continue / Watch again / Open Surprise buttons exist on Candle Intro
    expect(screen.queryByRole('button', { name: /continue/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /watch them fight again/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /open birthday surprise/i })).not.toBeInTheDocument()

    advanceCandleIntroAutoTransition()

    expect(screen.getByText(/Counting down to 11 December 2026/i)).toBeInTheDocument()
    expect(screen.getByText('Hours')).toBeInTheDocument()
    expect(screen.getByText('Minutes')).toBeInTheDocument()
    expect(screen.getByText('Seconds')).toBeInTheDocument()
    expect(screen.getByText('Millis')).toBeInTheDocument()

    // Advance past 00:00:00 WIB
    act(() => {
      vi.advanceTimersByTime(7000)
    })

    expect(screen.getByLabelText(/Open birthday gift box/i)).toBeInTheDocument()
  })

  it('runs complete 11 Dec 2026 WIB journey with hidden Chapter 04, back-to-finish, and floating vinyl button', () => {
    vi.setSystemTime(Date.parse('2026-12-11T03:11:46.000Z'))

    render(<App initialTimeOffsetMs={0} />)

    // Stage 1: Candle Intro auto-advances directly to Falling Gift Box on 11 Dec
    expect(screen.getByLabelText('Left cute candle')).toBeInTheDocument()
    expect(screen.queryByText(/somebody’s candles are fighting/i)).not.toBeInTheDocument()
    advanceCandleIntroAutoTransition()

    // Stage 2: Gift Box (no bottom "Tap the box to unwrap" pill button)
    expect(screen.queryByText(/Tap the box to unwrap/i)).not.toBeInTheDocument()
    const giftBtn = screen.getByLabelText(/Open birthday gift box/i)
    fireEvent.click(giftBtn)
    act(() => {
      vi.advanceTimersByTime(950)
    })

    // Stage 3: Music Box (no "Inside the box..." text and no bottom "Play & Enter Cyell's World" button)
    expect(screen.queryByText(/Inside the box/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Play & Enter Cyell/i)).not.toBeInTheDocument()
    const musicBoxBtn = screen.getByRole('button', { name: /Wind and play the music box/i })
    fireEvent.click(musicBoxBtn)
    act(() => {
      vi.advanceTimersByTime(950)
    })

    // Stage 4: Main Menu -> no "A Little World for Cyell", no Scrapbook Progress, Chapter 04 invisible
    expect(screen.getByText('Choose a Chapter')).toBeInTheDocument()
    expect(screen.queryByText(/A Little World for Cyell/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Scrapbook Progress/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/One Last Thing/i)).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Play music/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Play music/i })).toHaveAttribute(
      'title',
      expect.stringContaining('Menu Music'),
    )

    // Chapter 01 -> Shape of My Heart; Back at top-left completes it
    fireEvent.click(screen.getByRole('button', { name: /01.*A Letter for You/i }))
    expect(screen.getByRole('button', { name: /Play music/i })).toHaveAttribute(
      'title',
      expect.stringContaining('Shape of My Heart'),
    )
    fireEvent.click(screen.getByLabelText(/Open the pink birthday envelope/i))
    expect(screen.getByText('Happy birthday, Cyell.')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Finish Reading/i })).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Back to Menu/i }))
    expect(screen.getByRole('button', { name: /Play music/i })).toHaveAttribute(
      'title',
      expect.stringContaining('Menu Music'),
    )

    // Still hidden until all 3 done
    expect(screen.queryByText(/One Last Thing/i)).not.toBeInTheDocument()

    // Chapter 02 -> Photograph; Back at top-left completes it
    fireEvent.click(screen.getByRole('button', { name: /02.*Little Moments/i }))
    expect(screen.getByRole('button', { name: /Play music/i })).toHaveAttribute(
      'title',
      expect.stringContaining('Photograph'),
    )
    expect(screen.getByText('12 Polaroids')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Open Polaroid #01/i }))
    expect(screen.getByText(/#01 · 1 \/ 12/i)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Next photo/i }))
    expect(screen.getByText(/#02 · 2 \/ 12/i)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Close photo viewer/i }))
    expect(screen.queryByRole('button', { name: /Finish Gallery/i })).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Back to Menu/i }))

    expect(screen.queryByText(/One Last Thing/i)).not.toBeInTheDocument()

    // Chapter 03 -> Journey; Back at top-left completes all 3 -> Achievement Unlocked!
    fireEvent.click(screen.getByRole('button', { name: /03.*Our Little Story/i }))
    expect(screen.getByRole('button', { name: /Play music/i })).toHaveAttribute(
      'title',
      expect.stringContaining('Journey'),
    )
    fireEvent.click(screen.getByRole('button', { name: /1\. December 2025/i }))
    expect(screen.getByText('First connected through Discord.')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Back to Map/i }))
    expect(screen.queryByRole('button', { name: /Finish Story/i })).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Back to Menu/i }))

    // Achievement Unlocked modal appears & Chapter 04 becomes visible
    expect(screen.getByText('ACHIEVEMENT UNLOCKED')).toBeInTheDocument()
    expect(screen.getByText(/You’ve Found Everything!/i)).toBeInTheDocument()

    // Open Chapter 04 -> words i can never say to u; Back at top-left finishes Chapter 04 into Final Ending
    fireEvent.click(screen.getByRole('button', { name: /Open Chapter 04/i }))
    expect(screen.getByRole('button', { name: /Play music/i })).toHaveAttribute(
      'title',
      expect.stringContaining('words i can never say to u'),
    )
    expect(screen.getByText(/Aku harap kamu selalu bahagia/i)).toBeInTheDocument()
    expect(screen.getByText('I love you.')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Finish Chapter/i })).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Back to Menu/i }))

    // Final Ending + Replay
    expect(screen.getByText('Until the next little adventure...')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Replay/i }))
    expect(screen.getByLabelText('Left cute candle')).toBeInTheDocument()
  })

  it('shows late-birthday experience after 11 December 2026 WIB', () => {
    vi.setSystemTime(Date.parse('2026-12-12T02:00:00.000Z'))

    render(<App initialTimeOffsetMs={0} />)
    advanceCandleIntroAutoTransition()

    expect(screen.getByText(/Belated Birthday Note/i)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Open Your Delayed Gift/i }))
    expect(screen.getByLabelText(/Open birthday gift box/i)).toBeInTheDocument()
  })
})
