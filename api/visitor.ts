interface IpInfoPayload {
  ip?: string
  city?: string
  region?: string
  country?: string
  org?: string
  bogon?: boolean
}

interface ClientVisitBody {
  page?: unknown
  referrer?: unknown
}

export interface ParsedDeviceInfo {
  device: 'Desktop' | 'Mobile' | 'Tablet' | 'Unknown'
  browser: string
  os: string
}

const IPINFO_TIMEOUT_MS = 2500
const DISCORD_TIMEOUT_MS = 3500
const SOFT_PINK_EMBED_COLOR = 0xf8c8d8

function getServerEnv(): Record<string, string | undefined> {
  const proc = (
    globalThis as unknown as {
      process?: { env?: Record<string, string | undefined> }
    }
  ).process
  return proc?.env ?? {}
}

function cleanText(value: unknown, fallback = 'Unknown', maxLength = 256): string {
  if (typeof value !== 'string') return fallback
  const sanitized = value.replace(/[\r\n\t]+/g, ' ').trim()
  if (!sanitized) return fallback
  return sanitized.length > maxLength ? `${sanitized.slice(0, maxLength - 1)}…` : sanitized
}

function safeDecodeHeader(value: string | null): string {
  if (!value) return ''
  try {
    return decodeURIComponent(value).trim()
  } catch {
    return value.trim()
  }
}

function normalizeIp(raw: string): string {
  const trimmed = raw.trim()
  if (!trimmed) return ''
  // Strip IPv6-mapped IPv4 prefix if present
  if (trimmed.startsWith('::ffff:')) {
    return trimmed.slice(7)
  }
  return trimmed
}

function isValidPublicIp(ip: string): boolean {
  if (!ip || ip === 'Unknown') return false
  if (
    ip === '127.0.0.1' ||
    ip === '::1' ||
    ip === '0.0.0.0' ||
    ip.startsWith('10.') ||
    ip.startsWith('192.168.') ||
    ip.startsWith('169.254.') ||
    ip.startsWith('fc') ||
    ip.startsWith('fd') ||
    ip.startsWith('fe80:')
  ) {
    return false
  }
  // Check 172.16.0.0 - 172.31.255.255
  if (ip.startsWith('172.')) {
    const secondOctet = Number(ip.split('.')[1])
    if (secondOctet >= 16 && secondOctet <= 31) return false
  }
  // Basic IPv4 or IPv6 character check
  return /^[0-9a-fA-F:.]+$/.test(ip)
}

/**
 * Prioritizes official Vercel proxy forwarding headers to avoid trusting
 * arbitrary spoofable client headers.
 */
export function extractTrustedClientIp(headers: Headers): string {
  const candidates = [
    headers.get('x-vercel-forwarded-for'),
    headers.get('x-real-ip'),
    headers.get('x-forwarded-for'),
  ]

  for (const candidate of candidates) {
    if (!candidate) continue
    const firstEntry = candidate.split(',')[0] ?? ''
    const normalized = normalizeIp(firstEntry)
    if (normalized && /^[0-9a-fA-F:.]+$/.test(normalized)) {
      return normalized
    }
  }

  return 'Unknown'
}

