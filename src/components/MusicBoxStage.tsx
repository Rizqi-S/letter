import React, { useEffect, useRef, useState } from 'react'
import { DoodleHeart, DoodleSparkle, WashiTape } from './ScrapbookDecor'

interface MusicBoxStageProps {
  onTapMusicBox: () => void
  onFinishTransition: () => void
}

export const MusicBoxStage: React.FC<MusicBoxStageProps> = ({
  onTapMusicBox,
  onFinishTransition,
}) => {
  const [activated, setActivated] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  const handleActivate = () => {
    if (activated) return
    // Start music playback AND music box animation simultaneously in the same user tap
    onTapMusicBox()
    setActivated(true)
    timerRef.current = window.setTimeout(() => {
      onFinishTransition()
    }, 900)
  }

  return (
    <section
      className={`relative z-10 flex min-h-[82dvh] w-full max-w-[440px] flex-col items-center justify-center px-4 py-8 text-center transition-all duration-700 ${
        activated ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
      }`}
    >
      <div className="scrapbook-shadow animate-paper-unfold relative w-full rounded-[28px] border-2 border-[#F8C8D8] bg-[#FFFDFB]/95 px-6 pt-10 pb-8">
        <WashiTape color="pink" tilt={-4} className="absolute -top-2.5 left-1/2 -translate-x-1/2" />
        <DoodleSparkle className="animate-sparkle absolute top-5 left-5 h-5 w-5" />
        <DoodleHeart className="animate-float-slow absolute top-5 right-5 h-5 w-5" />

        <p className="font-hand text-xl font-semibold text-[#A77B91]">
          Inside the box... ♪
        </p>
        <h1 className="font-serif-title mt-1 text-2xl font-semibold text-[#4A3340] sm:text-3xl">
          A Little Music Box
        </h1>
        <p className="mt-1.5 text-xs text-[#735465] sm:text-sm">
          {activated
            ? 'Winding up the melody and opening your scrapbook...'
            : 'Tap the music box to wind the key and begin'}
        </p>

        {/* Interactive Music Box */}
        <div className="relative mx-auto my-6 flex h-56 w-56 items-center justify-center">
          {/* Floating music notes */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
              activated ? 'opacity-100' : 'opacity-50'
            }`}
          >
            <span
              className="animate-note-float font-serif-title absolute top-6 left-10 text-2xl text-[#A77B91]"
              style={{ animationDelay: '0s' }}
            >
              ♪
            </span>
            <span
              className="animate-note-float font-serif-title absolute top-4 right-10 text-xl text-[#D9829D]"
              style={{ animationDelay: '0.6s' }}
            >
              ♫
            </span>
            <span
              className="animate-note-float font-serif-title absolute top-12 right-5 text-lg text-[#A77B91]"
              style={{ animationDelay: '1.2s' }}
            >
              ♡
            </span>
          </div>

          <button
            type="button"
            onClick={handleActivate}
            aria-label="Wind and play the music box"
            className="group relative flex flex-col items-center focus:outline-none"
          >
            <svg
              viewBox="0 0 180 170"
              className={`h-48 w-48 drop-shadow-md transition-transform duration-300 group-hover:scale-105 group-active:scale-95 ${
                activated ? 'scale-105' : ''
              }`}
              aria-hidden="true"
            >
              {/* Open Music Box Lid */}
              <path
                d="M36 52C36 32 52 20 90 20C128 20 144 32 144 52L138 72H42L36 52Z"
                fill="#FFE4EC"
                stroke="#A77B91"
                strokeWidth="2.6"
              />
              <path
                d="M48 48C48 36 62 29 90 29C118 29 132 36 132 48L128 64H52L48 48Z"
                fill="#FFF5F5"
              />
              {/* Mirror heart detail inside lid */}
              <path
                d="M90 55C89.5 55 81 49.4 81 43.4C81 40.5 83.2 38.4 85.9 38.4C87.7 38.4 89.2 39.4 90 40.9C90.8 39.4 92.3 38.4 94.1 38.4C96.8 38.4 99 40.5 99 43.4C99 49.4 90.5 55 90 55Z"
                fill="#F8C8D8"
                stroke="#A77B91"
                strokeWidth="1.5"
              />

              {/* Spinning center figurine / vinyl disc inside */}
              <g
                style={{
                  transformOrigin: '90px 76px',
                  animation: activated ? 'spinVinyl 1.4s linear infinite' : 'spinVinyl 8s linear infinite',
                }}
              >
                <ellipse cx="90" cy="76" rx="22" ry="7" fill="#DCCDEB" stroke="#A77B91" strokeWidth="1.8" />
                <path
                  d="M90 56V76"
                  stroke="#A77B91"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="90" cy="54" r="5" fill="#F8C8D8" stroke="#A77B91" strokeWidth="1.6" />
              </g>

              {/* Music Box Base */}
              <rect
                x="34"
                y="74"
                width="112"
                height="62"
                rx="16"
                fill="#FFFDFB"
                stroke="#A77B91"
                strokeWidth="2.6"
              />
              <rect
                x="42"
                y="84"
                width="96"
                height="42"
                rx="10"
                fill="#FFE4EC"
                stroke="#F8C8D8"
                strokeWidth="1.8"
              />
              {/* Cute latch */}
              <circle cx="90" cy="84" r="5" fill="#F5DCCB" stroke="#A77B91" strokeWidth="1.8" />

              {/* Wind-up key on the right side */}
              <g
                style={{
                  transformOrigin: '146px 104px',
                  transform: activated ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.8s ease-out',
                }}
              >
                <path d="M146 104H162" stroke="#A77B91" strokeWidth="3" strokeLinecap="round" />
                <circle cx="166" cy="98" r="5.5" fill="#F5DCCB" stroke="#A77B91" strokeWidth="2" />
                <circle cx="166" cy="110" r="5.5" fill="#F5DCCB" stroke="#A77B91" strokeWidth="2" />
              </g>

              {/* Little scalloped feet */}
              <circle cx="52" cy="139" r="5" fill="#F5DCCB" stroke="#A77B91" strokeWidth="2" />
              <circle cx="128" cy="139" r="5" fill="#F5DCCB" stroke="#A77B91" strokeWidth="2" />
            </svg>
          </button>
        </div>

        <button
          type="button"
          onClick={handleActivate}
          disabled={activated}
          className="min-h-[48px] w-full rounded-full border-2 border-[#A77B91] bg-[#FFE4EC] px-6 py-3 text-sm font-semibold text-[#4A3340] shadow-sm transition hover:bg-[#F8C8D8] active:scale-[0.98] disabled:opacity-70"
        >
          {activated ? 'Opening Chapters...' : 'Play & Enter Cyell’s World ♪'}
        </button>

        <p className="mt-3 text-[11px] leading-relaxed text-[#8C6A7B]">
          Starts the official Spotify soundtrack when permitted by your browser.
        </p>
      </div>
    </section>
  )
}
