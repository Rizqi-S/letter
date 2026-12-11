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
 * All 12 supplied Google Photos lh3 image URLs (verified returning HTTP 200 image/jpeg).
 */
export const GALLERY_PHOTOS: readonly PhotoItem[] = [
  {
    id: 1,
    label: '#01',
    url: 'https://lh3.googleusercontent.com/pw/AP1GczPjPQ2t4OncVQqZIugaEeytn5QCPZ1Azsvp0UZe8xyVDIRc2Q8reCOdYEv40LLwzEqgHRIoahEhQ8AK11k49ELjGnmE_D26_VCIhrZSmhJwD2nCp5A3M7TLGfh_p9HZppL9sjByN5hJ9860dLPapKmgaA=w534-h970-s-no-gm?authuser=0',
    rotation: -3,
    size: 'lg',
    tapeColor: 'pink',
    tapeTilt: -6,
    sticker: 'heart',
  },
  {
    id: 2,
    label: '#02',
    url: 'https://lh3.googleusercontent.com/pw/AP1GczNG3l14VOZRKJPFDTXBZN7xjc4djVyIyCO_Cwjb8RlAHyWQVG9Z-M9C1Lxo2qfxx7023Q11HoP2sf4NZgSLntQfeAof9NfroGzQAJPrBEEWByha6E6i4IHbY1-XOJdMlUWcCV5z6OIutCNJxksqHuNd_A=w541-h970-s-no-gm?authuser=0',
    rotation: 2.5,
    size: 'md',
    tapeColor: 'lavender',
    tapeTilt: 5,
    sticker: 'star',
  },
  {
    id: 3,
    label: '#03',
    url: 'https://lh3.googleusercontent.com/pw/AP1GczPH0CAJe1-5lYjkExp7CrwgIymor46TLVM2eah2M8a2EYidDCIxAPH-O9JCoKhc7YlzIlhAvb_RRQ0xo4gaqEcaiV5Dnc_qjc9n2Qf8lRakejmyUgKR87ane8561me8NkEQ4b7fHQ6ozx24Qt0_lH-XDw=w576-h970-s-no-gm?authuser=0',
    rotation: -1.8,
    size: 'sm',
    tapeColor: 'peach',
    tapeTilt: -4,
    sticker: 'flower',
  },
  {
    id: 4,
    label: '#04',
    url: 'https://lh3.googleusercontent.com/pw/AP1GczNqXf5zLKJ9Ys7VP4MaMHYqL7EvQ0Ybx_SbZ2K2EKrBBo8WZFW8-WBYZB1cw_tx_Wyekx51obp3exc_aFFGSdhcyoOgFlSgx9FhlidByvZn-OqpYeVl9RXHIcPIyQ4n6PJAHltvpy5L8o9Xs8m8pHwwoA=w543-h970-s-no-gm?authuser=0',
    rotation: 3.2,
    size: 'md',
    tapeColor: 'cream',
    tapeTilt: 8,
    sticker: 'ribbon',
  },
  {
    id: 5,
    label: '#05',
    url: 'https://lh3.googleusercontent.com/pw/AP1GczMA2pHGUNvIkARVz7HgeqWuzLh0PVvFo6WCzxN-jsXWNWFzpDrcK-MXSs0rJNVu_0Iuli7IWxBPmBFO-dEfbqLvR65_DyOrXTcx3-4_o1MNp01J6yavCbf7Xhe8VLVzYl5z1dLcL_54IuthJuyXaZ4Vwg=w540-h970-s-no-gm?authuser=0',
    rotation: -2.4,
    size: 'lg',
    tapeColor: 'pink',
    tapeTilt: -7,
    sticker: 'sparkle',
  },
  {
    id: 6,
    label: '#06',
    url: 'https://lh3.googleusercontent.com/pw/AP1GczPFloGARIk9hUpnZ6gjG9pGtcxObpXuHwncjAlk10nTeLfUcVeCi_zCxc4LdqkgyKWImP9PWIWaexK2TrABpRgU6PG3FAvny0yxReuRBp7yHZw5PqWReXt1r9sOm5c7m-1g0qYPia9AgUgacb_M9Y0FEA=w576-h970-s-no-gm?authuser=0',
    rotation: 1.9,
    size: 'sm',
    tapeColor: 'lavender',
    tapeTilt: 4,
    sticker: 'heart',
  },
  {
    id: 7,
    label: '#07',
    url: 'https://lh3.googleusercontent.com/pw/AP1GczMjJA9GxqQfwsa5tr3cQi9t9qjp_KMyHUO_gHIxEZaIf1q2R9cwNq16G1o0sMfbew_59ymWjE4SMw5oDb5U3fIHhzl8iraCWGG9KdawQ8SJZmi_WQb566qsSXMGTREuD1Or41MonPe5llP17uZqeFIuIw=w508-h970-s-no-gm?authuser=0',
    rotation: -3.4,
    size: 'md',
    tapeColor: 'peach',
    tapeTilt: -5,
    sticker: 'flower',
  },
  {
    id: 8,
    label: '#08',
    url: 'https://lh3.googleusercontent.com/pw/AP1GczMWLmU7auT38TydrwXRAq5f8o3-Z2W_E1-SmUs7xi0QGoh9bgHR9MPyI4TkzFFn8Gw9fa2Q2sp_6DX-2Oi9EbOtnF-I6diW_BJ0ICIOrmFsAtyITZRsyML1yjpcnhOEhkriCGGPshueeQla53r6PulK9g=w544-h970-s-no-gm?authuser=0',
    rotation: 2.2,
    size: 'lg',
    tapeColor: 'pink',
    tapeTilt: 6,
    sticker: 'ribbon',
  },
  {
    id: 9,
    label: '#09',
    url: 'https://lh3.googleusercontent.com/pw/AP1GczMd_SSHRejo2sUZ897QPXe4cgk-pJ5ChdE7Sz9UKGGEwkD-HarvMP-pKTahyUzYL4fRpYq16TzAK2lUm59aulS_WiSw2IKJ9DbDjCJt_WGIyRkt_GKvaqSW36bE3qkdy_xN8OfSI5oDY32Iq1ER_SGXQQ=w700-h970-s-no-gm?authuser=0',
    rotation: -1.6,
    size: 'sm',
    tapeColor: 'cream',
    tapeTilt: -6,
    sticker: 'star',
  },
  {
    id: 10,
    label: '#10',
    url: 'https://lh3.googleusercontent.com/pw/AP1GczMr9WREEZq6yUtqq1m1EXN-ZvjF2deWBDGVmo6gApuJQiyyl0R8NmqD_ubWiYHIuwDV1uRCIrR7RRjnE-Napb8lF_Hn0WULHpolA1_HTohBiEvU4zu8L7KE222QzxYzfG5Jt0zroIPToks4IvPMdM0ncg=w700-h970-s-no-gm?authuser=0',
    rotation: 2.8,
    size: 'md',
    tapeColor: 'lavender',
    tapeTilt: 7,
    sticker: 'sparkle',
  },
  {
    id: 11,
    label: '#11',
    url: 'https://lh3.googleusercontent.com/pw/AP1GczN4kOB22d1wQW347CxWXOGR9VNNtKXvlyMOKb-zsNSutNaSt41b3Smb5YRSBteCRJWyR4hpThTNz9_cXIpjc9qTwDgeTwz9WoVg4PTiFXJUVzZqcsvXF2EZPYNK2LceM9kDHKlD7p1uS2lloIlhhu3EOw=w545-h970-s-no-gm?authuser=0',
    rotation: -2.9,
    size: 'md',
    tapeColor: 'peach',
    tapeTilt: -4,
    sticker: 'heart',
  },
  {
    id: 12,
    label: '#12',
    url: 'https://lh3.googleusercontent.com/pw/AP1GczPCQTIx8crmL9Jr47_9_f9jZdnwFdrYVgm83-BOD0eHgnx1IDCRyZ_KfcKSYaOfMoMwWLRu6UoVgGFQKbhYliGTG_FRHtXEYWKGSouqlefHjDzHzY99gOoy_fPNtuEQqCgp0eAGmdmVxarrqzL4K_7hNg=w545-h970-s-no-gm?authuser=0',
    rotation: 1.7,
    size: 'lg',
    tapeColor: 'pink',
    tapeTilt: 5,
    sticker: 'flower',
  },
]
