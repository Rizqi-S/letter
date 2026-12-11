export interface MemoryNode {
  id: number
  title: string
  dateLabel: string
  story: string
  motif: 'discord' | 'fish' | 'meet' | 'nextday' | 'closer' | 'couple'
  /** Map coordinates in SVG percentage space (viewBox 0 0 360 660) */
  x: number
  y: number
}

export const MEMORY_CHRONOLOGY: readonly MemoryNode[] = [
  {
    id: 1,
    title: 'First Connected',
    dateLabel: 'December 2025',
    story: 'First connected through Discord.',
    motif: 'discord',
    x: 84,
    y: 88,
  },
  {
    id: 2,
    title: 'Fish It Era',
    dateLabel: 'Fish It Era',
    story: 'Cyell asked me to teach her how to play Fish It. No exact personal date is known.',
    motif: 'fish',
    x: 268,
    y: 184,
  },
  {
    id: 3,
    title: 'First Met in Person',
    dateLabel: '15 March 2026',
    story:
      'First met in person, approximately 19:00–23:00. Initially awkward, then became affectionate and closer.',
    motif: 'meet',
    x: 92,
    y: 288,
  },
  {
    id: 4,
    title: 'The Next Day',
    dateLabel: 'The Next Day',
    story: 'Met again. Initially awkward, but I became even more affectionate.',
    motif: 'nextday',
    x: 266,
    y: 386,
  },
  {
    id: 5,
    title: 'Getting Closer',
    dateLabel: 'Getting Closer',
    story: 'We became closer and met more often. No exact date is known.',
    motif: 'closer',
    x: 96,
    y: 484,
  },
  {
    id: 6,
    title: 'Officially Us',
    dateLabel: '28 November 2026',
    story: 'Officially became a couple.',
    motif: 'couple',
    x: 234,
    y: 576,
  },
]
