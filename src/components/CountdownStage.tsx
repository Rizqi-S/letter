import React, { useEffect, useState } from 'react'
import {
  BirthdayPhase,
  getBirthdayPhase,
  getCountdownToBirthday,
  pad2,
  pad3,
} from '../utils/jakartaTime'
import { DoodleFlower, DoodleHeart, DoodleSparkle, WashiTape } from './ScrapbookDecor'

interface CountdownStageProps {
  timeOffsetMs: number
  onReadyForGift: () => void
}

export const CountdownStage: React.FC<CountdownStageProps> = ({
  timeOffsetMs,
  onReadyForGift,
}) => {
  const [nowMs, setNowMs] = useState(() => Date.now() + timeOffsetMs)
  const phase: BirthdayPhase = getBirthdayPhase(nowMs)

  useEffect(() => {
    if (phase === 'birthday_day') {
      onReadyForGift()
      return
    }

    if (phase === 'late_birthday') {
      return
    }

    let frameId = 0
    const tick = () => {
      const current = Date.now() + timeOffsetMs
      setNowMs(current)
      const nextPhase = getBirthdayPhase(current)
      if (nextPhase === 'birthday_day') {
        onReadyForGift()
        return
      }
      frameId = window.requestAnimationFrame(tick)
    }

    frameId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frameId)
  }, [phase, timeOffsetMs, onReadyForGift])

  if (phase === 'late_birthday') {
    return (
      <section className="relative z-10 flex min-h-[80dvh] w-full max-w-[440px] flex-col items-center justify-center px-4 py-8">
        <div className="scrapbook-shadow animate-paper-unfold relative w-full rounded-[28px] border-2 border-[#F8C8D8] bg-[#FFFDFB]/95 px-6 pt-10 pb-8 text-center">
          <WashiTape color="pink" tilt={-4} className="absolute -top-2.5 left-1/2 -translate-x-1/2" />
          <DoodleFlower className="mx-auto mb-3 h-11 w-11" />

          <p className="font-hand text-xl font-semibold text-[#A77B91]">
            Belated Birthday Note ✨
          </p>
          <h1 className="font-serif-title mt-1 text-2xl font-semibold text-[#4A3340]">
            Even after 11 December...
          </h1>
          <p className="font-serif-letter mt-3 text-sm leading-relaxed text-[#5D4150]">
            Calendar days keep moving, tapi dunia kecil ini tetap menunggu kamu membukanya.
            Whenever you open this, your birthday surprise is still right here waiting for you.
          </p>

          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-[#A77B91]">
            <DoodleHeart className="h-4 w-4" />
            <span>Made with love for Cyell</span>
            <DoodleHeart className="h-4 w-4" />
          </div>

          <button
            type="button"
            onClick={onReadyForGift}
            className="mt-6 min-h-[48px] w-full rounded-full border-2 border-[#A77B91] bg-[#FFE4EC] px-6 py-3 text-sm font-semibold text-[#4A3340] shadow-sm transition hover:bg-[#F8C8D8] active:scale-[0.98]"
          >
            Open Your Delayed Gift 🎁
          </button>
        </div>
      </section>
    )
  }

  const countdown = getCountdownToBirthday(nowMs)

  return (
    <section className="relative z-10 flex min-h-[80dvh] w-full max-w-[460px] flex-col items-center justify-center px-4 py-8">
      <div className="scrapbook-shadow animate-paper-unfold relative w-full rounded-[28px] border-2 border-[#F8C8D8] bg-[#FFFDFB]/95 px-5 pt-10 pb-8 text-center">
        <WashiTape color="lavender" tilt={-3} className="absolute -top-2.5 left-1/2 -translate-x-1/2" />
        <DoodleSparkle className="animate-sparkle absolute top-5 left-5 h-5 w-5" />
        <DoodleHeart className="animate-float-slow absolute top-5 right-5 h-5 w-5" />

        <p className="font-hand text-xl font-semibold text-[#A77B91]">
          Counting down to 11 December 2026 · 00:00 WIB
        </p>
        <h1 className="font-serif-title mt-1 text-2xl font-semibold text-[#4A3340] sm:text-3xl">
          Almost Your Special Day, Cyell
        </h1>
        <p className="mt-1.5 text-xs text-[#735465] sm:text-sm">
          Stay right here — the gift box unlocks the moment midnight arrives in Jakarta.
        </p>

        {phase === 'pre_countdown' && countdown.days > 0 && (
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#F8C8D8] bg-[#FFF5F5] px-4 py-1 text-xs font-semibold text-[#A77B91]">
            <span>{countdown.days}</span>
            <span>{countdown.days === 1 ? 'Day' : 'Days'} Remaining</span>
          </div>
        )}

        {/* Live Hours : Minutes : Seconds . Milliseconds */}
        <div
          aria-live="off"
          aria-label="Birthday countdown timer in Asia Jakarta time"
          className="mt-6 grid grid-cols-4 gap-2 sm:gap-3"
        >
          <TimeTile label="Hours" value={pad2(countdown.hours)} accent="bg-[#FFE4EC]" />
          <TimeTile label="Minutes" value={pad2(countdown.minutes)} accent="bg-[#F5DCCB]/75" />
          <TimeTile label="Seconds" value={pad2(countdown.seconds)} accent="bg-[#DCCDEB]/75" />
          <TimeTile label="Millis" value={pad3(countdown.milliseconds)} accent="bg-[#FFF5F5]" />
        </div>

        <p className="font-hand mt-5 text-lg text-[#A77B91]">
          Asia/Jakarta (WIB · UTC+7)
        </p>
      </div>
    </section>
  )
}

function TimeTile({
  label,
  value,
  accent,
}: {
  label: string
  value: string
  accent: string
}) {
  return (
    <div className={`rounded-2xl border border-[#F8C8D8] px-2 py-3 shadow-xs ${accent}`}>
      <div className="font-serif-title text-2xl font-bold tabular-nums text-[#4A3340] sm:text-3xl">
        {value}
      </div>
      <div className="mt-1 text-[11px] font-medium tracking-wider text-[#735465] uppercase">
        {label}
      </div>
    </div>
  )
}
