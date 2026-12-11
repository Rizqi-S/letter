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
    id: '35o9a4iAfLl5jRmqMX9c1D',
    index: 0,
    title: 'Shape of My Heart',
    subtitle: 'Chapter 01 · A Letter for You',
    spotifyUri: 'spotify:track:35o9a4iAfLl5jRmqMX9c1D',
    embedUrl:
      'https://open.spotify.com/embed/track/35o9a4iAfLl5jRmqMX9c1D?utm_source=generator&si=dc86a609e8804970',
    chapterHint: 'Chapter 01',
  },
  {
    id: '1HNkqx9Ahdgi1Ixy2xkKkL',
    index: 1,
    title: 'Photograph',
    subtitle: 'Chapter 02 · Little Moments',
    spotifyUri: 'spotify:track:1HNkqx9Ahdgi1Ixy2xkKkL',
    embedUrl:
      'https://open.spotify.com/embed/track/1HNkqx9Ahdgi1Ixy2xkKkL?utm_source=generator&si=6359bc2171714fd0',
    chapterHint: 'Chapter 02',
  },
  {
    id: '43wROOsAEK0F3Fu46Vjn7W',
    index: 2,
    title: 'Beautiful In White',
    subtitle: 'Chapter 03 · Our Little Story',
    spotifyUri: 'spotify:track:43wROOsAEK0F3Fu46Vjn7W',
    embedUrl:
      'https://open.spotify.com/embed/track/43wROOsAEK0F3Fu46Vjn7W?utm_source=generator&theme=0&si=7caf2b33f7ff4f16',
    chapterHint: 'Music Box & Chapter 03',
  },
  {
    id: '35MvhJkyuiL0AuzvCK3O8M',
    index: 3,
    title: 'words i can never say to u',
    subtitle: 'Chapter 04 · One Last Thing',
    spotifyUri: 'spotify:track:35MvhJkyuiL0AuzvCK3O8M',
    embedUrl:
      'https://open.spotify.com/embed/track/35MvhJkyuiL0AuzvCK3O8M?utm_source=generator&si=0978e43d99dd4ad7',
    chapterHint: 'Chapter 04 & Ending',
  },
]
