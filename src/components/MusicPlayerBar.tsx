import React from 'react'
import { ChevronDown, ChevronUp, Music2, Pause, Play } from 'lucide-react'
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
    containerRef,
    currentTrack,
    trackIndex,
    isPlaying,
    needsManualTap,
    embedFallback,
    isDrawerOpen,
    setIsDrawerOpen,
    selectTrack,
    togglePlay,
  } = player

  const statusText = fadingOut
    ? 'Gently resting...'
    : isPlaying
      ? 'Playing on Spotify'
      : needsManualTap
        ? 'Tap Play on Spotify card'
        : 'Paused · Tap to play'

  return (
    <aside
      aria-label="Music player controls"
      className={`fixed right-0 bottom-0 left-0 z-40 mx-auto w-full max-w-[540px] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-all duration-700 ${
        visible
          ? fadingOut
            ? 'translate-y-1 opacity-65'
            : 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <div className="scrapbook-shadow relative rounded-2xl border-2 border-[#F8C8D8] bg-[#FFFDFB]/95 p-2.5 backdrop-blur-md">
        {/* Compact Scrapbook Player Bar */}
        <div className="flex items-center gap-2.5">
          {/* Spinning Mini Vinyl Motif */}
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

          {/* Track Meta + Honest Playback Status */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <Music2 className="h-3.5 w-3.5 shrink-0 text-[#A77B91]" aria-hidden="true" />
              <p className="truncate text-xs font-semibold text-[#4A3340] sm:text-sm">
                {currentTrack.title}
              </p>
            </div>
            <p className="truncate text-[11px] text-[#735465]">
              {statusText} · {currentTrack.chapterHint}
            </p>
          </div>

          {/* Track Switcher Dots (1 · 2 · 3) */}
          <div className="hidden items-center gap-1 sm:flex" role="group" aria-label="Select track">
            {SPOTIFY_TRACKS.map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => selectTrack(track.index, true)}
                aria-label={`Play ${track.title}`}
                className={`h-7 min-w-[28px] rounded-full px-2 text-xs font-semibold transition ${
                  trackIndex === track.index
                    ? 'bg-[#F8C8D8] text-[#4A3340]'
                    : 'bg-[#FFF5F5] text-[#A77B91] hover:bg-[#FFE4EC]'
                }`}
              >
                {track.index + 1}
              </button>
            ))}
          </div>

          {/* Play / Pause Button */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause music' : 'Play music'}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#A77B91] bg-[#FFE4EC] text-[#4A3340] transition hover:bg-[#F8C8D8] active:scale-95"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
          </button>

          {/* Toggle Spotify Embed Drawer */}
          <button
            type="button"
            onClick={() => setIsDrawerOpen((o) => !o)}
            aria-expanded={isDrawerOpen}
            aria-label={isDrawerOpen ? 'Hide Spotify player' : 'Show Spotify player'}
            className="flex h-11 w-10 shrink-0 items-center justify-center rounded-full border border-[#DCCDEB] bg-[#FFF5F5] text-[#735465] transition hover:bg-[#FFE4EC]"
          >
            {isDrawerOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile Track Pills + Honest Autoplay Hint when Drawer Open */}
        {isDrawerOpen && (
          <div className="mt-2.5 border-t border-[#FFE4EC] pt-2.5">
            <div className="mb-2 flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1" role="group" aria-label="Choose soundtrack">
                {SPOTIFY_TRACKS.map((track) => (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => selectTrack(track.index, true)}
                    className={`min-h-[34px] rounded-full px-3 text-[11px] font-semibold transition ${
                      trackIndex === track.index
                        ? 'border border-[#A77B91] bg-[#F8C8D8] text-[#4A3340]'
                        : 'border border-[#FFE4EC] bg-[#FFF5F5] text-[#735465] hover:bg-[#FFE4EC]'
                    }`}
                  >
                    {track.index + 1}. {track.title}
                  </button>
                ))}
              </div>
            </div>

            {needsManualTap && !isPlaying && (
              <p className="mb-2 rounded-xl bg-[#FFE4EC]/80 px-3 py-1.5 text-[11px] text-[#5D4150]">
                Mobile browsers sometimes pause automatic playback — tap the play icon directly on
                the Spotify card below.
              </p>
            )}
          </div>
        )}

        {/* Persistent Spotify Embed Container (never unmounted so track changes stay fast) */}
        <div
          className={`transition-all duration-300 ${
            isDrawerOpen
              ? 'mt-1 h-[84px] opacity-100'
              : 'pointer-events-none h-[1px] overflow-hidden opacity-0'
          }`}
        >
          {embedFallback ? (
            <iframe
              title={`Spotify player: ${currentTrack.title}`}
              src={currentTrack.embedUrl}
              width="100%"
              height="80"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="rounded-xl border-0"
            />
          ) : (
            <div ref={containerRef} className="w-full overflow-hidden rounded-xl" />
          )}
        </div>
      </div>
    </aside>
  )
}
