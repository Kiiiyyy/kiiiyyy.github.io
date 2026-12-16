import { computed, readonly, ref, watch } from 'vue'
import { messages } from '../i18n/messages.js'

const STORAGE_KEY = 'portfolio-locale'
const detectLocale = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'id' || saved === 'en') return saved
  } catch { /* Storage may be disabled. */ }
  try {
    return typeof navigator === 'undefined' ? 'id' : (navigator.language || '').toLowerCase().startsWith('id') ? 'id' : 'en'
  } catch { return 'id' }
}

const localeState = ref(detectLocale())
watch(localeState, (value) => {
  try { localStorage.setItem(STORAGE_KEY, value) } catch { /* Storage may be disabled. */ }
  try { if (typeof document !== 'undefined') document.documentElement.lang = value } catch { /* DOM may be unavailable. */ }
}, { immediate: true })

const lookup = (root, path) => path.split('.').reduce((value, key) => value?.[key], root)
export function useLocale() {
  const setLocale = (lang) => { if (lang === 'id' || lang === 'en') localeState.value = lang }
  const t = (path, params = {}) => {
    const value = lookup(messages[localeState.value], path) ?? lookup(messages.id, path)
    if (typeof value !== 'string') return path
    return value.replace(/\{([^}]+)\}/g, (_, key) => String(params[key] ?? `{${key}}`))
  }
  const pickLocalized = (value, requestedLocale = localeState.value) => {
    if (value == null) return ''
    if (typeof value !== 'object' || Array.isArray(value)) return value
    if (!('id' in value) && !('en' in value)) return value
    const localized = value[requestedLocale] ?? value.id ?? value.en
    return localized == null ? '' : localized
  }
  return { locale: readonly(localeState), isId: computed(() => localeState.value === 'id'), isEn: computed(() => localeState.value === 'en'), setLocale, toggleLocale: () => setLocale(localeState.value === 'id' ? 'en' : 'id'), t, pickLocalized }
}
