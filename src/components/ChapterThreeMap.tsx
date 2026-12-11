import React, { useState } from 'react'
import { Check, MapPin, Sparkles } from 'lucide-react'
import { MEMORY_CHRONOLOGY, MemoryNode } from '../data/stories'
import {
  ChapterHeader,
  DoodleFlower,
  DoodleHeart,
  DoodleSparkle,
  WashiTape,
} from './ScrapbookDecor'

interface ChapterThreeMapProps {
  onBack: () => void
  onFinishChapter: () => void
}

function TinyHouse({ x, y, roofColor = '#F8C8D8' }: { x: number; y: number; roofColor?: string }) {
  return (
    <g transform={`translate(${x}, ${y})`} aria-hidden="true">
      <rect x="6" y="16" width="28" height="20" rx="3" fill="#FFFDFB" stroke="#A77B91" strokeWidth="1.6" />
      <path d="M2 17L20 3L38 17H2Z" fill={roofColor} stroke="#A77B91" strokeWidth="1.6" strokeLinejoin="round" />
      <rect x="16" y="24" width="8" height="12" rx="2" fill="#F5DCCB" stroke="#A77B91" strokeWidth="1.2" />
      <circle cx="29" cy="23" r="2.6" fill="#FFE4EC" stroke="#A77B91" strokeWidth="1" />
    </g>
  )
}

