import React from 'react'
import { Sparkles, Trophy } from 'lucide-react'
import { DoodleFlower, DoodleHeart, DoodleSparkle } from './ScrapbookDecor'

interface AchievementModalProps {
  onOpenChapterFour: () => void
  onCloseToMenu: () => void
}

export const AchievementModal: React.FC<AchievementModalProps> = ({
  onOpenChapterFour,
  onCloseToMenu,
}) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="achievement-heading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#321f29]/55 p-4 backdrop-blur-xs"
    >
      <div className="scrapbook-shadow animate-paper-unfold relative w-full max-w-[390px] overflow-hidden rounded-[28px] border-2 border-[#A77B91] bg-gradient-to-b from-[#FFFDFB] via-[#FFF5F5] to-[#FFE4EC] px-6 pt-9 pb-7 text-center">
        {/* Celebratory Sparkles & Hearts */}
        <DoodleSparkle className="animate-sparkle absolute top-4 left-5 h-6 w-6" />
        <DoodleSparkle className="animate-sparkle absolute top-6 right-5 h-5 w-5" color="#D9829D" />
        <DoodleHeart className="animate-note-float absolute top-10 left-10 h-5 w-5" />
        <DoodleHeart
          className="animate-note-float absolute top-12 right-10 h-5 w-5"
          fill="#DCCDEB"
        />
        <DoodleFlower className="absolute -right-2 -bottom-2 h-12 w-12 opacity-65" />
        <DoodleFlower
          className="absolute -bottom-2 -left-2 h-12 w-12 opacity-65"
          petalColor="#DCCDEB"
        />

        {/* Trophy Badge */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#A77B91] bg-[#FFE4EC] text-[#A77B91] shadow-md">
          <Trophy className="h-8 w-8" aria-hidden="true" />
        </div>

        <p className="mt-4 text-xs font-bold tracking-[0.2em] text-[#A77B91] uppercase">
          ACHIEVEMENT UNLOCKED
        </p>

        <h2
          id="achievement-heading"
          className="font-serif-title mt-1.5 text-2xl font-semibold text-[#4A3340]"
        >
          “You’ve Found Everything!”
        </h2>

        <p className="mt-2.5 text-xs leading-relaxed text-[#5D4150] sm:text-sm">
          All three chapters of Cyell’s scrapbook are complete. One hidden final letter is now
          waiting for you.
        </p>

        <div className="mt-6 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onOpenChapterFour}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#A77B91] bg-[#F8C8D8] px-5 py-3 text-sm font-semibold text-[#4A3340] shadow-sm transition hover:bg-[#FFE4EC] active:scale-[0.98]"
          >
            <Sparkles className="h-4 w-4 text-[#A77B91]" aria-hidden="true" />
            <span>Open Chapter 04 · One Last Thing</span>
          </button>

          <button
            type="button"
            onClick={onCloseToMenu}
            className="min-h-[44px] w-full rounded-full border border-[#F8C8D8] bg-[#FFFDFB]/90 px-5 py-2 text-xs font-semibold text-[#735465] transition hover:bg-[#FFE4EC]"
          >
            See It Unlocked on Menu
          </button>
        </div>
      </div>
    </div>
  )
}
