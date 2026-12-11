import React from 'react'
import { FINAL_MESSAGE_PARAGRAPHS } from '../data/letters'
import {
  ChapterHeader,
  DoodleFlower,
  DoodleHeart,
  DoodleSparkle,
  WashiTape,
} from './ScrapbookDecor'

interface ChapterFourFinalProps {
  onBack: () => void
  onFinishChapter: () => void
}

export const ChapterFourFinal: React.FC<ChapterFourFinalProps> = ({
  onBack,
  onFinishChapter,
}) => {
  return (
    <section className="relative z-10 w-full max-w-[540px] px-4 pt-5 pb-32">
      <ChapterHeader
        chapterNumber="04"
        title="One Last Thing"
        subtitle="Just between the two of us"
        onBack={onBack}
      />

      <article className="animate-paper-unfold relative mx-auto mt-2">
        {/* Subtle glowing ambient light behind soft pink letter */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 rounded-[32px] bg-[#F8C8D8]/45 blur-xl"
        />

        <div className="relative rounded-[26px] border-2 border-[#F8C8D8] bg-gradient-to-b from-[#FFFDFB] via-[#FFF5F5] to-[#FFE4EC]/85 px-5 pt-10 pb-8 shadow-[0_14px_38px_-10px_rgba(167,123,145,0.34)] sm:px-8">
          <WashiTape color="pink" tilt={-4} className="absolute -top-2.5 left-8" />
          <WashiTape color="lavender" tilt={4} className="absolute -top-2.5 right-8" />

          <DoodleFlower className="animate-float-slow absolute top-5 right-5 h-8 w-8 opacity-85" />
          <DoodleSparkle className="animate-sparkle absolute top-7 left-5 h-4 w-4" />
          <DoodleHeart className="absolute right-6 bottom-7 h-6 w-6 opacity-80" />

          <p className="font-hand mb-5 text-xl font-semibold text-[#A77B91]">
            For my favorite person,
          </p>

          {/* Exact Final Message Content */}
          <div className="font-serif-letter space-y-4 text-[15px] leading-[1.88] text-[#4A3340] sm:text-base">
            {FINAL_MESSAGE_PARAGRAPHS.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === FINAL_MESSAGE_PARAGRAPHS.length - 1
                    ? 'pt-2 text-lg font-semibold italic text-[#735465]'
                    : ''
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 border-t border-[#F8C8D8]/60 pt-6 text-center">
            <button
              type="button"
              onClick={onFinishChapter}
              className="min-h-[48px] w-full rounded-full border-2 border-[#A77B91] bg-[#F8C8D8] px-6 py-3 text-sm font-semibold text-[#4A3340] shadow-sm transition hover:bg-[#FFE4EC] active:scale-[0.98]"
            >
              Finish Chapter ✨
            </button>
          </div>
        </div>
      </article>
    </section>
  )
}
