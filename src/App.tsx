import { useCallback, useMemo, useState } from 'react'
import { AchievementModal } from './components/AchievementModal'
import { CandleIntro } from './components/CandleIntro'
import { ChapterFourFinal } from './components/ChapterFourFinal'
import { ChapterOneLetter } from './components/ChapterOneLetter'
import { ChapterThreeMap } from './components/ChapterThreeMap'
import { ChapterTwoGallery } from './components/ChapterTwoGallery'
import { CountdownStage } from './components/CountdownStage'
import { FinalEnding } from './components/FinalEnding'
import { GiftBoxStage } from './components/GiftBoxStage'
import { AnyChapterId, MainChapterId, MainMenu } from './components/MainMenu'
import { MusicBoxStage } from './components/MusicBoxStage'
import { MusicPlayerBar } from './components/MusicPlayerBar'
import { FloatingScrapbookBackdrop } from './components/ScrapbookDecor'
import { useSpotifyPlayer } from './hooks/useSpotifyPlayer'
import { getBirthdayPhase, resolveCurrentTimeOffsetMs } from './utils/jakartaTime'

export type AppStage =
  | 'candle_intro'
  | 'countdown'
  | 'gift_box'
  | 'music_box'
  | 'main_menu'
  | 'ch1'
  | 'ch2'
  | 'ch3'
  | 'ch4'
  | 'ending'

interface AppProps {
  /** Optional override for automated tests */
  initialTimeOffsetMs?: number
}

const INITIAL_COMPLETION: Record<MainChapterId, boolean> = {
  ch1: false,
  ch2: false,
  ch3: false,
}

