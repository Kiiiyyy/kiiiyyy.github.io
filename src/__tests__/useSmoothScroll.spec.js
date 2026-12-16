import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const lenisMock = vi.hoisted(() => ({ stop: vi.fn(), start: vi.fn(), destroy: vi.fn(), raf: vi.fn(), on: vi.fn(), scrollTo: vi.fn() }))
vi.mock('lenis', () => ({ default: class { constructor() { Object.assign(this, lenisMock) } } }))

import { destroySmoothScroll, initSmoothScroll, startScroll, stopScroll } from '../composables/useSmoothScroll.js'

describe('useSmoothScroll lock registry', () => {
  beforeEach(() => {
    vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: false })))
    vi.stubGlobal('requestAnimationFrame', vi.fn(() => 1))
    vi.stubGlobal('cancelAnimationFrame', vi.fn())
    lenisMock.start.mockClear()
    lenisMock.stop.mockClear()
    initSmoothScroll()
  })
  afterEach(() => { destroySmoothScroll(); vi.unstubAllGlobals() })

  it('keeps scrolling stopped until every lock owner releases', () => {
    stopScroll('cmdk')
    stopScroll('modal')
    startScroll('cmdk')
    expect(lenisMock.start).not.toHaveBeenCalled()
    startScroll('modal')
    expect(lenisMock.start).toHaveBeenCalledOnce()
  })

  it('safely resumes when no lock is active', () => {
    expect(() => startScroll('missing')).not.toThrow()
    expect(lenisMock.start).toHaveBeenCalledOnce()
  })
})
