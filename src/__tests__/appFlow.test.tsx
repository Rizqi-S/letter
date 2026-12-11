import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../App'

describe('A Little World for Cyell - Full Journey Flow', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    window.scrollTo = vi.fn()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('shows live countdown on 10 December 2026 WIB and auto-transitions to gift box at 00:00 WIB', () => {
    // 2026-12-10 23:59:59.000 WIB
    const oneSecBefore = Date.parse('2026-12-10T16:59:59.000Z')
    vi.setSystemTime(oneSecBefore)

    render(<App initialTimeOffsetMs={0} />)

    fireEvent.click(screen.getByRole('button', { name: /continue/i }))

    expect(screen.getByText(/Counting down to 11 December 2026/i)).toBeInTheDocument()
    expect(screen.getByText('Hours')).toBeInTheDocument()
    expect(screen.getByText('Minutes')).toBeInTheDocument()
    expect(screen.getByText('Seconds')).toBeInTheDocument()
    expect(screen.getByText('Millis')).toBeInTheDocument()

    // Advance past 00:00:00 WIB
    act(() => {
      vi.advanceTimersByTime(1200)
    })

    expect(screen.getByLabelText(/Open birthday gift box/i)).toBeInTheDocument()
  })

  it('skips countdown directly to gift box on 11 December 2026 WIB and completes all chapters through ending', () => {
    // 2026-12-11 10:11:46 WIB
    vi.setSystemTime(Date.parse('2026-12-11T03:11:46.000Z'))

    render(<App initialTimeOffsetMs={0} />)

    // Stage 1: Candle Intro
    expect(screen.getByText(/somebody’s candles are fighting/i)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /continue/i }))

    // Stage 2: Skips Countdown -> Falling Gift Box directly
    const giftBtn = screen.getByLabelText(/Open birthday gift box/i)
    fireEvent.click(giftBtn)
    act(() => {
      vi.advanceTimersByTime(950)
    })

    // Stage 3: Music Box -> Tap starts music & transitions to Main Menu
    const musicBoxBtn = screen.getByRole('button', { name: /Play & Enter Cyell/i })
    fireEvent.click(musicBoxBtn)
    act(() => {
      vi.advanceTimersByTime(950)
    })

    // Stage 4: Main Menu with Chapter 04 locked
    expect(screen.getByText('Choose a Chapter')).toBeInTheDocument()
    expect(screen.getByLabelText(/Chapter 04 locked/i)).toBeInTheDocument()

    // Complete Chapter 01
    fireEvent.click(screen.getByRole('button', { name: /01.*A Letter for You/i }))
    fireEvent.click(screen.getByLabelText(/Open the pink birthday envelope/i))
    expect(screen.getByText('Happy birthday, Cyell.')).toBeInTheDocument()
    expect(screen.getByText(/Sampai akhirnya, pada 28 November 2026/i)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Finish Reading & Return to Menu/i }))

    // Complete Chapter 02
    fireEvent.click(screen.getByRole('button', { name: /02.*Little Moments/i }))
    expect(screen.getByText('12 Polaroids')).toBeInTheDocument()
    // Open lightbox and navigate to #02
    fireEvent.click(screen.getByRole('button', { name: /Open Polaroid #01/i }))
    expect(screen.getByText(/#01 · 1 \/ 12/i)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Next photo/i }))
    expect(screen.getByText(/#02 · 2 \/ 12/i)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Close photo viewer/i }))
    fireEvent.click(screen.getByRole('button', { name: /Finish Gallery & Return to Menu/i }))

    // Complete Chapter 03
    fireEvent.click(screen.getByRole('button', { name: /03.*Our Little Story/i }))
    fireEvent.click(screen.getByRole('button', { name: /1\. December 2025/i }))
    expect(screen.getByText('First connected through Discord.')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Next →/i }))
    expect(screen.getByText(/Cyell asked me to teach her how to play Fish It/i)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Back to Map/i }))
    fireEvent.click(screen.getByRole('button', { name: /Finish Story & Return to Menu/i }))

    // Honest music status: should NOT falsely claim "Playing on Spotify" without Spotify playback_update
    expect(screen.queryByText(/Playing on Spotify/i)).not.toBeInTheDocument()

    // Achievement Unlocked appears!
    expect(screen.getByText('ACHIEVEMENT UNLOCKED')).toBeInTheDocument()
    expect(screen.getByText(/You’ve Found Everything!/i)).toBeInTheDocument()

    // Open Chapter 04
    fireEvent.click(screen.getByRole('button', { name: /Open Chapter 04/i }))
    expect(screen.getByText(/Aku harap kamu selalu bahagia/i)).toBeInTheDocument()
    expect(screen.getByText('I love you.')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Finish Chapter/i }))

    // Final Ending + Replay
    expect(screen.getByText('Until the next little adventure...')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Replay/i }))
    expect(screen.getByText(/somebody’s candles are fighting/i)).toBeInTheDocument()
  })

  it('shows late-birthday experience after 11 December 2026 WIB', () => {
    // 2026-12-12 09:00 WIB
    vi.setSystemTime(Date.parse('2026-12-12T02:00:00.000Z'))

    render(<App initialTimeOffsetMs={0} />)
    fireEvent.click(screen.getByRole('button', { name: /continue/i }))

    expect(screen.getByText(/Belated Birthday Note/i)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Open Your Delayed Gift/i }))
    expect(screen.getByLabelText(/Open birthday gift box/i)).toBeInTheDocument()
  })
})
