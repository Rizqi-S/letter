export interface SpotifyTrack {
  id: string
  index: number
  title: string
  subtitle: string
  spotifyUri: string
  embedUrl: string
  chapterHint: string
}

export const MENU_TRACK_INDEX = 4

export const SPOTIFY_TRACKS: readonly SpotifyTrack[] = [
  {
    id: '35o9a4iAfLl5jRmqMX9c1D',
    index: 0,
    title: 'Shape of My Heart',
    subtitle: 'Chapter 01 Â· A Letter for You',
    spotifyUri: 'spotify:track:35o9a4iAfLl5jRmqMX9c1D',
    embedUrl: 'https://open.spotify.com/embed/track/35o9a4iAfLl5jRmqMX9c1D?utm_source=generator&si=dc86a609e8804970',
    chapterHint: 'Chapter 01',
  },
  {
    id: '1HNkqx9Ahdgi1Ixy2xkKkL',
    index: 1,
    title: 'Photograph',
    subtitle: 'Chapter 02 Â· Little Moments',
    spotifyUri: 'spotify:track:1HNkqx9Ahdgi1Ixy2xkKkL',
    embedUrl: 'https://open.spotify.com/embed/track/1HNkqx9Ahdgi1Ixy2xkKkL?utm_source=generator&si=6359bc2171714fd0',
    chapterHint: 'Chapter 02',
  },
  {
    id: '5qgf03WNjVRNZOCMvfvbCs',
    index: 2,
    title: 'Journey',
    subtitle: 'Chapter 03 Â· Our Little Story',
    spotifyUri: 'spotify:track:5qgf03WNjVRNZOCMvfvbCs',
    embedUrl: 'https://open.spotify.com/embed/track/5qgf03WNjVRNZOCMvfvbCs?utm_source=generator&si=7530cc831db345e4',
    chapterHint: 'Chapter 03 Â· Journey',
  },
  {
    id: '35MvhJkyuiL0AuzvCK3O8M',
    index: 3,
    title: 'words i can never say to u',
    subtitle: 'Chapter 04 Â· One Last Thing',
    spotifyUri: 'spotify:track:35MvhJkyuiL0AuzvCK3O8M',
    embedUrl: 'https://open.spotify.com/embed/track/35MvhJkyuiL0AuzvCK3O8M?utm_source=generator&si=0978e43d99dd4ad7',
    chapterHint: 'Chapter 04 & Ending',
  },
  {
    id: '0VVD95cRAppHSOGPYrfIG2',
    index: 4,
    title: 'Menu Music',
    subtitle: 'Main Menu Â· Little World',
    spotifyUri: 'spotify:track:0VVD95cRAppHSOGPYrfIG2',
    embedUrl: 'https://open.spotify.com/embed/track/0VVD95cRAppHSOGPYrfIG2?utm_source=generator&si=82dca15ab175449a',
    chapterHint: 'Main Menu',
  },
]
