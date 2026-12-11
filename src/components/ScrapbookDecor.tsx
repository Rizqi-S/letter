import React from 'react'

export function WashiTape({
  color = 'pink',
  tilt = -4,
  className = '',
}: {
  color?: 'pink' | 'peach' | 'lavender' | 'cream'
  tilt?: number
  className?: string
}) {
  const palette: Record<string, string> = {
    pink: 'bg-[#F8C8D8]/80 border-[#e7acc0]/60',
    peach: 'bg-[#F5DCCB]/85 border-[#e2c2ad]/60',
    lavender: 'bg-[#DCCDEB]/85 border-[#c5b0dc]/60',
    cream: 'bg-[#FFF5F5]/90 border-[#ebd4d4]/70',
  }

  return (
    <span
      aria-hidden="true"
      style={{ transform: `rotate(${tilt}deg)` }}
      className={`pointer-events-none inline-block h-5 w-20 rounded-[2px] border border-dashed shadow-xs backdrop-blur-[1px] ${palette[color]} ${className}`}
    />
  )
}

export function DoodleHeart({
  className = 'w-5 h-5',
  fill = '#F8C8D8',
  stroke = '#A77B91',
}: {
  className?: string
  fill?: string
  stroke?: string
}) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path
        d="M16 27.2C15.5 27.2 4.8 19.9 4.8 11.7C4.8 7.9 7.8 5.1 11.2 5.1C13.5 5.1 15.2 6.4 16 8.1C16.8 6.4 18.5 5.1 20.8 5.1C24.2 5.1 27.2 7.9 27.2 11.7C27.2 19.9 16.5 27.2 16 27.2Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function DoodleSparkle({
  className = 'w-5 h-5',
  color = '#A77B91',
}: {
  className?: string
  color?: string
}) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className}>
      <path
        d="M14 2.5C14.7 9.2 18.8 13.3 25.5 14C18.8 14.7 14.7 18.8 14 25.5C13.3 18.8 9.2 14.7 2.5 14C9.2 13.3 13.3 9.2 14 2.5Z"
        fill="#FFF5F5"
        stroke={color}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function DoodleFlower({
  className = 'w-7 h-7',
  petalColor = '#F8C8D8',
  centerColor = '#F5DCCB',
}: {
  className?: string
  petalColor?: string
  centerColor?: string
}) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <circle cx="18" cy="8.5" r="5" fill={petalColor} stroke="#A77B91" strokeWidth="1.3" />
      <circle cx="27" cy="15" r="5" fill={petalColor} stroke="#A77B91" strokeWidth="1.3" />
      <circle cx="23.5" cy="25.5" r="5" fill={petalColor} stroke="#A77B91" strokeWidth="1.3" />
      <circle cx="12.5" cy="25.5" r="5" fill={petalColor} stroke="#A77B91" strokeWidth="1.3" />
      <circle cx="9" cy="15" r="5" fill={petalColor} stroke="#A77B91" strokeWidth="1.3" />
      <circle cx="18" cy="18" r="4.6" fill={centerColor} stroke="#A77B91" strokeWidth="1.3" />
    </svg>
  )
}

export function DoodleRibbon({ className = 'w-12 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 32" fill="none" aria-hidden="true" className={className}>
      <path
        d="M27 15C21 7 8 5 7 13C6 20 18 20 27 16Z"
        fill="#F8C8D8"
        stroke="#A77B91"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M29 15C35 7 48 5 49 13C50 20 38 20 29 16Z"
        fill="#F8C8D8"
        stroke="#A77B91"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M26 17L19 28L25 25L27.5 18" fill="#FFE4EC" stroke="#A77B91" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M30 17L37 28L31 25L28.5 18" fill="#FFE4EC" stroke="#A77B91" strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="28" cy="15.5" r="3.4" fill="#FFF5F5" stroke="#A77B91" strokeWidth="1.6" />
    </svg>
  )
}

export function DoodleCloud({ className = 'w-16 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 42" fill="none" aria-hidden="true" className={className}>
      <path
        d="M17 34H54C60.5 34 65 29.8 65 24C65 18.8 61.1 14.8 55.8 14.3C54 8.5 48.7 5 42.5 5C36 5 30.8 9.2 29.2 14.8C27.8 14.2 26.2 13.8 24.4 13.8C17.8 13.8 12.8 18.8 12.8 24.8C12.8 29.9 14.5 34 17 34Z"
        fill="#FFF5F5"
        fillOpacity="0.88"
        stroke="#DCCDEB"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function FloatingScrapbookBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      <div className="paper-grain absolute inset-0" />
      <DoodleCloud className="animate-float-slow absolute top-7 left-3 w-20 opacity-70" />
      <DoodleCloud className="animate-float-reverse absolute top-14 right-4 w-16 opacity-60" />
      <DoodleSparkle className="animate-sparkle absolute top-[18%] left-[12%] w-4 h-4 opacity-75" />
      <DoodleSparkle
        className="animate-sparkle absolute top-[26%] right-[10%] w-5 h-5 opacity-70"
        color="#c69bb1"
      />
      <DoodleHeart
        className="animate-float-reverse absolute bottom-[28%] left-[6%] w-5 h-5 opacity-65"
        fill="#FFE4EC"
      />
      <DoodleFlower
        className="animate-float-slow absolute bottom-[22%] right-[7%] w-7 h-7 opacity-65"
        petalColor="#DCCDEB"
      />
      <DoodleSparkle className="animate-sparkle absolute bottom-[12%] left-[18%] w-4 h-4 opacity-60" />
    </div>
  )
}

export function ChapterHeader({
  chapterNumber,
  title,
  subtitle,
  onBack,
  backLabel = 'Back to Menu',
  rightSlot,
}: {
  chapterNumber: string
  title: string
  subtitle?: string
  onBack: () => void
  backLabel?: string
  rightSlot?: React.ReactNode
}) {
  return (
    <header className="relative z-10 mb-5 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#F8C8D8] bg-[#FFFDFB]/90 px-4 py-2 text-sm font-medium text-[#5D4150] shadow-xs transition hover:bg-[#FFE4EC] active:scale-[0.98]"
        >
          <span aria-hidden="true" className="text-base leading-none">
            ←
          </span>
          <span>{backLabel}</span>
        </button>

        {rightSlot ? (
          rightSlot
        ) : (
          <span className="font-hand rounded-full border border-[#DCCDEB] bg-[#FFF5F5]/90 px-3 py-1 text-base font-semibold text-[#A77B91]">
            Chapter {chapterNumber}
          </span>
        )}
      </div>

      <div className="text-center">
        <p className="font-hand text-lg font-semibold tracking-wide text-[#A77B91]">
          Chapter {chapterNumber}
        </p>
        <h1 className="font-serif-title mt-0.5 text-2xl font-semibold text-[#4A3340] sm:text-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1 text-xs text-[#735465] sm:text-sm">{subtitle}</p>
        )}
      </div>
    </header>
  )
}
