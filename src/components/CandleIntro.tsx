import React, { useEffect, useState } from 'react'
import { DoodleHeart, DoodleSparkle } from './ScrapbookDecor'

type GagPhase = 'idle' | 'aim' | 'blow' | 'angry' | 'reignite' | 'settled'

interface GagRound {
  angryBubble: string
  rightBubble: string
  leftMood: 'shocked' | 'furious' | 'pouty'
  rightMood: 'smug' | 'blep' | 'giggle'
}

const GAG_ROUNDS: readonly GagRound[] = [
  {
    angryBubble: 'WEH?!',
    rightBubble: 'hehe~',
    leftMood: 'shocked',
    rightMood: 'smug',
  },
  {
    angryBubble: 'HEH?! STOP!!',
    rightBubble: 'blep :p',
    leftMood: 'furious',
    rightMood: 'blep',
  },
  {
    angryBubble: 'IH JAHIL BANGET!!',
    rightBubble: 'ups hehe',
    leftMood: 'pouty',
    rightMood: 'giggle',
  },
]

interface CandleIntroProps {
  onComplete: () => void
}

export const CandleIntro: React.FC<CandleIntroProps> = ({ onComplete }) => {
  const [roundIndex, setRoundIndex] = useState(0)
  const [phase, setPhase] = useState<GagPhase>('idle')
  const [cycleSeed, setCycleSeed] = useState(0)

  useEffect(() => {
    if (phase === 'settled') return

    const durations: Record<Exclude<GagPhase, 'settled'>, number> = {
      idle: 950,
      aim: 500,
      blow: 650,
      angry: 1550,
      reignite: 850,
    }

    const timer = window.setTimeout(() => {
      if (phase === 'idle') setPhase('aim')
      else if (phase === 'aim') setPhase('blow')
      else if (phase === 'blow') setPhase('angry')
      else if (phase === 'angry') setPhase('reignite')
      else if (phase === 'reignite') {
        if (roundIndex + 1 < GAG_ROUNDS.length) {
          setRoundIndex((r) => r + 1)
          setPhase('idle')
        } else {
          setPhase('settled')
        }
      }
    }, durations[phase])

    return () => window.clearTimeout(timer)
  }, [phase, roundIndex, cycleSeed])

  const currentRound = GAG_ROUNDS[roundIndex]
  const leftLit = phase === 'idle' || phase === 'aim' || phase === 'reignite' || phase === 'settled'
  const showWind = phase === 'blow'
  const showSmoke = phase === 'blow' || phase === 'angry'
  const showAngry = phase === 'angry'
  const showRightTease = phase === 'angry'

  const handleReplay = () => {
    setRoundIndex(0)
    setPhase('idle')
    setCycleSeed((s) => s + 1)
  }

  return (
    <section className="relative z-10 flex min-h-[82dvh] w-full max-w-[460px] flex-col items-center justify-center px-4 py-8">
      <div className="mb-5 text-center">
        <span className="font-hand inline-block rounded-full border border-[#F8C8D8] bg-[#FFF5F5]/90 px-4 py-1 text-lg font-semibold text-[#A77B91] shadow-xs">
          A Little World for Cyell
        </span>
        <h1 className="font-serif-title mt-3 text-2xl font-semibold text-[#4A3340] sm:text-3xl">
          Wait... somebody’s candles are fighting!
        </h1>
        <p className="mt-1 text-xs text-[#735465] sm:text-sm">
          {phase === 'settled'
            ? 'Okay, peace has been restored ✨'
            : 'Watch these two little candles on the shelf...'}
        </p>
      </div>

      {/* Candle Stage Card */}
      <div className="scrapbook-shadow relative w-full rounded-[28px] border-2 border-[#F8C8D8]/80 bg-[#FFFDFB]/90 px-5 pt-12 pb-8 backdrop-blur-xs">
        {/* Corner decorative doodles */}
        <DoodleSparkle className="animate-sparkle absolute top-4 left-5 h-5 w-5" />
        <DoodleHeart className="animate-float-slow absolute top-4 right-5 h-5 w-5" />

        {/* Speech Bubbles Area */}
        <div className="relative mx-auto flex h-12 max-w-[300px] items-center justify-between px-2">
          <div className="flex w-1/2 justify-center">
            {showAngry && (
              <div
                key={`left-bubble-${roundIndex}`}
                className="animate-paper-unfold relative whitespace-nowrap rounded-2xl border-2 border-[#A77B91] bg-[#FFE4EC] px-3 py-1 text-xs font-bold tracking-wide text-[#4A3340] shadow-sm sm:text-sm"
              >
                {currentRound.angryBubble}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-2 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-[#A77B91] bg-[#FFE4EC]"
                />
              </div>
            )}
            {phase === 'reignite' && (
              <span className="font-hand text-base font-bold text-[#A77B91]">*pop!* ✨</span>
            )}
          </div>

          <div className="flex w-1/2 justify-center">
            {showRightTease && (
              <div
                key={`right-bubble-${roundIndex}`}
                className="animate-paper-unfold font-hand relative rounded-2xl border border-[#DCCDEB] bg-[#F5F0FA] px-3 py-0.5 text-base font-semibold text-[#735465] shadow-xs"
              >
                {currentRound.rightBubble}
              </div>
            )}
          </div>
        </div>

        {/* Two Candles on a Shelf */}
        <div className="relative mx-auto mt-2 flex max-w-[300px] items-end justify-around px-4 pt-4">
          {/* Wind Gust Overlay */}
          {showWind && (
            <div
              key={`wind-${roundIndex}`}
              className="animate-wind-gust pointer-events-none absolute top-4 left-[44%] z-20"
            >
              <svg viewBox="0 0 96 48" className="h-12 w-24" fill="none" aria-hidden="true">
                <path
                  d="M84 18C66 15 48 18 24 19C14 19 8 15 10 10C12 5 20 6 22 11"
                  stroke="#A77B91"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeOpacity="0.7"
                />
                <path
                  d="M86 28C64 26 42 29 18 30C9 30 5 35 8 39C11 43 18 41 19 36"
                  stroke="#F8C8D8"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="32" cy="12" r="3" fill="#FFE4EC" />
                <circle cx="14" cy="24" r="2.5" fill="#DCCDEB" />
              </svg>
            </div>
          )}

          {/* LEFT CANDLE */}
          <div
            className="relative flex flex-col items-center transition-transform duration-300 ease-out"
            style={{
              transformOrigin: 'center bottom',
              transform:
                phase === 'blow'
                  ? 'translateX(-6px) rotate(-8deg) scale(1.07, 0.91)'
                  : phase === 'angry'
                    ? 'translateY(-3px) scale(0.95, 1.06)'
                    : phase === 'reignite'
                      ? 'scale(1.06, 0.94)'
                      : 'scale(1)',
            }}
          >
            {/* Flame or Smoke */}
            <div className="relative mb-0.5 flex h-12 w-10 items-end justify-center">
              {leftLit ? (
                <svg viewBox="0 0 40 52" className="animate-flame h-12 w-10" aria-hidden="true">
                  <ellipse cx="20" cy="26" rx="14" ry="18" fill="#FFE4EC" fillOpacity="0.6" />
                  <path
                    d="M20 5C20 5 31 19 31 29C31 35.8 26.1 41 20 41C13.9 41 9 35.8 9 29C9 19 20 5 20 5Z"
                    fill="#FFBA7A"
                  />
                  <path
                    d="M20 15C20 15 26 23.5 26 29.5C26 33.4 23.3 36.5 20 36.5C16.7 36.5 14 33.4 14 29.5C14 23.5 20 15 20 15Z"
                    fill="#FFF4C8"
                  />
                </svg>
              ) : (
                showSmoke && (
                  <svg
                    key={`smoke-${roundIndex}`}
                    viewBox="0 0 36 48"
                    className="animate-smoke-puff h-11 w-9"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M18 42C14 34 22 28 17 20C13 14 20 8 16 3"
                      stroke="#A77B91"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeOpacity="0.55"
                    />
                    <circle cx="15" cy="12" r="3" fill="#DCCDEB" fillOpacity="0.7" />
                  </svg>
                )
              )}
              {phase === 'reignite' && (
                <DoodleSparkle className="animate-sparkle absolute -top-1 -right-2 h-5 w-5" />
              )}
            </div>

            {/* Candle Body */}
            <svg viewBox="0 0 88 122" className="h-28 w-20 sm:h-32 sm:w-24" aria-label="Left cute candle">
              {/* Wick */}
              <path d="M44 2V13" stroke="#5D4150" strokeWidth="3.2" strokeLinecap="round" />
              {/* Wax body */}
              <rect
                x="14"
                y="12"
                width="60"
                height="104"
                rx="18"
                fill="#FFE4EC"
                stroke="#A77B91"
                strokeWidth="2.5"
              />
              {/* Melted wax drip */}
              <path
                d="M16 26C16 17 22 12 31 12H57C66 12 72 17 72 26V31C67 31 65 39 60 39C55 39 54 29 48 29C42 29 41 42 35 42C29 42 29 31 23 31C19 31 16 29 16 26Z"
                fill="#FFF5F5"
              />
              {/* Blush */}
              <ellipse cx="27" cy="68" rx="6" ry="3.6" fill="#F8C8D8" />
              <ellipse cx="61" cy="68" rx="6" ry="3.6" fill="#F8C8D8" />

              {/* Facial Expressions */}
              {phase === 'angry' ? (
                <>
                  {/* Anger mark */}
                  <path
                    d="M64 36L67 41L72 38M67 41L64 46"
                    stroke="#D96B8A"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  {currentRound.leftMood === 'shocked' && (
                    <>
                      <circle cx="34" cy="56" r="4.5" fill="#FFFDFB" stroke="#4A3340" strokeWidth="2" />
                      <circle cx="34" cy="56" r="1.8" fill="#4A3340" />
                      <circle cx="54" cy="56" r="4.5" fill="#FFFDFB" stroke="#4A3340" strokeWidth="2" />
                      <circle cx="54" cy="56" r="1.8" fill="#4A3340" />
                      <path d="M29 47L38 50" stroke="#4A3340" strokeWidth="2.4" strokeLinecap="round" />
                      <path d="M59 47L50 50" stroke="#4A3340" strokeWidth="2.4" strokeLinecap="round" />
                      <ellipse cx="44" cy="70" rx="4.5" ry="5.5" fill="#A77B91" />
                    </>
                  )}
                  {currentRound.leftMood === 'furious' && (
                    <>
                      <path d="M29 52L38 56L29 60" stroke="#4A3340" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                      <path d="M59 52L50 56L59 60" stroke="#4A3340" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                      <path d="M36 72C39 67 49 67 52 72" stroke="#4A3340" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                    </>
                  )}
                  {currentRound.leftMood === 'pouty' && (
                    <>
                      <path d="M29 50L38 53" stroke="#4A3340" strokeWidth="2.4" strokeLinecap="round" />
                      <path d="M59 50L50 53" stroke="#4A3340" strokeWidth="2.4" strokeLinecap="round" />
                      <circle cx="34" cy="57" r="3" fill="#4A3340" />
                      <circle cx="54" cy="57" r="3" fill="#4A3340" />
                      <path d="M37 70C40 66 48 66 51 70" stroke="#4A3340" strokeWidth="2.4" strokeLinecap="round" fill="none" />
                    </>
                  )}
                </>
              ) : phase === 'blow' ? (
                <>
                  <path d="M30 56L37 56" stroke="#4A3340" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M51 56L58 56" stroke="#4A3340" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="44" cy="68" r="3.5" fill="#4A3340" />
                </>
              ) : (
                <>
                  {/* Cute happy face */}
                  <circle cx="34" cy="57" r="3.4" fill="#4A3340" />
                  <circle cx="54" cy="57" r="3.4" fill="#4A3340" />
                  <circle cx="35.2" cy="55.6" r="1.1" fill="#FFFDFB" />
                  <circle cx="55.2" cy="55.6" r="1.1" fill="#FFFDFB" />
                  <path
                    d="M38 66C41 70 47 70 50 66"
                    stroke="#4A3340"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    fill="none"
                  />
                </>
              )}
            </svg>
          </div>

          {/* RIGHT CANDLE */}
          <div
            className="relative flex flex-col items-center transition-transform duration-300 ease-out"
            style={{
              transformOrigin: 'center bottom',
              transform:
                phase === 'aim'
                  ? 'translateX(-4px) rotate(-6deg) scale(0.94, 1.06)'
                  : phase === 'blow'
                    ? 'translateX(-12px) rotate(-11deg) scale(1.1, 0.92)'
                    : phase === 'angry'
                      ? 'translateY(-4px) scale(1.03, 0.97)'
                      : 'scale(1)',
            }}
          >
            {/* Flame */}
            <div className="relative mb-0.5 flex h-12 w-10 items-end justify-center">
              <svg viewBox="0 0 40 52" className="animate-flame h-12 w-10" aria-hidden="true">
                <ellipse cx="20" cy="26" rx="14" ry="18" fill="#DCCDEB" fillOpacity="0.55" />
                <path
                  d="M20 5C20 5 31 19 31 29C31 35.8 26.1 41 20 41C13.9 41 9 35.8 9 29C9 19 20 5 20 5Z"
                  fill="#FFBA7A"
                />
                <path
                  d="M20 15C20 15 26 23.5 26 29.5C26 33.4 23.3 36.5 20 36.5C16.7 36.5 14 33.4 14 29.5C14 23.5 20 15 20 15Z"
                  fill="#FFF4C8"
                />
              </svg>
            </div>

            {/* Candle Body */}
            <svg viewBox="0 0 88 122" className="h-28 w-20 sm:h-32 sm:w-24" aria-label="Right mischievous candle">
              <path d="M44 2V13" stroke="#5D4150" strokeWidth="3.2" strokeLinecap="round" />
              <rect
                x="14"
                y="12"
                width="60"
                height="104"
                rx="18"
                fill="#DCCDEB"
                stroke="#A77B91"
                strokeWidth="2.5"
              />
              <path
                d="M16 26C16 17 22 12 31 12H57C66 12 72 17 72 26V31C67 31 64 38 59 38C54 38 53 28 47 28C41 28 40 40 34 40C28 40 28 31 22 31C18 31 16 29 16 26Z"
                fill="#FFF5F5"
              />
              <ellipse cx="27" cy="68" rx="6" ry="3.6" fill="#F8C8D8" />
              <ellipse cx="61" cy="68" rx="6" ry="3.6" fill="#F8C8D8" />

              {phase === 'aim' || phase === 'blow' ? (
                <>
                  {/* Puffed cheeks blowing */}
                  <circle cx="33" cy="56" r="3.1" fill="#4A3340" />
                  <circle cx="53" cy="56" r="3.1" fill="#4A3340" />
                  <circle cx="24" cy="66" r="6" fill="#F5DCCB" stroke="#A77B91" strokeWidth="1.5" />
                  <circle cx="35" cy="67" r="3.2" fill="#4A3340" />
                </>
              ) : phase === 'angry' ? (
                <>
                  {/* Mischievous expressions */}
                  {currentRound.rightMood === 'smug' && (
                    <>
                      <path d="M29 56C32 53 36 53 39 56" stroke="#4A3340" strokeWidth="2.4" strokeLinecap="round" fill="none" />
                      <path d="M49 56C52 53 56 53 59 56" stroke="#4A3340" strokeWidth="2.4" strokeLinecap="round" fill="none" />
                      <path d="M37 66C41 71 49 69 52 64" stroke="#4A3340" strokeWidth="2.4" strokeLinecap="round" fill="none" />
                    </>
                  )}
                  {currentRound.rightMood === 'blep' && (
                    <>
                      <path d="M29 56L37 56" stroke="#4A3340" strokeWidth="2.4" strokeLinecap="round" />
                      <circle cx="54" cy="56" r="3.2" fill="#4A3340" />
                      <path d="M38 65H50" stroke="#4A3340" strokeWidth="2.2" strokeLinecap="round" />
                      <path d="M41 65V72C41 74.5 47 74.5 47 72V65Z" fill="#F8C8D8" stroke="#A77B91" strokeWidth="1.4" />
                    </>
                  )}
                  {currentRound.rightMood === 'giggle' && (
                    <>
                      <path d="M29 57C31 53 36 53 38 57" stroke="#4A3340" strokeWidth="2.4" strokeLinecap="round" fill="none" />
                      <path d="M50 57C52 53 57 53 59 57" stroke="#4A3340" strokeWidth="2.4" strokeLinecap="round" fill="none" />
                      <path d="M39 66C41 72 47 72 49 66Z" fill="#F8C8D8" stroke="#4A3340" strokeWidth="2" />
                    </>
                  )}
                </>
              ) : (
                <>
                  <circle cx="34" cy="57" r="3.4" fill="#4A3340" />
                  <circle cx="54" cy="57" r="3.4" fill="#4A3340" />
                  <circle cx="35.2" cy="55.6" r="1.1" fill="#FFFDFB" />
                  <circle cx="55.2" cy="55.6" r="1.1" fill="#FFFDFB" />
                  <path
                    d="M38 66C41 70 47 70 50 66"
                    stroke="#4A3340"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    fill="none"
                  />
                </>
              )}
            </svg>
          </div>
        </div>

        {/* Cute Pastel Shelf */}
        <div className="relative mx-auto max-w-[320px]">
          <div className="h-4 w-full rounded-full border-2 border-[#d9b6a3] bg-[#F5DCCB] shadow-md" />
          <div className="mx-6 flex justify-between">
            <div className="h-3 w-4 rounded-b-lg border-x-2 border-b-2 border-[#d9b6a3] bg-[#edd0be]" />
            <div className="h-3 w-4 rounded-b-lg border-x-2 border-b-2 border-[#d9b6a3] bg-[#edd0be]" />
          </div>
        </div>

        {/* Progress dots for the 3 gag rounds */}
        <div className="mt-5 flex items-center justify-center gap-2" aria-label="Candle gag progress">
          {GAG_ROUNDS.map((_, i) => (
            <span
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                phase === 'settled' || i < roundIndex
                  ? 'w-5 bg-[#A77B91]'
                  : i === roundIndex
                    ? 'w-5 bg-[#F8C8D8]'
                    : 'w-2 bg-[#FFE4EC]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={onComplete}
          className={`min-h-[48px] rounded-full px-7 py-3 text-sm font-semibold shadow-md transition active:scale-[0.97] ${
            phase === 'settled'
              ? 'animate-bounce border-2 border-[#A77B91] bg-[#F8C8D8] text-[#4A3340]'
              : 'border border-[#F8C8D8] bg-[#FFFDFB]/95 text-[#5D4150] hover:bg-[#FFE4EC]'
          }`}
        >
          {phase === 'settled' ? 'Open Birthday Surprise ✨' : 'Continue →'}
        </button>

        {phase === 'settled' && (
          <button
            type="button"
            onClick={handleReplay}
            className="font-hand min-h-[40px] px-3 text-lg text-[#A77B91] underline decoration-dotted underline-offset-4 hover:text-[#4A3340]"
          >
            Watch them fight again
          </button>
        )}
      </div>
    </section>
  )
}
