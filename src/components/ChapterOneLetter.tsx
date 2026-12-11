import React, { useState } from 'react'
import { BIRTHDAY_LETTER_CLOSING, BIRTHDAY_LETTER_PARAGRAPHS } from '../data/letters'
import {
  ChapterHeader,
  DoodleFlower,
  DoodleHeart,
  DoodleSparkle,
  WashiTape,
} from './ScrapbookDecor'

interface ChapterOneLetterProps {
  onBack: () => void
  onFinishChapter: () => void
}

export const ChapterOneLetter: React.FC<ChapterOneLetterProps> = ({
  onBack,
  onFinishChapter,
}) => {
  const [envelopeOpen, setEnvelopeOpen] = useState(false)

  return (
    <section className="relative z-10 w-full max-w-[540px] px-4 pt-5 pb-32">
      <ChapterHeader
        chapterNumber="01"
        title="A Letter for You"
        subtitle="Written for Cyell · 11 December 2026"
        onBack={onBack}
      />

      {!envelopeOpen ? (
        /* Pink Envelope Opening Animation Trigger */
        <div className="animate-paper-unfold mt-6 flex flex-col items-center text-center">
          <button
            type="button"
            onClick={() => setEnvelopeOpen(true)}
            aria-label="Open the pink birthday envelope"
            className="group relative w-full max-w-[360px] cursor-pointer focus:outline-none"
          >
            <div className="scrapbook-shadow relative overflow-hidden rounded-[26px] border-2 border-[#A77B91]/60 bg-gradient-to-b from-[#FFE4EC] to-[#F8C8D8] px-6 pt-16 pb-10 transition duration-300 group-hover:-translate-y-1">
              {/* Envelope Top Triangular Flap */}
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 left-0 h-28 bg-[#FFF5F5]/65"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 92%)',
                }}
              />
              {/* Heart Wax Seal */}
              <div className="relative z-10 mx-auto -mt-4 mb-5 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#A77B91] bg-[#FFF5F5] shadow-md transition-transform group-hover:scale-110">
                <DoodleHeart className="h-7 w-7" fill="#F8C8D8" stroke="#A77B91" />
              </div>

              <p className="font-hand text-2xl font-bold text-[#4A3340]">
                To: Cyell ♡
              </p>
              <p className="mt-1 text-xs font-medium text-[#5D4150]">
                Tap the heart seal to open this letter
              </p>

              <DoodleFlower className="absolute bottom-3 left-4 h-7 w-7 opacity-85" />
              <DoodleSparkle className="animate-sparkle absolute right-5 bottom-4 h-5 w-5" />
            </div>
          </button>
        </div>
      ) : (
        /* Cream Paper Letter View */
        <article className="animate-paper-unfold relative mx-auto mt-2">
          {/* Decorative Pink Envelope Pocket Behind Letter */}
          <div
            aria-hidden="true"
            className="mx-auto -mb-5 h-10 w-[92%] rounded-t-2xl border-2 border-b-0 border-[#F8C8D8] bg-[#FFE4EC]"
          />

          <div className="letter-paper relative rounded-[24px] border-2 border-[#F8C8D8] px-5 pt-10 pb-8 sm:px-8">
            <WashiTape color="pink" tilt={-5} className="absolute -top-3 left-6" />
            <WashiTape color="peach" tilt={4} className="absolute -top-3 right-6" />

            <DoodleFlower className="absolute top-5 right-5 h-8 w-8 opacity-80" />
            <DoodleHeart className="absolute bottom-6 right-6 h-6 w-6 opacity-75" />

            <p className="font-hand mb-5 text-xl font-semibold text-[#A77B91]">
              11 December 2026 · Dear Cyell,
            </p>

            {/* Exact Supplied Birthday Letter Content */}
            <div className="font-serif-letter space-y-4 text-[15px] leading-[1.85] text-[#4A3340] sm:text-base">
              {BIRTHDAY_LETTER_PARAGRAPHS.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}

              <p className="pt-2 font-medium italic text-[#5D4150]">
                {BIRTHDAY_LETTER_CLOSING[0]}
                <br />
                {BIRTHDAY_LETTER_CLOSING[1]}
              </p>
            </div>

            <div className="mt-8 flex flex-col items-center gap-3 border-t border-[#FFE4EC] pt-6">
              <button
                type="button"
                onClick={onFinishChapter}
                className="min-h-[48px] w-full rounded-full border-2 border-[#A77B91] bg-[#FFE4EC] px-6 py-3 text-sm font-semibold text-[#4A3340] shadow-sm transition hover:bg-[#F8C8D8] active:scale-[0.98]"
              >
                Finish Reading & Return to Menu ♡
              </button>
            </div>
          </div>
        </article>
      )}
    </section>
  )
}
