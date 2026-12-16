import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { nextTick } from 'vue'
import { useLocale } from '../composables/useLocale.js'
import { messages } from '../i18n/messages.js'

const paths = (value, prefix = '') => Object.entries(value).flatMap(([key, child]) => {
  const path = prefix ? `${prefix}.${key}` : key
  return child && typeof child === 'object' && !Array.isArray(child) ? paths(child, path) : [path]
})
describe('useLocale', () => {
  beforeEach(() => { localStorage.clear(); document.documentElement.lang = 'id' })
  afterEach(() => vi.restoreAllMocks())
  it('persists locale, updates document language and toggles', async () => {
    vi.resetModules()
    const { useLocale: freshLocale } = await import('../composables/useLocale.js')
    const locale = freshLocale()
    locale.setLocale('en'); await nextTick(); await new Promise(resolve => setTimeout(resolve, 0))
    expect(locale.locale.value).toBe('en'); expect(localStorage.getItem('portfolio-locale')).toBe('en'); expect(document.documentElement.lang).toBe('en')
    locale.toggleLocale(); await nextTick(); await new Promise(resolve => setTimeout(resolve, 0))
    expect(locale.locale.value).toBe('id'); expect(localStorage.getItem('portfolio-locale')).toBe('id'); expect(document.documentElement.lang).toBe('id')
  })
  it('ignores invalid locales', () => { const l = useLocale(); l.setLocale('en'); l.setLocale('fr'); expect(l.locale.value).toBe('en') })
  it('looks up, interpolates and falls back; localizes strings, arrays and plain values', () => {
    const l = useLocale(); l.setLocale('en')
    expect(l.t('cmdk.language', { locale: 'EN' })).toContain('EN')
    expect(l.t('cmdk.language')).toContain('{locale}')
    expect(l.t('not.a.key')).toBe('not.a.key')
    expect(l.pickLocalized({ id: 'Halo', en: 'Hello' })).toBe('Hello')
    expect(l.pickLocalized({ id: ['A'], en: ['B'] })).toEqual(['B'])
    expect(l.pickLocalized('plain')).toBe('plain')
  })
  it('has identical dictionary paths and no empty string translations', () => {
    expect(paths(messages.id).sort()).toEqual(paths(messages.en).sort())
    for (const lang of ['id', 'en']) for (const path of paths(messages[lang])) {
      const value = path.split('.').reduce((obj, key) => obj[key], messages[lang])
      expect(value, `${lang}.${path}`).not.toBe('')
    }
  })
})
