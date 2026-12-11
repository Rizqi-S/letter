export interface PhotoItem {
  id: number
  label: string
  url: string
  rotation: number
  size: 'sm' | 'md' | 'lg'
  tapeColor: 'pink' | 'peach' | 'lavender' | 'cream'
  tapeTilt: number
  sticker: 'heart' | 'star' | 'flower' | 'ribbon' | 'sparkle'
}

/**
 * All 12 supplied Google Photos URLs preserved verbatim.
 * Note: Testing direct requests to photos.fife.usercontent.google.com/pw/... returns
 * HTTP 403 Forbidden without an authenticated Google Photos session cookie.
 * Replace `url` values with public direct image URLs or local files in `/photos/`
 * when ready for public deployment.
 */
export const GALLERY_PHOTOS: readonly PhotoItem[] = [
  {
    id: 1,
    label: '#01',
    url: 'https://photos.fife.usercontent.google.com/pw/AP1GczPzmxqhZySSGaxrjuPk5D8bQY3SOc9kiskdUMcffP4dzgyAbBT3kqckpA=w576-h970-s-no-gm?authuser=0',
    rotation: -3,
    size: 'lg',
    tapeColor: 'pink',
    tapeTilt: -6,
    sticker: 'heart',
  },
  {
    id: 2,
    label: '#02',
    url: 'https://photos.fife.usercontent.google.com/pw/AP1GczORcefQ3V2RW2PVscOAdPmwJXv96yav4QBetN4v-S8_HE6VcMqVaqIoNw=w544-h970-s-no-gm?authuser=0',
    rotation: 2.5,
    size: 'md',
    tapeColor: 'lavender',
    tapeTilt: 5,
    sticker: 'star',
  },
  {
    id: 3,
    label: '#03',
    url: 'https://photos.fife.usercontent.google.com/pw/AP1GczP7zorf3uX3n8i10IpGlDbdDpvx2DvOd9dHrXmi4pGqATXH0SMc0w6C4Q=w571-h970-s-no-gm?authuser=0',
    rotation: -1.8,
    size: 'sm',
    tapeColor: 'peach',
    tapeTilt: -4,
    sticker: 'flower',
  },
  {
    id: 4,
    label: '#04',
    url: 'https://photos.fife.usercontent.google.com/pw/AP1GczNTpuPdp-cKBEN6sWizmip6EvnEeThCtWuVGunlcTBen9uQyYGCXSs4Yg=w538-h970-s-no-gm?authuser=0',
    rotation: 3.2,
    size: 'md',
    tapeColor: 'cream',
    tapeTilt: 8,
    sticker: 'ribbon',
  },
  {
    id: 5,
    label: '#05',
    url: 'https://photos.fife.usercontent.google.com/pw/AP1GczO1EiG6Tvmzoc_NfygAtWAllMQQFSCcu0Haa_KeqbL8iEoR7KFB344N3g=w546-h970-s-no-gm?authuser=0',
    rotation: -2.4,
    size: 'lg',
    tapeColor: 'pink',
    tapeTilt: -7,
    sticker: 'sparkle',
  },
  {
    id: 6,
    label: '#06',
    url: 'https://photos.fife.usercontent.google.com/pw/AP1GczPacC2F7puFH8EQYkTJxu4wSSBrIEuxb4k-_45sO4Kz9pAG0I3oIH1Slg=w534-h970-s-no-gm?authuser=0',
    rotation: 1.9,
    size: 'sm',
    tapeColor: 'lavender',
    tapeTilt: 4,
    sticker: 'heart',
  },
  {
    id: 7,
    label: '#07',
    url: 'https://photos.fife.usercontent.google.com/pw/AP1GczOjqutGlFpt0Tx3hWWdTbWihP1BCNBXR7wL5UiSvfNdOqa2AmnLyoLLMA=w541-h970-s-no-gm?authuser=0',
    rotation: -3.4,
    size: 'md',
    tapeColor: 'peach',
    tapeTilt: -5,
    sticker: 'flower',
  },
  {
    id: 8,
    label: '#08',
    url: 'https://photos.fife.usercontent.google.com/pw/AP1GczMWJAAI-iBX35eqBBl9kd5FSsKaRl1DAvQ5xfNhqjqTzZnaGoZNBOhmAA=w700-h970-s-no-gm?authuser=0',
    rotation: 2.2,
    size: 'lg',
    tapeColor: 'pink',
    tapeTilt: 6,
    sticker: 'ribbon',
  },
  {
    id: 9,
    label: '#09',
    url: 'https://photos.fife.usercontent.google.com/pw/AP1GczP7V-HbHvgKQ62ENRFvRrukmrtSz6Tqt9qkgCj2mTMNumb2jA6APO47mw=w534-h970-s-no-gm?authuser=0',
    rotation: -1.6,
    size: 'sm',
    tapeColor: 'cream',
    tapeTilt: -6,
    sticker: 'star',
  },
  {
    id: 10,
    label: '#10',
    url: 'https://photos.fife.usercontent.google.com/pw/AP1GczMq-SmcGdrBf9weh_NGmnjUofhRu5y5rfIMmLjTMPxkjNDR23junzziYg=w700-h970-s-no-gm?authuser=0',
    rotation: 2.8,
    size: 'md',
    tapeColor: 'lavender',
    tapeTilt: 7,
    sticker: 'sparkle',
  },
  {
    id: 11,
    label: '#11',
    url: 'https://photos.fife.usercontent.google.com/pw/AP1GczNhpO-8oFddx2H9OBNZfOarjFJwN-BVvbgM49ERjU4oENqiofjxmIy5aQ=w545-h970-s-no-gm?authuser=0',
    rotation: -2.9,
    size: 'md',
    tapeColor: 'peach',
    tapeTilt: -4,
    sticker: 'heart',
  },
  {
    id: 12,
    label: '#12',
    url: 'https://photos.fife.usercontent.google.com/pw/AP1GczPIE6U6EhWnDl13W_e11-ukn-n-XCfdTfwkCnDmBS30Tb9csCXbDuoBdw=w545-h970-s-no-gm?authuser=0',
    rotation: 1.7,
    size: 'lg',
    tapeColor: 'pink',
    tapeTilt: 5,
    sticker: 'flower',
  },
]
