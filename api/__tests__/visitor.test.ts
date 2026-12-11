import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  extractTrustedClientIp,
  formatWibVisitTime,
  GET,
  parseUserAgent,
  POST,
} from '../visitor'

describe('Vercel /api/visitor serverless handler', () => {
  const originalEnv = process.env

  beforeEach(() => {
    vi.restoreAllMocks()
    process.env = {
      ...originalEnv,
      DISCORD_WEBHOOK_URL: 'https://discord.com/api/webhooks/test-id/test-token',
      IPINFO_TOKEN: 'test-ipinfo-secret-token',
    }
  })

  afterEach(() => {
    process.env = originalEnv
  })

  it('prioritizes trusted Vercel IP forwarding headers over generic or spoofable headers', () => {
    const headers = new Headers({
      'x-vercel-forwarded-for': '114.122.10.20, 10.0.0.1',
      'x-real-ip': '203.0.113.5',
      'x-forwarded-for': '198.51.100.9',
      'x-client-ip': '9.9.9.9',
    })
    expect(extractTrustedClientIp(headers)).toBe('114.122.10.20')

    const fallbackHeaders = new Headers({
      'x-real-ip': '::ffff:36.80.12.34',
    })
    expect(extractTrustedClientIp(fallbackHeaders)).toBe('36.80.12.34')

    const missingHeaders = new Headers({
      'x-client-ip': '8.8.8.8',
    })
    expect(extractTrustedClientIp(missingHeaders)).toBe('Unknown')
  })

  it('parses browser, OS, and device types accurately without inventing missing data', () => {
    expect(
      parseUserAgent(
        'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36',
        '?1',
      ),
    ).toEqual({
      device: 'Mobile',
      browser: 'Chrome',
      os: 'Android 14',
    })

    expect(
      parseUserAgent(
        'Mozilla/5.0 (iPad; CPU OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1',
        '?0',
      ),
    ).toEqual({
      device: 'Tablet',
      browser: 'Safari',
      os: 'iOS 17.4',
    })

    expect(
      parseUserAgent(
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36 Edg/125.0.0.0',
        '?0',
      ),
    ).toEqual({
      device: 'Desktop',
      browser: 'Microsoft Edge',
      os: 'Windows 10/11',
    })

    expect(parseUserAgent(null, null)).toEqual({
      device: 'Unknown',
      browser: 'Unknown',
      os: 'Unknown',
    })
  })

  it('formats visit time in Asia/Jakarta (WIB)', () => {
    // 2026-12-11T06:54:39.000Z === 2026-12-11 13:54:39 WIB
    const formatted = formatWibVisitTime(new Date('2026-12-11T06:54:39.000Z'))
    expect(formatted).toContain('11 Dec 2026')
    expect(formatted).toContain('13:54:39 WIB')
  })

  it('fetches IPinfo geolocation and posts structured Discord embed', async () => {
    const fetchMock = vi.fn(async (url: string | URL | Request, init?: RequestInit) => {
      const urlStr = String(url)
      if (urlStr.startsWith('https://ipinfo.io/')) {
        expect(urlStr).toBe('https://ipinfo.io/114.122.10.20/json')
        expect((init?.headers as Record<string, string>)?.Authorization).toBe(
          'Bearer test-ipinfo-secret-token',
        )
        return new Response(
          JSON.stringify({
            ip: '114.122.10.20',
            city: 'Bandung',
            region: 'West Java',
            country: 'ID',
            org: 'AS7713 PT Telekomunikasi Indonesia',
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        )
      }
      if (urlStr === 'https://discord.com/api/webhooks/test-id/test-token') {
        const payload = JSON.parse(String(init?.body))
        expect(payload.username).toBe('Cyel Letter Monitor')
        expect(payload.embeds[0].title).toBe('Someone Opened Your Letter!')
        expect(payload.embeds[0].footer.text).toBe('Cyel Letter Monitoring System')
        expect(payload.embeds[0].timestamp).toBeTruthy()

        const fields = payload.embeds[0].fields as Array<{ name: string; value: string }>
        const findField = (needle: string) => fields.find((f) => f.name.includes(needle))?.value

        expect(findField('IP Address')).toBe('114.122.10.20')
        expect(findField('Country')).toContain('Indonesia')
        expect(findField('Location')).toBe('Bandung, West Java')
        expect(findField('ISP')).toBe('AS7713 PT Telekomunikasi Indonesia')
        expect(findField('Device')).toBe('Mobile')
        expect(findField('Browser')).toBe('Chrome')
        expect(findField('Operating System')).toBe('Android 14')
        expect(findField('Visited Page')).toBe('/?date=2026-12-11')
        expect(findField('Referrer')).toBe('https://discord.com/')
        expect(findField('Visit Time (WIB)')).toContain('WIB')

        return new Response(null, { status: 204 })
      }
      throw new Error(`Unexpected URL: ${urlStr}`)
    })

    vi.stubGlobal('fetch', fetchMock)

    const req = new Request('https://cyell.vercel.app/api/visitor', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-vercel-forwarded-for': '114.122.10.20',
        'user-agent':
          'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/124.0 Mobile Safari/537.36',
      },
      body: JSON.stringify({
        page: '/?date=2026-12-11',
        referrer: 'https://discord.com/',
      }),
    })

    const res = await POST(req)
    expect(res.status).toBe(200)
    expect(res.headers.get('cache-control')).toContain('no-store')
    expect(await res.json()).toEqual({ ok: true, notified: true })
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('still sends Discord notification with Unknown location when IPinfo fails', async () => {
    const fetchMock = vi.fn(async (url: string | URL | Request, init?: RequestInit) => {
      const urlStr = String(url)
      if (urlStr.startsWith('https://ipinfo.io/')) {
        throw new Error('IPinfo timeout')
      }
      const payload = JSON.parse(String(init?.body))
      const fields = payload.embeds[0].fields as Array<{ name: string; value: string }>
      const findField = (needle: string) => fields.find((f) => f.name.includes(needle))?.value

      expect(findField('IP Address')).toBe('203.0.113.42')
      expect(findField('Location')).toBe('Unknown')
      expect(findField('ISP')).toBe('Unknown')
      expect(findField('Referrer')).toBe('Unknown')
      return new Response(null, { status: 204 })
    })

    vi.stubGlobal('fetch', fetchMock)

    const req = new Request('https://cyell.vercel.app/api/visitor', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-real-ip': '203.0.113.42',
      },
      body: JSON.stringify({ page: '/', referrer: '' }),
    })

    const res = await POST(req)
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ ok: true, notified: true })
  })

  it('fails gracefully and never leaks secrets when Discord webhook fails', async () => {
    const fetchMock = vi.fn(async () => {
      throw new Error('Discord network failure')
    })
    vi.stubGlobal('fetch', fetchMock)

    const req = new Request('https://cyell.vercel.app/api/visitor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page: '/' }),
    })

    const res = await POST(req)
    expect(res.status).toBe(200)
    const text = await res.text()
    expect(JSON.parse(text)).toEqual({ ok: false, notified: false })
    expect(text).not.toContain('test-token')
    expect(text).not.toContain('test-ipinfo-secret-token')
  })

  it('responds cleanly on GET health check without firing Discord webhook', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    const res = await GET()
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ ok: true, service: 'Cyel Letter Monitor' })
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
