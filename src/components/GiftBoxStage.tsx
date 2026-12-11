import React, { useEffect, useRef, useState } from 'react'
import { DoodleHeart, DoodleRibbon, DoodleSparkle } from './ScrapbookDecor'

interface GiftBoxStageProps {
  onOpened: () => void
}

type BoxPhase = 'falling' | 'landed' | 'opening'

export const GiftBoxStage: React.FC<GiftBoxStageProps> = ({ onOpened }) => {
  const [phase, setPhase] = useState<BoxPhase>('falling')
  const [dropY, setDropY] = useState(-260)
  const [scaleXY, setScaleXY] = useState<[number, number]>([0.96, 1.04])
  const rafRef = useRef<number>(0)
  const openTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    let y = -240
    let vy = 0
    const gravity = 0.85
    const restitution = 0.44
    let settledFrames = 0
    let lastTime = performance.now()

    const step = (now: number) => {
      const dt = Math.min(2.2, (now - lastTime) / 16.67)
      lastTime = now

      vy += gravity * dt
      y += vy * dt

      if (y >= 0) {
        y = 0
        if (Math.abs(vy) > 2.2) {
          // Squash on impact proportional to downward velocity
          const squash = Math.min(0.24, Math.abs(vy) * 0.015)
          setScaleXY([1 + squash, 1 - squash])
          vy = -vy * restitution
          settledFrames = 0
        } else {
          vy = 0
          setScaleXY([1, 1])
          settledFrames += 1
        }
      } else {
        // Gentle vertical stretch during freefall
        const stretch = Math.min(0.08, Math.abs(vy) * 0.005)
        setScaleXY([1 - stretch * 0.5, 1 + stretch])
      }

      setDropY(y)

      if (settledFrames >= 4) {
        setPhase('landed')
        return
      }
      rafRef.current = window.requestAnimationFrame(step)
    }

    rafRef.current = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(rafRef.current)
  }, [])

  const handleTapBox = () => {
    if (phase === 'opening') return
    setPhase('opening')
    openTimerRef.current = window.setTimeout(() => {
      onOpened()
    }, 900)
  }

  return (
    <section className="relative z-10 flex min-h-[82dvh] w-full max-w-[440px] flex-col items-center justify-center px-4 py-8 text-center">
      <div className="mb-6">
        <p className="font-hand text-xl font-semibold text-[#A77B91]">
          Happy Birthday, Cyell! 🎀
        </p>
        <h1 className="font-serif-title mt-1 text-2xl font-semibold text-[#4A3340] sm:text-3xl">
          A little package just arrived
        </h1>
        <p className="mt-1.5 text-xs text-[#735465] sm:text-sm">
          {phase === 'opening'
            ? 'Opening your surprise...'
            : 'Tap the gift box to open it'}
        </p>
      </div>

      {/* 3D Perspective Gift Stage */}
      <div className="relative flex h-72 w-full items-center justify-center" style={{ perspective: '850px' }}>
        {/* Ground shadow scales with height */}
        <div
          aria-hidden="true"
          className="absolute bottom-6 h-5 w-44 rounded-full bg-[#A77B91]/25 blur-[3px] transition-transform duration-150"
          style={{
            transform: `scale(${Math.max(0.45, 1 + dropY / 380)})`,
            opacity: Math.max(0.2, 1 + dropY / 320),
          }}
        />

        {/* Burst sparkles when opening */}
        {phase === 'opening' && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <DoodleSparkle className="animate-sparkle absolute top-6 left-16 h-7 w-7" />
            <DoodleSparkle className="animate-sparkle absolute top-4 right-16 h-6 w-6" />
            <DoodleHeart className="animate-note-float absolute top-10 left-1/2 h-7 w-7 -translate-x-1/2" />
            <DoodleHeart className="animate-note-float absolute top-14 left-1/3 h-5 w-5" />
          </div>
        )}

        <button
          type="button"
          onClick={handleTapBox}
          aria-label="Open birthday gift box"
          style={{
            transform: `translateY(${dropY}px) scale(${scaleXY[0]}, ${scaleXY[1]})`,
            transformStyle: 'preserve-3d',
          }}
          className="group relative cursor-pointer focus:outline-none"
        >
          <div
            className={`relative flex flex-col items-center ${
              phase === 'landed' ? 'animate-wobble-box' : ''
            }`}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* 3D Lid */}
            <div
              className="relative z-20 flex flex-col items-center transition-all duration-700 ease-out"
              style={{
                transformOrigin: 'center bottom -18px',
                transform:
                  phase === 'opening'
                    ? 'translateY(-38px) rotateX(-118deg) rotateZ(-6deg)'
                    : 'rotateX(0deg)',
                opacity: phase === 'opening' ? 0.15 : 1,
              }}
            >
              <DoodleRibbon className="-mb-2 h-9 w-16 drop-shadow-xs" />
              <div className="relative h-10 w-48 rounded-xl border-2 border-[#A77B91] bg-[#FFE4EC] shadow-md">
                {/* Vertical ribbon band on lid */}
                <div className="mx-auto h-full w-8 border-x-2 border-[#A77B91]/55 bg-[#F8C8D8]" />
              </div>
            </div>

            {/* Inner glow revealed when lid opens */}
            <div
              aria-hidden="true"
              className={`absolute top-8 h-10 w-36 rounded-full bg-[#FFF5F5] blur-md transition-opacity duration-500 ${
                phase === 'opening' ? 'opacity-100' : 'opacity-0'
              }`}
            />

            {/* Gift Box Base */}
            <div className="relative z-10 -mt-1 h-32 w-44 rounded-b-2xl border-2 border-[#A77B91] bg-gradient-to-b from-[#FFF5F5] to-[#FFE4EC] shadow-xl transition-transform group-hover:scale-[1.02]">
              {/* Vertical ribbon stripe */}
              <div className="mx-auto h-full w-8 border-x-2 border-[#A77B91]/55 bg-[#F8C8D8]" />
              {/* Cute tag sticker */}
              <div className="font-hand absolute right-3 bottom-3 -rotate-6 rounded-lg border border-[#DCCDEB] bg-[#FFFDFB] px-2.5 py-0.5 text-sm font-semibold text-[#A77B91] shadow-xs">
                For Cyell ♡
              </div>
            </div>
          </div>
        </button>
      </div>

      {phase === 'landed' && (
        <button
          type="button"
          onClick={handleTapBox}
          className="font-hand mt-2 min-h-[44px] rounded-full border border-[#F8C8D8] bg-[#FFFDFB]/90 px-5 py-2 text-lg font-semibold text-[#A77B91] shadow-xs transition hover:bg-[#FFE4EC]"
        >
          Tap the box to unwrap 🎀
        </button>
      )}
    </section>
  )
}