export function parseUserAgent(uaRaw: string | null, chMobile: string | null): ParsedDeviceInfo {
  const ua = (uaRaw ?? '').trim()
  if (!ua) {
    return {
      device: chMobile === '?1' ? 'Mobile' : 'Unknown',
      browser: 'Unknown',
      os: 'Unknown',
    }
  }

  // Device detection (Tablet before Mobile, since many Android tablets include "Android")
  let device: ParsedDeviceInfo['device'] = 'Unknown'
  const isTablet =
    /iPad|Tablet|PlayBook|Silk|Kindle/i.test(ua) ||
    (/Android/i.test(ua) && !/Mobile/i.test(ua)) ||
    /SM-T\d+/i.test(ua)

  const isMobile =
    !isTablet &&
    (/Mobi|iPhone|iPod|Windows Phone|Opera Mini|BlackBerry|webOS/i.test(ua) ||
      (/Android/i.test(ua) && /Mobile/i.test(ua)) ||
      chMobile === '?1')

  if (isTablet) device = 'Tablet'
  else if (isMobile) device = 'Mobile'
  else if (/Windows|Macintosh|Mac OS X|X11|Linux|CrOS/i.test(ua)) device = 'Desktop'

  // Browser detection (specific tokens first)
  let browser = 'Unknown'
  if (/EdgA\/|EdgiOS\/|Edg\//i.test(ua)) browser = 'Microsoft Edge'
  else if (/OPR\/|Opera/i.test(ua)) browser = 'Opera'
  else if (/SamsungBrowser\//i.test(ua)) browser = 'Samsung Internet'
  else if (/UCBrowser\//i.test(ua)) browser = 'UC Browser'
  else if (/Firefox\/|FxiOS\//i.test(ua)) browser = 'Firefox'
  else if (/CriOS\/|Chrome\//i.test(ua)) browser = 'Chrome'
  else if (/Safari\//i.test(ua) && !/Chrome|CriOS|Edg|OPR|SamsungBrowser/i.test(ua)) {
    browser = 'Safari'
  }

  // OS detection
  let os = 'Unknown'
  const androidMatch = ua.match(/Android\s?([\d.]+)?/i)
  const iosMatch = ua.match(/(?:iPhone|iPad|iPod).*?OS\s([\d_]+)/i)
  const winMatch = ua.match(/Windows NT\s([\d.]+)/i)

  if (iosMatch) {
    const version = iosMatch[1]?.replace(/_/g, '.')
    os = version ? `iOS ${version}` : 'iOS'
  } else if (androidMatch) {
    os = androidMatch[1] ? `Android ${androidMatch[1]}` : 'Android'
  } else if (winMatch) {
    os = winMatch[1] === '10.0' ? 'Windows 10/11' : `Windows (NT ${winMatch[1]})`
  } else if (/Windows/i.test(ua)) {
    os = 'Windows'
  } else if (/Mac OS X|Macintosh/i.test(ua)) {
    os = 'macOS'
  } else if (/CrOS/i.test(ua)) {
    os = 'ChromeOS'
  } else if (/Linux/i.test(ua)) {
    os = 'Linux'
  }

  return { device, browser, os }
}

function formatCountryName(countryCodeOrName: string): string {
  const cleaned = cleanText(countryCodeOrName, 'Unknown', 80)
  if (cleaned === 'Unknown') return 'Unknown'
  if (cleaned.length === 2) {
    try {
      const displayNames = new Intl.DisplayNames(['en'], { type: 'region' })
      const fullName = displayNames.of(cleaned.toUpperCase())
      if (fullName && fullName !== cleaned.toUpperCase()) {
        return `${fullName} (${cleaned.toUpperCase()})`
      }
    } catch {
      // ignore DisplayNames errors
    }
  }
  return cleaned
}

export function formatWibVisitTime(date = new Date()): string {
  try {
    const formatted = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date)
    return `${formatted} WIB`
  } catch {
    return `${date.toISOString()} (UTC)`
  }
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number,
): Promise<Response> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    return await fetch(url, { ...init, signal: controller.signal })
  } finally {
    clearTimeout(timer)
  }
}

async function lookupGeo(
  ip: string,
  headers: Headers,
  ipinfoToken?: string,
): Promise<{
  country: string
  region: string
  city: string
  isp: string
}> {
  // Fallback defaults from Vercel Edge Geo headers if available, else Unknown
  const vercelCountry = safeDecodeHeader(headers.get('x-vercel-ip-country'))
  const vercelRegion = safeDecodeHeader(headers.get('x-vercel-ip-country-region'))
  const vercelCity = safeDecodeHeader(headers.get('x-vercel-ip-city'))

  let country = vercelCountry ? formatCountryName(vercelCountry) : 'Unknown'
  let region = cleanText(vercelRegion, 'Unknown', 100)
  let city = cleanText(vercelCity, 'Unknown', 100)
  let isp = 'Unknown'

  if (!isValidPublicIp(ip)) {
    return { country, region, city, isp }
  }

  try {
    const requestHeaders: Record<string, string> = {
      Accept: 'application/json',
    }
    if (ipinfoToken) {
      requestHeaders.Authorization = `Bearer ${ipinfoToken}`
    }

    const res = await fetchWithTimeout(
      `https://ipinfo.io/${encodeURIComponent(ip)}/json`,
      {
        method: 'GET',
        headers: requestHeaders,
      },
      IPINFO_TIMEOUT_MS,
    )

    if (!res.ok) {
      return { country, region, city, isp }
    }

    const data = (await res.json()) as IpInfoPayload
    if (data.bogon) {
      return { country, region, city, isp }
    }

    if (data.country) country = formatCountryName(data.country)
    if (data.region) region = cleanText(data.region, region, 100)
    if (data.city) city = cleanText(data.city, city, 100)
    if (data.org) isp = cleanText(data.org, 'Unknown', 150)
  } catch {
    // Gracefully fall back to whatever info is already available
  }

  return { country, region, city, isp }
}

function formatLocation(city: string, region: string): string {
  if (city !== 'Unknown' && region !== 'Unknown') {
    return city.toLowerCase() === region.toLowerCase() ? city : `${city}, ${region}`
  }
  if (city !== 'Unknown') return city
  if (region !== 'Unknown') return region
  return 'Unknown'
}

function jsonResponse(payload: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
    },
  })
}

