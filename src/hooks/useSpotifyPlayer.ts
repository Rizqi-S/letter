import { useCallback, useEffect, useRef, useState } from 'react'
import { SPOTIFY_TRACKS, SpotifyTrack } from '../data/tracks'

interface SpotifyPlaybackUpdateEvent {
  data?: {
    isPaused?: boolean
    isBuffering?: boolean
    duration?: number
    position?: number
    playingURI?: string
  }
}

interface SpotifyEmbedController {
  loadUri: (uri: string, preferVideo?: boolean, startAt?: number) => void
  play: () => void
  pause: () => void
  resume: () => void
  togglePlay: () => void
  restart: () => void
  destroy: () => void
  addListener: (event: string, cb: (event: SpotifyPlaybackUpdateEvent) => void) => void
  removeListener?: (event: string, cb: (event: SpotifyPlaybackUpdateEvent) => void) => void
}

interface SpotifyIFrameAPI {
  createController: (
    element: HTMLElement,
    options: { uri: string; width?: string | number; height?: string | number; theme?: string },
    callback: (controller: SpotifyEmbedController) => void,
  ) => void
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIFrameAPI) => void
    __spotifyIframeApi?: SpotifyIFrameAPI
  }
}

export interface SpotifyPlayerState {
  containerRef: React.RefObject<HTMLDivElement | null>
  currentTrack: SpotifyTrack
  trackIndex: number
  isReady: boolean
  isPlaying: boolean
  hasConfirmedPlayback: boolean
  needsManualTap: boolean
  embedFallback: boolean
  isDrawerOpen: boolean
  setIsDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>
  startMusicFromTap: (index?: number) => void
  selectTrack: (index: number, attemptPlay?: boolean) => void
  togglePlay: () => void
  pauseForEnding: () => void
}

