import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { _resetVisitorTrackerForTest, trackVisitorOnce } from '../visitorTracker'

describe('visitorTracker client module', () => {
  beforeEach(() => {
    _resetVisitorTrackerForTest()
    vi.restoreAllMocks()
  })

  afterEach(() => {
    _resetVisitorTrackerForTest()
  })

  it('fires exactly one non-blocking POST /api/visitor per page load even across multiple calls', () => {
    const fetchMock = vi.fn(() => Promise.resolve(new Response(null, { status: 200 })))
    vi.stubGlobal('fetch', fetchMock)

    trackVisitorOnce()
    trackVisitorOnce()
    trackVisitorOnce()

    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/visitor',
      expect.objectContaining({
        method: 'POST',
        keepalive: true,
      }),
    )
  })

  it('sends a fresh notification on a new page load (reload simulation)', () => {
    const fetchMock = vi.fn(() => Promise.resolve(new Response(null, { status: 200 })))
    vi.stubGlobal('fetch', fetchMock)

    trackVisitorOnce()
    expect(fetchMock).toHaveBeenCalledTimes(1)

    // Simulate browser reload resetting in-memory module state
    _resetVisitorTrackerForTest()
    trackVisitorOnce()
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('never throws when fetch rejects (e.g., offline or API failure)', () => {
    const fetchMock = vi.fn(() => Promise.reject(new Error('Network down')))
    vi.stubGlobal('fetch', fetchMock)

    expect(() => trackVisitorOnce()).not.toThrow()
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })
})