export async function GET(): Promise<Response> {
  return jsonResponse({ ok: true, service: 'Cyel Letter Monitor' }, 200)
}

export async function POST(request: Request): Promise<Response> {
  const env = getServerEnv()
  const webhookUrl = env.DISCORD_WEBHOOK_URL?.trim()
  const ipinfoToken = env.IPINFO_TOKEN?.trim()

  let body: ClientVisitBody = {}
  try {
    const contentType = request.headers.get('content-type') ?? ''
    if (contentType.includes('application/json')) {
      body = (await request.json()) as ClientVisitBody
    }
  } catch {
    body = {}
  }

  const ip = extractTrustedClientIp(request.headers)
  const deviceInfo = parseUserAgent(
    request.headers.get('user-agent'),
    request.headers.get('sec-ch-ua-mobile'),
  )
  const visitedPage = cleanText(body.page, '/', 256)
  const referrer = cleanText(body.referrer, 'Unknown', 512)
  const now = new Date()
  const visitTimeWib = formatWibVisitTime(now)

  const geo = await lookupGeo(ip, request.headers, ipinfoToken)
  const location = formatLocation(geo.city, geo.region)

  if (!webhookUrl) {
    // Do not break frontend if webhook secret is not configured yet
    return jsonResponse({ ok: false, notified: false, reason: 'webhook_unconfigured' }, 200)
  }

  const embedPayload = {
    username: 'Cyel Letter Monitor',
    embeds: [
      {
        title: 'Someone Opened Your Letter!',
        description: '💌 A new visit to **A Little World for Cyell** was recorded.',
        color: SOFT_PINK_EMBED_COLOR,
        timestamp: now.toISOString(),
        footer: {
          text: 'Cyel Letter Monitoring System',
        },
        fields: [
          { name: '🌐 IP Address', value: ip, inline: true },
          { name: '🏳️ Country', value: geo.country, inline: true },
          { name: '📍 Location', value: location, inline: true },
          { name: '🏢 ISP', value: geo.isp, inline: true },
          { name: '📱 Device', value: deviceInfo.device, inline: true },
          { name: '🧭 Browser', value: deviceInfo.browser, inline: true },
          { name: '💻 Operating System', value: deviceInfo.os, inline: true },
          { name: '📄 Visited Page', value: visitedPage, inline: true },
          { name: '🔗 Referrer', value: referrer, inline: true },
          { name: '🕒 Visit Time (WIB)', value: visitTimeWib, inline: false },
        ],
      },
    ],
  }

  try {
    const discordRes = await fetchWithTimeout(
      webhookUrl,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(embedPayload),
      },
      DISCORD_TIMEOUT_MS,
    )

    return jsonResponse(
      {
        ok: true,
        notified: discordRes.ok,
      },
      200,
    )
  } catch {
    // Keep website completely unaffected if Discord is unreachable or times out
    return jsonResponse({ ok: false, notified: false }, 200)
  }
}
