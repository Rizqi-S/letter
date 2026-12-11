import React from 'react'
import { Check, Lock, Sparkles } from 'lucide-react'
import {
  DoodleFlower,
  DoodleHeart,
  DoodleRibbon,
  DoodleSparkle,
  WashiTape,
} from './ScrapbookDecor'

export type MainChapterId = 'ch1' | 'ch2' | 'ch3'
export type AnyChapterId = MainChapterId | 'ch4'

interface MainMenuProps {
  completedChapters: Record<MainChapterId, boolean>
  achievementUnlocked: boolean
  chapterFourCompleted: boolean
  onOpenChapter: (chapter: AnyChapterId) => void
  onOpenEnding: () => void
}

interface ChapterCardMeta {
  id: MainChapterId
  number: string
  title: string
  subtitle: string
  tag: string
  cardBg: string
  tapeColor: 'pink' | 'peach' | 'lavender'
  tilt: number
}

const MAIN_CHAPTERS: readonly ChapterCardMeta[] = [
  {
    id: 'ch1',
    number: '01',
    title: 'A Letter for You',
    subtitle: 'A pink envelope holding words I kept for today.',
    tag: 'Birthday Letter',
    cardBg: 'bg-[#FFFDFB]',
    tapeColor: 'pink',
    tilt: -1.1,
  },
  {
    id: 'ch2',
    number: '02',
    title: 'Little Moments',
    subtitle: 'Twelve Polaroid snapshots clipped into your scrapbook.',
    tag: 'Photo Wall',
    cardBg: 'bg-[#FFF9FA]',
    tapeColor: 'peach',
    tilt: 1.1,
  },
  {
    id: 'ch3',
    number: '03',
    title: 'Our Little Story',
    subtitle: 'A fairytale map of how we met and grew closer.',
    tag: 'Memory Map',
    cardBg: 'bg-[#FDFBFF]',
    tapeColor: 'lavender',
    tilt: -0.7,
  },
]

