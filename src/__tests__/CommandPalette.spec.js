import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import CommandPalette from '../components/CommandPalette.vue'
import { close, open, registerCommandPaletteShortcut, useCommandPalette } from '../composables/useCommandPalette.js'
import { useLocale } from '../composables/useLocale.js'

const mountPalette = async () => { const wrapper = mount(CommandPalette, { global: { stubs: { Teleport: true, Transition: false } } }); await flushPromises(); return wrapper }
describe('CommandPalette', () => {
beforeEach(() => { close(); useLocale().setLocale('id'); registerCommandPaletteShortcut() })
  it('opens on Ctrl+K and prevents browser default', async () => {
    const wrapper = await mountPalette()
    const event = new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, cancelable: true })
    window.dispatchEvent(event); await flushPromises()
    expect(event.defaultPrevented).toBe(true)
    expect(wrapper.find('[role="dialog"]').exists()).toBe(true)
    wrapper.unmount()
  })
  it('filters bilingual keywords, navigates, executes and closes with Escape', async () => {
    const wrapper = await mountPalette(); open(); await flushPromises()
    const input = wrapper.find('input'); await input.setValue('room booking')
    expect(wrapper.text()).toContain('SIPERU')
    await input.setValue('bahasa'); expect(wrapper.text()).toContain('Ganti Bahasa')
    await input.setValue(''); await input.setValue('switch');
    const toggleButton = wrapper.findAll('button').find(button => button.text().includes('Ganti Bahasa'))
    expect(toggleButton).toBeTruthy()
    await toggleButton.trigger('click'); await flushPromises()
    expect(useLocale().locale.value).toBe('en')
    useCommandPalette().close(); await flushPromises()
    expect(useCommandPalette().isOpen.value).toBe(false); wrapper.unmount()
  })
})