export const ChapterThreeMap: React.FC<ChapterThreeMapProps> = ({
  onBack,
  onFinishChapter,
}) => {
  const [selectedMemory, setSelectedMemory] = useState<MemoryNode | null>(null)
  const [visitedIds, setVisitedIds] = useState<Record<number, boolean>>({})

  const openMemory = (node: MemoryNode) => {
    setVisitedIds((prev) => ({ ...prev, [node.id]: true }))
    setSelectedMemory(node)
  }

  const visitedCount = Object.keys(visitedIds).length
  const allVisited = visitedCount === MEMORY_CHRONOLOGY.length

  const goRelativeMemory = (delta: number) => {
    if (!selectedMemory) return
    const currentIdx = MEMORY_CHRONOLOGY.findIndex((m) => m.id === selectedMemory.id)
    const nextIdx = (currentIdx + delta + MEMORY_CHRONOLOGY.length) % MEMORY_CHRONOLOGY.length
    const nextNode = MEMORY_CHRONOLOGY[nextIdx]
    openMemory(nextNode)
  }

  return (
    <section className="relative z-10 w-full max-w-[560px] px-4 pt-5 pb-32">
      <ChapterHeader
        chapterNumber="03"
        title="Our Little Story"
        subtitle="Tap each stop along the fairytale path"
        onBack={onBack}
        rightSlot={
          <span className="font-hand rounded-full border border-[#DCCDEB] bg-[#FFF5F5]/95 px-3 py-1 text-base font-semibold text-[#A77B91]">
            {visitedCount} / {MEMORY_CHRONOLOGY.length} stops
          </span>
        }
      />

      {/* Illustrated Fairytale Map */}
      <div className="scrapbook-shadow relative overflow-hidden rounded-[28px] border-2 border-[#F8C8D8] bg-gradient-to-b from-[#FFF5F5] via-[#FFE4EC]/55 to-[#F5DCCB]/40 p-3 sm:p-5">
        <WashiTape color="lavender" tilt={-4} className="absolute -top-2.5 left-8" />
        <WashiTape color="pink" tilt={5} className="absolute -top-2.5 right-8" />

        <div className="relative mx-auto w-full max-w-[360px]">
          <svg
            viewBox="0 0 360 660"
            className="h-auto w-full select-none"
            role="img"
            aria-label="Fairytale memory map of our story"
          >
            {/* Soft meadow hills */}
            <ellipse cx="90" cy="115" rx="78" ry="42" fill="#FFE4EC" fillOpacity="0.55" />
            <ellipse cx="265" cy="215" rx="82" ry="48" fill="#DCCDEB" fillOpacity="0.38" />
            <ellipse cx="95" cy="340" rx="84" ry="50" fill="#F5DCCB" fillOpacity="0.45" />
            <ellipse cx="255" cy="435" rx="82" ry="48" fill="#FFE4EC" fillOpacity="0.55" />
            <ellipse cx="180" cy="575" rx="135" ry="56" fill="#F8C8D8" fillOpacity="0.32" />

            {/* Tiny Fairytale Houses */}
            <TinyHouse x={24} y={32} roofColor="#F8C8D8" />
            <TinyHouse x={294} y={128} roofColor="#DCCDEB" />
            <TinyHouse x={28} y={358} roofColor="#F5DCCB" />
            <TinyHouse x={282} y={556} roofColor="#F8C8D8" />

            {/* Decorative Clouds, Stars, Flowers & Hearts on Map */}
            <g fill="#FFF5F5" stroke="#DCCDEB" strokeWidth="1.5" aria-hidden="true">
              <path d="M225 58H268C273 58 277 54 277 49C277 44 273 40 268 40C266 34 260 30 253 30C247 30 241 34 239 39C234 38 228 41 226 46C222 47 220 53 225 58Z" />
              <path d="M36 226H74C78 226 82 222 82 218C82 214 78 210 74 210C72 205 67 202 61 202C55 202 50 205 49 209C44 209 39 212 37 216C33 218 32 223 36 226Z" />
            </g>

            {/* Decorative tiny flowers & sparkles */}
            <circle cx="176" cy="128" r="4" fill="#F8C8D8" />
            <circle cx="192" cy="242" r="4.5" fill="#DCCDEB" />
            <circle cx="170" cy="348" r="4" fill="#F5DCCB" />
            <circle cx="188" cy="456" r="4.5" fill="#F8C8D8" />
            <circle cx="132" cy="600" r="4" fill="#DCCDEB" />

            {/* Winding Pink Path connecting all 6 stops */}
            <path
              d="M 84 88 C 190 88, 268 120, 268 184 C 268 248, 92 228, 92 288 C 92 348, 266 328, 266 386 C 266 444, 96 426, 96 484 C 96 544, 152 576, 234 576"
              fill="none"
              stroke="#FFE4EC"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <path
              d="M 84 88 C 190 88, 268 120, 268 184 C 268 248, 92 228, 92 288 C 92 348, 266 328, 266 386 C 266 444, 96 426, 96 484 C 96 544, 152 576, 234 576"
              fill="none"
              stroke="#A77B91"
              strokeWidth="3"
              strokeDasharray="8 8"
              strokeLinecap="round"
              strokeOpacity="0.65"
            />
          </svg>

          {/* Interactive Pin Buttons positioned precisely over SVG coords */}
          {MEMORY_CHRONOLOGY.map((node) => {
            const isVisited = Boolean(visitedIds[node.id])
            const leftPct = (node.x / 360) * 100
            const topPct = (node.y / 660) * 100
            const alignRight = node.x > 180

            return (
              <div
                key={node.id}
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <button
                  type="button"
                  onClick={() => openMemory(node)}
                  aria-label={`${node.id}. ${node.dateLabel} — ${node.title}`}
                  className="group relative flex flex-col items-center focus:outline-none"
                >
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-full border-2 shadow-md transition duration-200 group-hover:scale-110 group-active:scale-95 ${
                      isVisited
                        ? 'border-[#A77B91] bg-[#FFE4EC] text-[#4A3340]'
                        : 'border-[#A77B91] bg-[#FFFDFB] text-[#A77B91]'
                    }`}
                  >
                    {isVisited ? (
                      <Check className="h-5 w-5 text-[#A77B91]" />
                    ) : node.id === 6 ? (
                      <DoodleHeart className="h-5 w-5" />
                    ) : (
                      <MapPin className="h-5 w-5" />
                    )}
                  </span>

                  {/* Pin Label */}
                  <span
                    className={`mt-1 whitespace-nowrap rounded-full border border-[#F8C8D8] bg-[#FFFDFB]/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#4A3340] shadow-xs ${
                      alignRight ? '-translate-x-4' : 'translate-x-4'
                    }`}
                  >
                    {node.id}. {node.dateLabel}
                  </span>
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {/* Bottom Finish Control */}
      <div className="mx-auto mt-6 max-w-[440px] text-center">
        <button
          type="button"
          onClick={onFinishChapter}
          className="min-h-[48px] w-full rounded-full border-2 border-[#A77B91] bg-[#FFE4EC] px-6 py-3 text-sm font-semibold text-[#4A3340] shadow-sm transition hover:bg-[#F8C8D8] active:scale-[0.98]"
        >
          {allVisited
            ? 'All 6 Memories Read · Return to Menu ♡'
            : 'Finish Story & Return to Menu ♡'}
        </button>
      </div>

      {/* Interactive Memory Card Modal */}
      {selectedMemory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedMemory.dateLabel}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#321f29]/55 p-4 backdrop-blur-xs"
          onClick={() => setSelectedMemory(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="scrapbook-shadow animate-paper-unfold relative w-full max-w-[400px] rounded-[26px] border-2 border-[#F8C8D8] bg-[#FFFDFB] px-6 pt-9 pb-7 text-center"
          >
            <WashiTape color="pink" tilt={-4} className="absolute -top-2.5 left-1/2 -translate-x-1/2" />
            <DoodleSparkle className="animate-sparkle absolute top-4 left-4 h-5 w-5" />
            <DoodleFlower className="absolute top-3 right-4 h-7 w-7 opacity-85" />

            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE4EC] px-3 py-1 text-xs font-semibold text-[#A77B91]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Memory 0{selectedMemory.id} of 06</span>
            </div>

            <p className="font-hand mt-3 text-xl font-bold text-[#A77B91]">
              {selectedMemory.dateLabel}
            </p>
            <h2 className="font-serif-title mt-0.5 text-2xl font-semibold text-[#4A3340]">
              {selectedMemory.title}
            </h2>

            <div className="mt-4 rounded-2xl border border-[#FFE4EC] bg-[#FFF5F5]/90 p-4">
              <p className="font-serif-letter text-sm leading-relaxed text-[#4A3340] sm:text-base">
                {selectedMemory.story}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => goRelativeMemory(-1)}
                className="min-h-[44px] rounded-full border border-[#DCCDEB] bg-[#FFF5F5] px-4 py-2 text-xs font-semibold text-[#5D4150] hover:bg-[#FFE4EC]"
              >
                ← Prev
              </button>

              <button
                type="button"
                onClick={() => setSelectedMemory(null)}
                className="min-h-[44px] flex-1 rounded-full border-2 border-[#A77B91] bg-[#FFE4EC] px-4 py-2 text-xs font-semibold text-[#4A3340] hover:bg-[#F8C8D8]"
              >
                Back to Map
              </button>

              <button
                type="button"
                onClick={() => goRelativeMemory(1)}
                className="min-h-[44px] rounded-full border border-[#DCCDEB] bg-[#FFF5F5] px-4 py-2 text-xs font-semibold text-[#5D4150] hover:bg-[#FFE4EC]"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
