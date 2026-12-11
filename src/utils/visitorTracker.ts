let hasTrackedCurrentPageLoad = false

/**
 * Sends a single non-blocking visitor tracking event per browser page load.
 * Uses an in-memory module flag (never storage/cookies) so React re-renders
 * or StrictMode double-mounts in the same load only send one event, while every
 * fresh page load or reload triggers a new notification.
 */
export function trackVisitorOnce(): void {
  if (typeof window === 'undefined') return
  if (hasTrackedCurrentPageLoad) return

  hasTrackedCurrentPageLoad = true

  const payload = {
    page: `${window.location.pathname}${window.location.search}` || '/',
    referrer: typeof document !== 'undefined' ? document.referrer || '' : '',
  }

  try {
    void fetch('/api/visitor', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {
      // Never block or surface tracking failures to the visitor
    })
  } catch {
    // Ignore synchronous environment errors (e.g. restricted fetch)
  }
}

export function _resetVisitorTrackerForTest(): void {
  hasTrackedCurrentPageLoad = false
}