export function App({ initialTimeOffsetMs }: AppProps = {}) {
  const timeOffsetMs = useMemo(() => {
    if (typeof initialTimeOffsetMs === 'number') return initialTimeOffsetMs
    return resolveCurrentTimeOffsetMs(window.location.search)
  }, [initialTimeOffsetMs])

  const [stage, setStage] = useState<AppStage>('candle_intro')
  const [completedChapters, setCompletedChapters] =
    useState<Record<MainChapterId, boolean>>(INITIAL_COMPLETION)
  const [achievementUnlocked, setAchievementUnlocked] = useState(false)
  const [showAchievementPopup, setShowAchievementPopup] = useState(false)
  const [chapterFourCompleted, setChapterFourCompleted] = useState(false)
  const [musicActivated, setMusicActivated] = useState(false)

  const spotify = useSpotifyPlayer()

  const handleCandleComplete = useCallback(() => {
    const phase = getBirthdayPhase(Date.now() + timeOffsetMs)
    if (phase === 'birthday_day') {
      setStage('gift_box')
    } else {
      setStage('countdown')
    }
  }, [timeOffsetMs])

  const handleReadyForGift = useCallback(() => {
    setStage('gift_box')
  }, [])

  const handleGiftOpened = useCallback(() => {
    setStage('music_box')
  }, [])

  const handleTapMusicBox = useCallback(() => {
    setMusicActivated(true)
    spotify.startMusicFromTap(0)
  }, [spotify])

  const handleMusicBoxDone = useCallback(() => {
    setStage('main_menu')
  }, [])

  const handleOpenChapter = useCallback(
    (chapter: AnyChapterId) => {
      if (chapter === 'ch4' && !achievementUnlocked) return

      // Trigger track change synchronously inside the same user tap when navigating
      const shouldResume = spotify.isPlaying || (musicActivated && !spotify.needsManualTap)
      if (chapter === 'ch1') spotify.selectTrack(0, shouldResume)
      else if (chapter === 'ch2' || chapter === 'ch3')
        spotify.selectTrack(1, shouldResume)
      else if (chapter === 'ch4')
        spotify.selectTrack(2, shouldResume)

      setStage(chapter)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [achievementUnlocked, musicActivated, spotify],
  )

  const handleFinishMainChapter = useCallback(
    (chapter: MainChapterId) => {
      const next = { ...completedChapters, [chapter]: true }
      setCompletedChapters(next)
      if (next.ch1 && next.ch2 && next.ch3 && !achievementUnlocked) {
        setAchievementUnlocked(true)
        setShowAchievementPopup(true)
      }
      setStage('main_menu')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [achievementUnlocked, completedChapters],
  )

  const handleBackToMenu = useCallback(() => {
    setStage('main_menu')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleFinishChapterFour = useCallback(() => {
    setChapterFourCompleted(true)
    setStage('ending')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleGentleEndingFadeOut = useCallback(() => {
    spotify.pauseForEnding()
  }, [spotify])

  const handleReplay = useCallback(() => {
    spotify.pauseForEnding()
    setCompletedChapters(INITIAL_COMPLETION)
    setAchievementUnlocked(false)
    setShowAchievementPopup(false)
    setChapterFourCompleted(false)
    setMusicActivated(false)
    setStage('candle_intro')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [spotify])

  const showPlayerBar =
    stage === 'main_menu' ||
    stage === 'ch1' ||
    stage === 'ch2' ||
    stage === 'ch3' ||
    stage === 'ch4' ||
    stage === 'ending'

  return (
    <div
      className={`relative flex min-h-dvh w-full flex-col items-center transition-colors duration-1000 ${
        stage === 'ending'
          ? 'bg-gradient-to-b from-[#FFE4EC] via-[#F8C8D8]/65 to-[#FFF5F5]'
          : 'scrapbook-canvas'
      }`}
    >
      <FloatingScrapbookBackdrop />

      <main className="relative z-10 flex w-full flex-1 flex-col items-center justify-start">
        {stage === 'candle_intro' && <CandleIntro onComplete={handleCandleComplete} />}

        {stage === 'countdown' && (
          <CountdownStage timeOffsetMs={timeOffsetMs} onReadyForGift={handleReadyForGift} />
        )}

        {stage === 'gift_box' && <GiftBoxStage onOpened={handleGiftOpened} />}

        {stage === 'music_box' && (
          <MusicBoxStage
            onTapMusicBox={handleTapMusicBox}
            onFinishTransition={handleMusicBoxDone}
          />
        )}

        {stage === 'main_menu' && (
          <MainMenu
            completedChapters={completedChapters}
            achievementUnlocked={achievementUnlocked}
            chapterFourCompleted={chapterFourCompleted}
            onOpenChapter={handleOpenChapter}
            onOpenEnding={() => setStage('ending')}
          />
        )}

        {stage === 'ch1' && (
          <ChapterOneLetter
            onBack={handleBackToMenu}
            onFinishChapter={() => handleFinishMainChapter('ch1')}
          />
        )}

        {stage === 'ch2' && (
          <ChapterTwoGallery
            onBack={handleBackToMenu}
            onFinishChapter={() => handleFinishMainChapter('ch2')}
          />
        )}

        {stage === 'ch3' && (
          <ChapterThreeMap
            onBack={handleBackToMenu}
            onFinishChapter={() => handleFinishMainChapter('ch3')}
          />
        )}

        {stage === 'ch4' && (
          <ChapterFourFinal
            onBack={handleBackToMenu}
            onFinishChapter={handleFinishChapterFour}
          />
        )}

        {stage === 'ending' && (
          <FinalEnding
            onGentleFadeOutMusic={handleGentleEndingFadeOut}
            onReplay={handleReplay}
          />
        )}
      </main>

      {showAchievementPopup && (
        <AchievementModal
          onOpenChapterFour={() => {
            setShowAchievementPopup(false)
            handleOpenChapter('ch4')
          }}
          onCloseToMenu={() => setShowAchievementPopup(false)}
        />
      )}

      {/* Persistent Spotify Mini Player kept mounted across stages */}
      <MusicPlayerBar
        player={spotify}
        visible={showPlayerBar}
        fadingOut={stage === 'ending'}
      />
    </div>
  )
}

export default App
