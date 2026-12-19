import { afterEach, describe, expect, it, vi } from 'vitest'

describe('useMotion media preference tracking', () => {
  afterEach(() => { vi.resetModules(); vi.unstubAllGlobals() })

  it('tracks reduced motion and fine pointer with removable listeners', async () => {
    const records = new Map()
    vi.stubGlobal('matchMedia', vi.fn((query) => {
      const record = { matches: query.includes('fine'), addEventListener: vi.fn((_, fn) => records.set(query, fn)), removeEventListener: vi.fn() }
      if (query.includes('reduced-motion')) record.matches = false
      records.set(`${query}:media`, record)
      return record
    }))
    const motion = await import('../composables/useMotion.js')
    expect(motion.canUsePointerFX.value).toBe(true)
    const reducedMedia = records.get('(prefers-reduced-motion: reduce):media')
    reducedMedia.matches = true
    records.get('(prefers-reduced-motion: reduce)')()
    expect(motion.prefersReducedMotion.value).toBe(true)
    expect(motion.canUsePointerFX.value).toBe(false)
    motion.cleanupMotionListeners()
    expect(reducedMedia.removeEventListener).toHaveBeenCalledOnce()
    expect(records.get('(pointer: fine):media').removeEventListener).toHaveBeenCalledOnce()
  })
})
