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
  setSlotRef: (index: number) => (el: HTMLDivElement | null) => void
  currentTrack: SpotifyTrack
  trackIndex: number
  isPlaying: boolean
  isTransitioning: boolean
  needsManualTap: boolean
  embedFallback: boolean
  dismissManualTap: () => void
  startMusicFromTap: (index?: number) => void
  selectTrack: (index: number, attemptPlay?: boolean) => void
  togglePlay: () => void
  pauseForEnding: () => void
}

export function useSpotifyPlayer(): SpotifyPlayerState {
  const slotRefs = useRef<(HTMLDivElement | null)[]>([])
  const controllersRef = useRef<(SpotifyEmbedController | null)[]>([])
  const playingByIndexRef = useRef<boolean[]>(SPOTIFY_TRACKS.map(() => false))
  const mountedRef = useRef(true)
  const confirmTimerRef = useRef<number | null>(null)
  const handoffTimerRef = useRef<number | null>(null)
  const transitionAnimTimerRef = useRef<number | null>(null)
  const trackIndexRef = useRef(2)
  const wantsPlaybackRef = useRef(false)

  const [trackIndex, setTrackIndex] = useState(2)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [needsManualTap, setNeedsManualTap] = useState(false)
  const [embedFallback, setEmbedFallback] = useState(false)

  const setSlotRef = useCallback(
    (index: number) => (el: HTMLDivElement | null) => {
      slotRefs.current[index] = el
    },
    [],
  )

  const clearTimers = useCallback(() => {
    if (confirmTimerRef.current !== null) {
      window.clearTimeout(confirmTimerRef.current)
      confirmTimerRef.current = null
    }
    if (handoffTimerRef.current !== null) {
      window.clearTimeout(handoffTimerRef.current)
      handoffTimerRef.current = null
    }
    if (transitionAnimTimerRef.current !== null) {
      window.clearTimeout(transitionAnimTimerRef.current)
      transitionAnimTimerRef.current = null
    }
  }, [])

  const scheduleManualHintCheck = useCallback((expectedIndex: number) => {
    if (confirmTimerRef.current !== null) {
      window.clearTimeout(confirmTimerRef.current)
    }
    confirmTimerRef.current = window.setTimeout(() => {
      if (!mountedRef.current) return
      if (!playingByIndexRef.current[expectedIndex] && wantsPlaybackRef.current) {
        setNeedsManualTap(true)
      }
    }, 1500)
  }, [])

  useEffect(() => {
    mountedRef.current = true

    const initControllers = (IFrameAPI: SpotifyIFrameAPI) => {
      SPOTIFY_TRACKS.forEach((track, idx) => {
        const el = slotRefs.current[idx]
        if (!mountedRef.current || !el || controllersRef.current[idx]) return

        try {
          IFrameAPI.createController(
            el,
            {
              uri: track.spotifyUri,
              width: '100%',
              height: 152,
              theme: '0',
            },
            (controller) => {
              if (!mountedRef.current) {
                controller.destroy()
                return
              }
              controllersRef.current[idx] = controller

              controller.addListener('playback_started', () => {
                if (!mountedRef.current) return
                playingByIndexRef.current[idx] = true
                if (idx === trackIndexRef.current) {
                  setIsPlaying(true)
                  setNeedsManualTap(false)
                  if (confirmTimerRef.current !== null) {
                    window.clearTimeout(confirmTimerRef.current)
                    confirmTimerRef.current = null
                  }
                }
              })

              controller.addListener('playback_update', (e) => {
                if (!mountedRef.current) return
                const paused = e?.data?.isPaused ?? true
                playingByIndexRef.current[idx] = !paused
                if (idx === trackIndexRef.current) {
                  setIsPlaying(!paused)
                  if (!paused) {
                    setNeedsManualTap(false)
                    if (confirmTimerRef.current !== null) {
                      window.clearTimeout(confirmTimerRef.current)
                      confirmTimerRef.current = null
                    }
                  }
                }
              })
            },
          )
        } catch {
          setEmbedFallback(true)
        }
      })
    }

    if (window.__spotifyIframeApi) {
      initControllers(window.__spotifyIframeApi)
    } else {
      window.onSpotifyIframeApiReady = (IFrameAPI) => {
        window.__spotifyIframeApi = IFrameAPI
        initControllers(IFrameAPI)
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
          }
        }
        document.body.appendChild(script)
      }
    }

    return () => {
      mountedRef.current = false
      clearTimers()
      controllersRef.current.forEach((ctrl) => {
        if (!ctrl) return
        try {
          ctrl.destroy()
        } catch {
          // ignore cleanup errors
        }
      })
      controllersRef.current = []
    }
  }, [clearTimers])

  const selectTrack = useCallback(
    (index: number, attemptPlay = false) => {
      const clamped = Math.max(0, Math.min(SPOTIFY_TRACKS.length - 1, index))
      const prevIndex = trackIndexRef.current
      if (clamped === prevIndex) {
        if (attemptPlay && !playingByIndexRef.current[clamped]) {
          wantsPlaybackRef.current = true
          const ctrl = controllersRef.current[clamped]
          if (ctrl) {
            ctrl.play()
            scheduleManualHintCheck(clamped)
          } else {
            setNeedsManualTap(true)
          }
        }
        return
      }

      trackIndexRef.current = clamped
      setTrackIndex(clamped)
      setNeedsManualTap(false)
      setIsTransitioning(true)

      if (transitionAnimTimerRef.current !== null) {
        window.clearTimeout(transitionAnimTimerRef.current)
      }
      transitionAnimTimerRef.current = window.setTimeout(() => {
        if (mountedRef.current) setIsTransitioning(false)
      }, 480)

      const nextCtrl = controllersRef.current[clamped]
      const prevCtrl = controllersRef.current[prevIndex]

      if (attemptPlay) {
        wantsPlaybackRef.current = true
        if (nextCtrl) {
          // Start the preloaded target track synchronously in the user's tap,
          // then pause the previous track slightly after for a smooth handoff.
          nextCtrl.play()
          scheduleManualHintCheck(clamped)
        } else {
          setNeedsManualTap(true)
        }
      } else {
        setIsPlaying(playingByIndexRef.current[clamped])
      }

      if (handoffTimerRef.current !== null) {
        window.clearTimeout(handoffTimerRef.current)
      }
      handoffTimerRef.current = window.setTimeout(() => {
        if (prevCtrl && playingByIndexRef.current[prevIndex]) {
          prevCtrl.pause()
        }
      }, 240)
    },
    [scheduleManualHintCheck],
  )

  const startMusicFromTap = useCallback(
    (index = 2) => {
      wantsPlaybackRef.current = true
      const clamped = Math.max(0, Math.min(SPOTIFY_TRACKS.length - 1, index))
      trackIndexRef.current = clamped
      setTrackIndex(clamped)

      const ctrl = controllersRef.current[clamped]
      if (ctrl) {
        ctrl.play()
        scheduleManualHintCheck(clamped)
      } else {
        setNeedsManualTap(true)
      }
    },
    [scheduleManualHintCheck],
  )

  const togglePlay = useCallback(() => {
    const idx = trackIndexRef.current
    const ctrl = controllersRef.current[idx]
    if (!ctrl) {
      setNeedsManualTap((prev) => !prev)
      return
    }
    if (playingByIndexRef.current[idx]) {
      wantsPlaybackRef.current = false
      ctrl.pause()
      if (confirmTimerRef.current !== null) {
        window.clearTimeout(confirmTimerRef.current)
      }
    } else {
      wantsPlaybackRef.current = true
      ctrl.play()
      scheduleManualHintCheck(idx)
    }
  }, [scheduleManualHintCheck])

  const pauseForEnding = useCallback(() => {
    wantsPlaybackRef.current = false
    clearTimers()
    controllersRef.current.forEach((ctrl, idx) => {
      if (ctrl && playingByIndexRef.current[idx]) {
        ctrl.pause()
      }
    })
  }, [clearTimers])

  const dismissManualTap = useCallback(() => {
    setNeedsManualTap(false)
  }, [])

  return {
    setSlotRef,
    currentTrack: SPOTIFY_TRACKS[trackIndex],
    trackIndex,
    isPlaying,
    isTransitioning,
    needsManualTap,
    embedFallback,
    dismissManualTap,
    startMusicFromTap,
    selectTrack,
    togglePlay,
    pauseForEnding,
  }
}
