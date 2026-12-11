import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, ImageOff, X, ZoomIn } from 'lucide-react'
import { GALLERY_PHOTOS, PhotoItem } from '../data/photos'
import {
  ChapterHeader,
  DoodleFlower,
  DoodleHeart,
  DoodleRibbon,
  DoodleSparkle,
  WashiTape,
} from './ScrapbookDecor'

interface ChapterTwoGalleryProps {
  onBack: () => void
  onFinishChapter: () => void
}

function StickerBadge({ sticker }: { sticker: PhotoItem['sticker'] }) {
  if (sticker === 'heart') return <DoodleHeart className="h-5 w-5" />
  if (sticker === 'flower') return <DoodleFlower className="h-6 w-6" />
  if (sticker === 'ribbon') return <DoodleRibbon className="h-5 w-8" />
  if (sticker === 'sparkle') return <DoodleSparkle className="h-5 w-5" />
  return <DoodleSparkle className="h-5 w-5" color="#D9829D" />
}

export const ChapterTwoGallery: React.FC<ChapterTwoGalleryProps> = ({
  onBack,
  onFinishChapter,
}) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [failedIds, setFailedIds] = useState<Record<number, boolean>>({})
  const [viewedIds, setViewedIds] = useState<Record<number, boolean>>({})
  const touchStartXRef = useRef<number | null>(null)

  const handleImageError = useCallback((id: number) => {
    setFailedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }))
  }, [])

  const openPhoto = (idx: number) => {
    const item = GALLERY_PHOTOS[idx]
    if (item) {
      setViewedIds((prev) => ({ ...prev, [item.id]: true }))
    }
    setActiveIndex(idx)
  }

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null
      const next = (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
      setViewedIds((v) => ({ ...v, [GALLERY_PHOTOS[next].id]: true }))
      return next
    })
  }, [])

  const goNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null
      const next = (prev + 1) % GALLERY_PHOTOS.length
      setViewedIds((v) => ({ ...v, [GALLERY_PHOTOS[next].id]: true }))
      return next
    })
  }, [])

  useEffect(() => {
    if (activeIndex === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null)
      else if (e.key === 'ArrowLeft') goPrev()
      else if (e.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex, goPrev, goNext])

  const hasAnyError = Object.keys(failedIds).length > 0
  const activePhoto = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null
  const viewedCount = Object.keys(viewedIds).length

  return (
    <section className="relative z-10 w-full max-w-[820px] px-4 pt-5 pb-32">
      <ChapterHeader
        chapterNumber="02"
        title="Little Moments"
        subtitle="Tap any Polaroid to zoom · Swipe to browse"
        onBack={onBack}
        rightSlot={
          <span className="font-hand rounded-full border border-[#F8C8D8] bg-[#FFF5F5]/95 px-3 py-1 text-base font-semibold text-[#A77B91]">
            12 Polaroids
          </span>
        }
      />

      {/* Scrapbook Polaroid Grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
        {GALLERY_PHOTOS.map((photo, idx) => {
          const isFailed = Boolean(failedIds[photo.id])
          const heightClass =
            photo.size === 'lg'
              ? 'aspect-[3/4.2]'
              : photo.size === 'md'
                ? 'aspect-[3/3.8]'
                : 'aspect-[3/3.4]'

          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => openPhoto(idx)}
              style={{ transform: `rotate(${photo.rotation}deg)` }}
              aria-label={`Open Polaroid ${photo.label}`}
              className="polaroid-shadow group relative flex flex-col rounded-[6px] border border-[#F8C8D8]/70 bg-[#FFFDFB] p-2.5 pb-6 text-left transition duration-300 hover:z-10 hover:scale-[1.03] focus:outline-none sm:p-3 sm:pb-7"
            >
              {/* Washi tape top */}
              <WashiTape
                color={photo.tapeColor}
                tilt={photo.tapeTilt}
                className="absolute -top-2.5 left-1/2 -translate-x-1/2"
              />

              {/* Sticker accent */}
              <span className="pointer-events-none absolute -right-2 -bottom-2 z-10 transition-transform group-hover:scale-110">
                <StickerBadge sticker={photo.sticker} />
              </span>

              {/* Image Frame */}
              <div
                className={`relative w-full overflow-hidden rounded-[3px] bg-[#FFE4EC]/55 ${heightClass}`}
              >
                {!isFailed ? (
                  <img
                    src={photo.url}
                    alt={`Memory Polaroid ${photo.label}`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(photo.id)}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FFF5F5] to-[#FFE4EC] p-3 text-center">
                    <ImageOff className="mb-2 h-6 w-6 text-[#A77B91]" aria-hidden="true" />
                    <p className="text-[11px] font-semibold text-[#5D4150]">
                      Photo URL blocked (403)
                    </p>
                    <p className="mt-1 text-[10px] leading-tight text-[#8C6A7B]">
                      Needs public direct hosting
                    </p>
                  </div>
                )}

                {/* Subtle tap-to-zoom pill */}
                <span className="absolute right-1.5 bottom-1.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FFFDFB]/85 text-[#735465] shadow-xs">
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              {/* Clean Polaroid footer space (no invented captions!) */}
              <div className="mt-2.5 flex items-center justify-between px-1">
                <span className="font-hand text-lg font-semibold text-[#A77B91]">
                  {photo.label}
                </span>
                <span className="h-px flex-1 border-b border-dotted border-[#F8C8D8] mx-2" />
              </div>
            </button>
          )
        })}
      </div>

      {/* Honest Hosting Note when Google Photos URLs fail directly */}
      {hasAnyError && (
        <div
          role="note"
          className="mt-7 rounded-2xl border border-[#F8C8D8] bg-[#FFFDFB]/90 p-4 text-xs leading-relaxed text-[#5D4150] shadow-xs"
        >
          <p className="font-semibold text-[#4A3340]">
            Google Photos Direct Link Notice
          </p>
          <p className="mt-1">
            All 12 supplied <code className="rounded bg-[#FFE4EC] px-1">photos.fife.usercontent.google.com</code> URLs
            currently return HTTP 403 Forbidden outside an authenticated Google Photos session. To
            display Cyell’s photos publicly for any visitor, host them on a public image host or
            place local copies in <code className="rounded bg-[#FFE4EC] px-1">public/photos/</code> and
            update <code className="rounded bg-[#FFE4EC] px-1">src/data/photos.ts</code>.
          </p>
        </div>
      )}

      {/* Finish Gallery Action */}
      <div className="mx-auto mt-8 max-w-[420px] text-center">
        {viewedCount > 0 && (
          <p className="font-hand mb-2 text-lg text-[#A77B91]">
            Opened {viewedCount} / {GALLERY_PHOTOS.length} Polaroids ♡
          </p>
        )}
        <button
          type="button"
          onClick={onFinishChapter}
          className="min-h-[48px] w-full rounded-full border-2 border-[#A77B91] bg-[#FFE4EC] px-6 py-3 text-sm font-semibold text-[#4A3340] shadow-sm transition hover:bg-[#F8C8D8] active:scale-[0.98]"
        >
          Finish Gallery & Return to Menu ♡
        </button>
      </div>

      {/* Fullscreen Lightbox Image Viewer with Swipe */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing Polaroid ${activePhoto.label}`}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#321f29]/85 p-4 backdrop-blur-sm"
          onTouchStart={(e) => {
            touchStartXRef.current = e.touches[0]?.clientX ?? null
          }}
          onTouchEnd={(e) => {
            const startX = touchStartXRef.current
            const endX = e.changedTouches[0]?.clientX
            touchStartXRef.current = null
            if (startX === null || endX === undefined) return
            const delta = endX - startX
            if (delta > 45) goPrev()
            else if (delta < -45) goNext()
          }}
        >
          {/* Top Bar */}
          <div className="mb-3 flex w-full max-w-[460px] items-center justify-between text-[#FFF5F5]">
            <span className="font-hand text-xl font-semibold">
              {activePhoto.label} · {activeIndex + 1} / {GALLERY_PHOTOS.length}
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close photo viewer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F8C8D8]/40 bg-[#4A3340]/80 text-[#FFF5F5] transition hover:bg-[#A77B91]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Polaroid Zoom Frame */}
          <div className="animate-paper-unfold relative flex w-full max-w-[430px] flex-col rounded-xl bg-[#FFFDFB] p-3 pb-7 shadow-2xl">
            <div className="relative flex max-h-[65dvh] min-h-[280px] w-full items-center justify-center overflow-hidden rounded-lg bg-[#FFE4EC]/60">
              {!failedIds[activePhoto.id] ? (
                <img
                  src={activePhoto.url}
                  alt={`Memory Polaroid ${activePhoto.label}`}
                  referrerPolicy="no-referrer"
                  onError={() => handleImageError(activePhoto.id)}
                  className="max-h-[65dvh] w-full object-contain"
                />
              ) : (
                <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
                  <ImageOff className="mb-3 h-10 w-10 text-[#A77B91]" />
                  <p className="font-serif-title text-base font-semibold text-[#4A3340]">
                    Polaroid {activePhoto.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#735465]">
                    This Google Photos URL returned HTTP 403 Forbidden when accessed directly. Swap
                    with a public direct image URL or local file to display the photo here.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between px-2">
              <span className="font-hand text-xl font-semibold text-[#A77B91]">
                {activePhoto.label}
              </span>
              <span className="text-xs text-[#8C6A7B]">Swipe or tap arrows</span>
            </div>
          </div>

          {/* Prev / Next Controls */}
          <div className="mt-4 flex items-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F8C8D8]/60 bg-[#FFF5F5]/95 text-[#4A3340] shadow-md transition hover:bg-[#FFE4EC] active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F8C8D8]/60 bg-[#FFF5F5]/95 text-[#4A3340] shadow-md transition hover:bg-[#FFE4EC] active:scale-95"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