export function useSpotifyPlayer(): SpotifyPlayerState {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const controllerRef = useRef<SpotifyEmbedController | null>(null)
  const mountedRef = useRef(true)
  const confirmTimerRef = useRef<number | null>(null)
  const isPlayingRef = useRef(false)
  const trackIndexRef = useRef(0)
  const wantsPlaybackRef = useRef(false)

  const [trackIndex, setTrackIndex] = useState(0)
  const [isReady, setIsReady] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasConfirmedPlayback, setHasConfirmedPlayback] = useState(false)
  const [needsManualTap, setNeedsManualTap] = useState(false)
  const [embedFallback, setEmbedFallback] = useState(false)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  const clearConfirmTimer = useCallback(() => {
    if (confirmTimerRef.current !== null) {
      window.clearTimeout(confirmTimerRef.current)
      confirmTimerRef.current = null
    }
  }, [])

  const scheduleManualHintCheck = useCallback(() => {
    clearConfirmTimer()
    confirmTimerRef.current = window.setTimeout(() => {
      if (!mountedRef.current) return
      if (!isPlayingRef.current) {
        setNeedsManualTap(true)
        setIsDrawerOpen(true)
      }
    }, 1400)
  }, [clearConfirmTimer])

  useEffect(() => {
    mountedRef.current = true
    const targetEl = containerRef.current
    if (!targetEl) return

    const initController = (IFrameAPI: SpotifyIFrameAPI) => {
      if (!mountedRef.current || !containerRef.current || controllerRef.current) return
      try {
        IFrameAPI.createController(
          containerRef.current,
          {
            uri: SPOTIFY_TRACKS[trackIndexRef.current].spotifyUri,
            width: '100%',
            height: 80,
            theme: '0',
          },
          (controller) => {
            if (!mountedRef.current) {
              controller.destroy()
              return
            }
            controllerRef.current = controller

            controller.addListener('ready', () => {
              if (!mountedRef.current) return
              setIsReady(true)
            })

            controller.addListener('playback_started', () => {
              if (!mountedRef.current) return
              isPlayingRef.current = true
              setIsPlaying(true)
              setHasConfirmedPlayback(true)
              setNeedsManualTap(false)
              clearConfirmTimer()
            })

            controller.addListener('playback_update', (e) => {
              if (!mountedRef.current) return
              const paused = e?.data?.isPaused ?? true
              isPlayingRef.current = !paused
              setIsPlaying(!paused)
              if (!paused) {
                setHasConfirmedPlayback(true)
                setNeedsManualTap(false)
                clearConfirmTimer()
              }
            })

            setIsReady(true)
          },
        )
      } catch {
        setEmbedFallback(true)
      }
    }

    if (window.__spotifyIframeApi) {
      initController(window.__spotifyIframeApi)
    } else {
      window.onSpotifyIframeApiReady = (IFrameAPI) => {
        window.__spotifyIframeApi = IFrameAPI
        initController(IFrameAPI)
      }

      const existing = document.querySelector<HTMLScriptElement>(
        'script[src="https://open.spotify.com/embed/iframe-api/v1"]',
      )
      if (!existing) {
        const script = document.createElement('script')
        script.src = 'https://open.spotify.com/embed/iframe-api/v1'
        script.async = true
        script.onerror = () => {
          if (mountedRef.current) {
            setEmbedFallback(true)
            setIsDrawerOpen(true)
          }
        }
        document.body.appendChild(script)
      }
    }

    return () => {
      mountedRef.current = false
      clearConfirmTimer()
      if (controllerRef.current) {
        try {
          controllerRef.current.destroy()
        } catch {
          // ignore cleanup failure
        }
        controllerRef.current = null
      }
    }
  }, [clearConfirmTimer])

  const selectTrack = useCallback(
    (index: number, attemptPlay = false) => {
      const clamped = Math.max(0, Math.min(SPOTIFY_TRACKS.length - 1, index))
      const changed = clamped !== trackIndexRef.current
      trackIndexRef.current = clamped
      setTrackIndex(clamped)

      const ctrl = controllerRef.current
      if (!ctrl) {
        if (attemptPlay && wantsPlaybackRef.current) setIsDrawerOpen(true)
        return
      }

      if (changed) {
        ctrl.loadUri(SPOTIFY_TRACKS[clamped].spotifyUri)
      }
      if (attemptPlay) {
        wantsPlaybackRef.current = true
        ctrl.play()
        scheduleManualHintCheck()
      }
    },
    [scheduleManualHintCheck],
  )

  const startMusicFromTap = useCallback(
    (index = 0) => {
      wantsPlaybackRef.current = true
      const clamped = Math.max(0, Math.min(SPOTIFY_TRACKS.length - 1, index))
      const changed = clamped !== trackIndexRef.current
      trackIndexRef.current = clamped
      setTrackIndex(clamped)

      const ctrl = controllerRef.current
      if (ctrl) {
        if (changed) {
          ctrl.loadUri(SPOTIFY_TRACKS[clamped].spotifyUri)
        }
        ctrl.play()
        scheduleManualHintCheck()
      } else {
        setNeedsManualTap(true)
        setIsDrawerOpen(true)
      }
    },
    [scheduleManualHintCheck],
  )

  const togglePlay = useCallback(() => {
    const ctrl = controllerRef.current
    if (!ctrl) {
      setIsDrawerOpen((prev) => !prev)
      return
    }
    if (isPlayingRef.current) {
      wantsPlaybackRef.current = false
      ctrl.pause()
      clearConfirmTimer()
    } else {
      wantsPlaybackRef.current = true
      ctrl.play()
      scheduleManualHintCheck()
    }
  }, [clearConfirmTimer, scheduleManualHintCheck])

  const pauseForEnding = useCallback(() => {
    wantsPlaybackRef.current = false
    clearConfirmTimer()
    const ctrl = controllerRef.current
    if (ctrl && isPlayingRef.current) {
      ctrl.pause()
    }
  }, [clearConfirmTimer])

  return {
    containerRef,
    currentTrack: SPOTIFY_TRACKS[trackIndex],
    trackIndex,
    isReady,
    isPlaying,
    hasConfirmedPlayback,
    needsManualTap,
    embedFallback,
    isDrawerOpen,
    setIsDrawerOpen,
    startMusicFromTap,
    selectTrack,
    togglePlay,
    pauseForEnding,
  }
}
