<script setup>
import { useLocale } from '../composables/useLocale.js'
const { t, pickLocalized } = useLocale()
import { onUnmounted, ref } from 'vue'
import { useClipboard, useWindowScroll } from '@vueuse/core'
import {
  ArrowUp,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  MessageCircle,
} from 'lucide-vue-next'
import SectionHeader from '../components/ui/SectionHeader.vue'
import BaseButton from '../components/ui/BaseButton.vue'
import { profile } from '../data/profile.js'
import { scrollTo } from '../composables/useSmoothScroll.js'

const socialIcons = {
  'message-circle': MessageCircle,
  instagram: Instagram,
  github: Github,
  linkedin: Linkedin,
}

const getSocialIcon = (icon) => socialIcons[icon] ?? MessageCircle

const whatsapp = profile.socials.find((social) => social.name === 'whatsapp')
const whatsappHref = whatsapp?.href ?? 'https://wa.me/6288213503918'

// Clipboard API bisa tidak tersedia (mis. non-HTTPS / browser lama),
// jadi sediakan fallback textarea + execCommand.
const { copy, isSupported } = useClipboard({ legacy: true })
const copyState = ref('idle')
const copyMessage = ref('')
let resetTimer = null

const fallbackCopy = (text) => {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.top = '-9999px'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()

  const succeeded = document.execCommand('copy')
  document.body.removeChild(textarea)

  if (!succeeded) throw new Error('Copy command failed')
}

const resetCopyState = () => {
  copyState.value = 'idle'
  copyMessage.value = ''
}

const copyEmail = async () => {
  try {
    if (isSupported.value) {
      await copy(profile.email)
    } else {
      fallbackCopy(profile.email)
    }
    copyState.value = 'copied'
    copyMessage.value = t('contact.copySuccess')
  } catch {
    copyState.value = 'error'
    copyMessage.value = t('contact.copyError', { email: profile.email })
  }

  if (resetTimer) clearTimeout(resetTimer)
  resetTimer = setTimeout(resetCopyState, 3000)
}

onUnmounted(() => {
  if (resetTimer) clearTimeout(resetTimer)
})

const { y } = useWindowScroll()

const scrollToTop = () => {
  scrollTo(0)
}

const year = new Date().getFullYear()
</script>

<template>
  <section id="kontak" class="scroll-mt-20 border-t border-navy-800/60 py-20 lg:py-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="bg-navy-900 border border-navy-800 rounded-2xl p-6 sm:p-10">
        <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div class="lg:col-span-7">
      <SectionHeader
              :eyebrow="t('contact.eyebrow')"
              :title="t('contact.title')"
              :description="pickLocalized(profile.availabilityText)"
            />
            <p class="mt-3 text-sm leading-relaxed text-ink-secondary">
              {{ t('contact.intro') }}
            </p>
          </div>

          <div class="lg:col-span-5">
            <div class="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <BaseButton :href="whatsappHref" external size="lg">
                <MessageCircle :size="18" aria-hidden="true" />
                {{ t('contact.chat') }}
              </BaseButton>
              <BaseButton variant="secondary" size="lg" @click="copyEmail">
                <Check v-if="copyState === 'copied'" :size="18" aria-hidden="true" />
                <Copy v-else :size="18" aria-hidden="true" />
                {{ copyState === 'copied' ? t('contact.copied') : t('contact.email') }}
              </BaseButton>
            </div>
            <p class="mt-3 text-xs text-ink-muted">{{ profile.email }}</p>
            <p
              v-if="copyMessage"
              class="mt-1 text-xs"
              :class="copyState === 'error' ? 'text-ink-muted' : 'text-accent-cyan'"
              role="status"
              aria-live="polite"
            >
              {{ copyMessage }}
            </p>
          </div>
        </div>

        <div class="mt-8 border-t border-navy-800/80 pt-6">
          <p class="font-mono text-xs uppercase tracking-widest text-ink-muted">{{ t('contact.connected') }}</p>
          <div class="mt-3 flex flex-wrap gap-2">
            <a
              v-for="social in profile.socials"
              :key="social.name"
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-xl border border-navy-700 bg-navy-950 px-4 py-2 text-sm font-semibold text-ink-secondary transition-colors hover:border-brand-500/60 hover:text-ink-primary"
              :aria-label="t('footer.social', { label: social.label, name: profile.fullName })"
            >
              <component :is="getSocialIcon(social.icon)" :size="16" aria-hidden="true" />
              {{ social.label }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <footer class="border-t border-navy-800/80 py-8">
    <div
      class="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:px-6 sm:flex-row sm:items-center sm:justify-between lg:px-8"
    >
      <div>
        <p class="text-sm text-ink-secondary">
          &copy; {{ year }} {{ profile.fullName }}
        </p>
        <p class="mt-1 text-xs text-ink-muted">{{ pickLocalized(profile.location) }}</p>
      </div>

      <button
        type="button"
        :aria-label="t('contact.backTopAria')"
        class="inline-flex items-center gap-2 self-start rounded-xl border border-navy-800 bg-navy-900 px-4 py-2 text-sm font-semibold text-ink-secondary transition-colors hover:border-navy-700 hover:text-ink-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 sm:self-auto"
        @click="scrollToTop"
      >
        <ArrowUp :size="16" aria-hidden="true" />
        {{ t('contact.backTop') }}
      </button>
    </div>
  </footer>

  <Transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="opacity-0 translate-y-1"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition duration-150 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-1"
  >
    <button
      v-if="y > 400"
      type="button"
      :aria-label="t('contact.backTopAria')"
      class="fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy-700 bg-navy-900/90 text-ink-secondary backdrop-blur-sm transition-colors hover:border-brand-500/60 hover:text-ink-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
      @click="scrollToTop"
    >
      <ArrowUp :size="18" aria-hidden="true" />
    </button>
  </Transition>
</template>
