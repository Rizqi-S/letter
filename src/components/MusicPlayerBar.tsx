import React from 'react'
import { X } from 'lucide-react'
import { SPOTIFY_TRACKS } from '../data/tracks'
import { SpotifyPlayerState } from '../hooks/useSpotifyPlayer'

interface MusicPlayerBarProps {
  player: SpotifyPlayerState
  visible: boolean
  fadingOut?: boolean
}

export const MusicPlayerBar: React.FC<MusicPlayerBarProps> = ({
  player,
  visible,
  fadingOut = false,
}) => {
  const {
    setSlotRef,
    currentTrack,
    trackIndex,
    isPlaying,
    isTransitioning,
    needsManualTap,
    embedFallback,
    dismissManualTap,
    togglePlay,
  } = player

  const showPopover = visible && needsManualTap && !isPlaying && !fadingOut

  return (
    <>
      {/* Floating middle-right vinyl play/pause button */}
      <div
        className={`fixed top-1/2 right-3 z-40 -translate-y-1/2 transition-all duration-500 ${
          visible
            ? fadingOut
              ? 'scale-95 opacity-55'
              : isTransitioning
                ? 'scale-90 opacity-75'
                : 'scale-100 opacity-100'
            : 'pointer-events-none scale-75 opacity-0'
        }`}
      >
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          title={`${currentTrack.title} · ${isPlaying ? 'Pause' : 'Play'}`}
          className="cursor-pointer rounded-full p-1 transition-transform hover:scale-105 active:scale-95 focus:outline-none"
        >
          <div
            aria-hidden="true"
            className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#A77B91] bg-[#4A3340] shadow-xs ${
              isPlaying && !fadingOut ? 'animate-spin-vinyl' : ''
            }`}
          >
            <span className="h-5 w-5 rounded-full border border-[#FFE4EC]/60" />
            <span className="absolute h-3.5 w-3.5 rounded-full bg-[#F8C8D8]" />
            <span className="absolute h-1.5 w-1.5 rounded-full bg-[#FFFDFB]" />
          </div>
        </button>
      </div>

      {/* Preloaded Spotify embed slots (shown as a clean card next to vinyl only if browser pauses autoplay) */}
      <aside
        aria-label="Spotify music player"
        className={`fixed top-1/2 right-16 z-40 w-[min(300px,calc(100vw-5.5rem))] -translate-y-1/2 transition-all duration-300 ${
          showPopover
            ? 'pointer-events-auto scale-100 opacity-100'
            : 'pointer-events-none scale-95 opacity-0'
        }`}
      >
        <div
          className={
            showPopover
              ? 'scrapbook-shadow rounded-2xl border border-[#F8C8D8] bg-[#FFFDFB]/95 p-2.5 backdrop-blur-md'
              : ''
          }
        >
          {showPopover && (
            <div className="mb-1.5 flex items-center justify-between px-1">
              <span className="truncate text-[11px] font-semibold text-[#5D4150]">
                Tap play on Spotify · {currentTrack.title}
              </span>
              <button
                type="button"
                onClick={dismissManualTap}
                aria-label="Close Spotify card"
                className="flex h-6 w-6 items-center justify-center rounded-full text-[#A77B91] hover:bg-[#FFE4EC]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {embedFallback ? (
            showPopover && (
              <iframe
                data-testid="embed-iframe"
                title={`Spotify player: ${currentTrack.title}`}
                style={{ borderRadius: '12px' }}
                src={currentTrack.embedUrl}
                width="100%"
                height="152"
                frameBorder="0"
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
              />
            )
          ) : (
            <div>
              {SPOTIFY_TRACKS.map((track, idx) => {
                const isActiveSlot = idx === trackIndex && showPopover
                return (
                  <div
                    key={track.id}
                    ref={setSlotRef(idx)}
                    className={
                      isActiveSlot
                        ? 'h-[152px] w-full overflow-hidden rounded-[12px]'
                        : 'pointer-events-none h-[1px] w-full overflow-hidden opacity-0'
                    }
                  />
                )
              })}
            </div>
          )}
        </div>
      </aside>
    </>
  )
}
