import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import AuroraCanvas from '../components/AuroraCanvas.vue'
import { runViewTransition } from '../composables/useMotion.js'
import { useProjectModal } from '../composables/useProjectModal.js'

describe('motion architecture fallbacks', () => {
  afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals() })

  it('mounts AuroraCanvas safely in jsdom and selects CSS fallback', async () => {
    vi.stubGlobal('requestAnimationFrame', vi.fn(() => 1))
    const wrapper = mount(AuroraCanvas)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.aurora-fallback').exists()).toBe(true)
    wrapper.unmount()
  })

  it('runs view updates synchronously without API or under reduced motion', async () => {
    const fn = vi.fn()
    expect(runViewTransition(fn)).toBeUndefined()
    expect(fn).toHaveBeenCalledOnce()
    const media = vi.fn((query) => ({ matches: query.includes('reduced-motion'), addEventListener() {}, removeEventListener() {} }))
    vi.stubGlobal('matchMedia', media)
    vi.resetModules()
    const { runViewTransition: reducedTransition } = await import('../composables/useMotion.js')
    const reducedFn = vi.fn()
    expect(reducedTransition(reducedFn)).toBeUndefined()
    expect(reducedFn).toHaveBeenCalledOnce()
  })

  it('preserves valid and invalid project deep-link behavior', () => {
    const modal = useProjectModal()
    history.replaceState(null, '', '/?project=ikte-portal')
    modal.syncFromUrl()
    expect(modal.selectedProject.value?.slug).toBe('ikte-portal')
    history.replaceState(null, '', '/?project=invalid-slug')
    modal.syncFromUrl()
    expect(modal.selectedProject.value).toBeNull()
    expect(location.search).toBe('')
  })
})