export const MainMenu: React.FC<MainMenuProps> = ({
  completedChapters,
  achievementUnlocked,
  chapterFourCompleted,
  onOpenChapter,
  onOpenEnding,
}) => {
  const completedCount = (['ch1', 'ch2', 'ch3'] as MainChapterId[]).filter(
    (id) => completedChapters[id],
  ).length

  return (
    <section className="relative z-10 w-full max-w-[500px] px-4 pt-6 pb-32">
      {/* Scrapbook Cover Header */}
      <header className="animate-stagger-in mb-7 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#F8C8D8] bg-[#FFFDFB]/90 px-4 py-1 shadow-xs">
          <DoodleHeart className="h-4 w-4" />
          <span className="font-hand text-lg font-semibold text-[#A77B91]">
            A Little World for Cyell
          </span>
          <DoodleSparkle className="h-4 w-4" />
        </div>

        <h1 className="font-serif-title mt-3 text-3xl font-semibold text-[#4A3340] sm:text-4xl">
          Choose a Chapter
        </h1>
        <p className="mt-1.5 text-xs text-[#735465] sm:text-sm">
          Explore all three chapters to unlock the hidden final note.
        </p>

        {/* Progress Pill */}
        <div className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-[#DCCDEB] bg-[#FFF5F5]/95 px-4 py-1.5 text-xs font-semibold text-[#5D4150] shadow-xs">
          <span>Scrapbook Progress</span>
          <span className="rounded-full bg-[#FFE4EC] px-2.5 py-0.5 text-[#A77B91]">
            {completedCount} / 3
          </span>
        </div>
      </header>

      {/* Staggered Three Main Chapter Cards */}
      <div className="flex flex-col gap-5">
        {MAIN_CHAPTERS.map((chapter, index) => {
          const isDone = completedChapters[chapter.id]
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => onOpenChapter(chapter.id)}
              style={{
                animationDelay: `${index * 130}ms`,
                transform: `rotate(${chapter.tilt}deg)`,
              }}
              className={`animate-stagger-in scrapbook-shadow group relative w-full rounded-[24px] border-2 border-[#F8C8D8] p-5 text-left transition duration-300 hover:-translate-y-0.5 hover:border-[#A77B91] active:scale-[0.985] ${chapter.cardBg}`}
            >
              <WashiTape
                color={chapter.tapeColor}
                tilt={index % 2 === 0 ? -5 : 5}
                className="absolute -top-2.5 left-6"
              />

              <div className="flex items-start justify-between gap-3 pt-1">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-hand text-xl font-bold text-[#A77B91]">
                      {chapter.number}
                    </span>
                    <span className="rounded-full bg-[#FFE4EC]/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#735465]">
                      {chapter.tag}
                    </span>
                  </div>

                  <h2 className="font-serif-title mt-1 text-xl font-semibold text-[#4A3340] sm:text-2xl">
                    {chapter.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#735465] sm:text-sm">
                    {chapter.subtitle}
                  </p>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-2">
                  {isDone ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#A77B91]/40 bg-[#FFE4EC] px-3 py-1 text-xs font-semibold text-[#4A3340]">
                      <Check className="h-3.5 w-3.5 text-[#A77B91]" />
                      Done
                    </span>
                  ) : (
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F8C8D8] bg-[#FFF5F5] text-base text-[#A77B91] transition group-hover:translate-x-0.5 group-hover:bg-[#FFE4EC]">
                      →
                    </span>
                  )}
                </div>
              </div>
            </button>
          )
        })}

        {/* Chapter 04 Card (Locked until Achievement Unlocked) */}
        <div
          style={{ animationDelay: '400ms' }}
          className="animate-stagger-in pt-2"
        >
          {achievementUnlocked ? (
            <button
              type="button"
              onClick={() => onOpenChapter('ch4')}
              className="scrapbook-shadow group relative w-full rounded-[24px] border-2 border-[#A77B91] bg-gradient-to-br from-[#FFF5F5] via-[#FFE4EC] to-[#F5DCCB]/60 p-5 text-left transition duration-300 hover:-translate-y-0.5 active:scale-[0.985]"
            >
              <DoodleRibbon className="absolute -top-3.5 right-6 h-8 w-14" />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-hand text-xl font-bold text-[#A77B91]">04</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFDFB] px-2.5 py-0.5 text-[11px] font-semibold text-[#A77B91]">
                      <Sparkles className="h-3 w-3" />
                      Unlocked
                    </span>
                  </div>
                  <h2 className="font-serif-title mt-1 text-xl font-semibold text-[#4A3340] sm:text-2xl">
                    One Last Thing
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#5D4150] sm:text-sm">
                    A quiet, intimate closing note waiting just for you.
                  </p>
                </div>

                <DoodleFlower className="h-9 w-9 shrink-0 transition-transform group-hover:rotate-12" />
              </div>
            </button>
          ) : (
            <div
              aria-label="Chapter 04 locked"
              className="relative w-full rounded-[24px] border-2 border-dashed border-[#DCCDEB] bg-[#FFFDFB]/65 p-5 text-left opacity-85"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-hand text-xl font-bold text-[#A77B91]/80">04</span>
                    <span className="rounded-full bg-[#DCCDEB]/45 px-2.5 py-0.5 text-[11px] font-semibold text-[#735465]">
                      Secret Chapter
                    </span>
                  </div>
                  <h2 className="font-serif-title mt-1 text-lg font-semibold text-[#735465]">
                    One Last Thing
                  </h2>
                  <p className="mt-1 text-xs text-[#8C6A7B]">
                    Finish Chapters 01, 02, and 03 to unlock this chapter.
                  </p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#DCCDEB] bg-[#FFF5F5] text-[#A77B91]">
                  <Lock className="h-4 w-4" />
                </span>
              </div>
            </div>
          )}

          {chapterFourCompleted && (
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={onOpenEnding}
                className="font-hand inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#F8C8D8] bg-[#FFFDFB]/95 px-5 py-2 text-lg font-semibold text-[#A77B91] shadow-xs transition hover:bg-[#FFE4EC]"
              >
                <span>Revisit the Ending ✨</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
