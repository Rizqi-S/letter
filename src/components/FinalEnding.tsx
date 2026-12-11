import React, { useEffect } from 'react'
import { RotateCcw } from 'lucide-react'
import { DoodleSparkle } from './ScrapbookDecor'

interface FinalEndingProps {
  onGentleFadeOutMusic: () => void
  onReplay: () => void
}

interface PetalSpec {
  left: string
  duration: string
  delay: string
  size: number
  color: string
}

const PETALS: readonly PetalSpec[] = [
  { left: '6%', duration: '9.5s', delay: '0s', size: 16, color: '#F8C8D8' },
  { left: '16%', duration: '11.2s', delay: '1.2s', size: 14, color: '#FFE4EC' },
  { left: '26%', duration: '8.8s', delay: '2.5s', size: 18, color: '#F5DCCB' },
  { left: '38%', duration: '10.6s', delay: '0.6s', size: 15, color: '#F8C8D8' },
  { left: '49%', duration: '9.9s', delay: '3.1s', size: 17, color: '#DCCDEB' },
  { left: '61%', duration: '11.5s', delay: '1.8s', size: 14, color: '#FFE4EC' },
  { left: '72%', duration: '9.2s', delay: '0.4s', size: 16, color: '#F8C8D8' },
  { left: '83%', duration: '10.8s', delay: '2.2s', size: 15, color: '#F5DCCB' },
  { left: '92%', duration: '9.6s', delay: '1.1s', size: 14, color: '#FFE4EC' },
]

export const FinalEnding: React.FC<FinalEndingProps> = ({
  onGentleFadeOutMusic,
  onReplay,
}) => {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onGentleFadeOutMusic()
    }, 2800)
    return () => window.clearTimeout(timer)
  }, [onGentleFadeOutMusic])

  return (
    <section className="relative z-10 flex min-h-[86dvh] w-full max-w-[460px] flex-col items-center justify-center px-5 py-10 text-center">
      {/* Falling Flower Petals Layer */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        {PETALS.map((petal, idx) => (
          <svg
            key={idx}
            viewBox="0 0 24 24"
            style={{
              left: petal.left,
              width: petal.size,
              height: petal.size,
              animationDuration: petal.duration,
              animationDelay: petal.delay,
            }}
            className="animate-petal-fall absolute -top-8"
          >
            <path
              d="M12 2C16.5 6.2 19.5 11.4 17.5 16.5C15.8 20.8 12 22 12 22C12 22 8.2 20.8 6.5 16.5C4.5 11.4 7.5 6.2 12 2Z"
              fill={petal.color}
              fillOpacity="0.88"
            />
          </svg>
        ))}
      </div>

      {/* Glowing Centerpiece */}
      <div className="animate-paper-unfold relative z-10 flex flex-col items-center">
        <div className="relative mb-6 flex h-36 w-36 items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#F8C8D8]/60 blur-2xl"
          />
          <DoodleSparkle className="animate-sparkle absolute top-1 left-2 h-5 w-5" />
          <DoodleSparkle
            className="animate-sparkle absolute top-3 right-1 h-4 w-4"
            color="#D9829D"
          />
          <DoodleSparkle className="animate-sparkle absolute bottom-2 left-5 h-4 w-4" />

          {/* Glowing Heart */}
          <svg
            viewBox="0 0 64 64"
            className="animate-heart-glow relative h-24 w-24"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="endingHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFE4EC" />
                <stop offset="55%" stopColor="#F8C8D8" />
                <stop offset="100%" stopColor="#A77B91" />
              </linearGradient>
            </defs>
            <path
              d="M32 54.5C30.8 54.5 9.5 40 9.5 23.4C9.5 15.8 15.6 10.2 22.4 10.2C27 10.2 30.4 12.8 32 16.2C33.6 12.8 37 10.2 41.6 10.2C48.4 10.2 54.5 15.8 54.5 23.4C54.5 40 33.2 54.5 32 54.5Z"
              fill="url(#endingHeartGrad)"
              stroke="#A77B91"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <p className="font-hand text-2xl font-semibold text-[#A77B91]">
          Happy Birthday, Cyell ♡
        </p>

        <h1 className="font-serif-title mt-2 text-2xl font-semibold leading-snug text-[#4A3340] sm:text-3xl">
          Until the next little adventure...
        </h1>

        <p className="mt-3 max-w-[320px] text-xs leading-relaxed text-[#735465] sm:text-sm">
          Thank you for opening every page of this little world.
        </p>

        <button
          type="button"
          onClick={onReplay}
          className="mt-8 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-[#A77B91] bg-[#FFFDFB]/95 px-7 py-3 text-sm font-semibold text-[#4A3340] shadow-md transition hover:bg-[#FFE4EC] active:scale-[0.98]"
        >
          <RotateCcw className="h-4 w-4 text-[#A77B91]" aria-hidden="true" />
          <span>Replay</span>
        </button>
      </div>
    </section>
  )
}
