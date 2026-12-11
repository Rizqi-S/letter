export interface SpotifyTrack {
  id: string
  index: number
  title: string
  subtitle: string
  spotifyUri: string
  embedUrl: string
  chapterHint: string
}

export const SPOTIFY_TRACKS: readonly SpotifyTrack[] = [
  {
    id: '43wROOsAEK0F3Fu46Vjn7W',
    index: 0,
    title: 'Beautiful In White',
    subtitle: 'Track 01 · Main & Letter',
    spotifyUri: 'spotify:track:43wROOsAEK0F3Fu46Vjn7W',
    embedUrl:
      'https://open.spotify.com/embed/track/43wROOsAEK0F3Fu46Vjn7W?utm_source=generator&theme=0&si=7caf2b33f7ff4f16',
    chapterHint: 'Menu & Chapter 01',
  },
  {
    id: '35o9a4iAfLl5jRmqMX9c1D',
    index: 1,
    title: 'Shape of My Heart',
    subtitle: 'Track 02 · Moments & Story',
    spotifyUri: 'spotify:track:35o9a4iAfLl5jRmqMX9c1D',
    embedUrl:
      'https://open.spotify.com/embed/track/35o9a4iAfLl5jRmqMX9c1D?utm_source=generator&si=dc86a609e8804970',
    chapterHint: 'Chapter 02 & 03',
  },
  {
    id: '1HNkqx9Ahdgi1Ixy2xkKkL',
    index: 2,
    title: 'Photograph',
    subtitle: 'Track 03 · One Last Thing',
    spotifyUri: 'spotify:track:1HNkqx9Ahdgi1Ixy2xkKkL',
    embedUrl:
      'https://open.spotify.com/embed/track/1HNkqx9Ahdgi1Ixy2xkKkL?utm_source=generator&si=6359bc2171714fd0',
    chapterHint: 'Chapter 04 & Ending',
  },
]
