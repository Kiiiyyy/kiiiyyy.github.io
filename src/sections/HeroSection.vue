<script setup>
import { ArrowUpRight, Mail } from 'lucide-vue-next'
import BaseBadge from '../components/ui/BaseBadge.vue'
import BaseButton from '../components/ui/BaseButton.vue'
import { profile } from '../data/profile.js'
</script>

<template>
  <section id="beranda" class="scroll-mt-20 pt-28 pb-20 lg:pt-36 lg:pb-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div class="lg:col-span-7">
          <p
            class="inline-flex items-center gap-2 rounded-full border border-navy-800 bg-navy-900 px-3 py-1 text-xs text-ink-secondary"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-accent-cyan" aria-hidden="true"></span>
            {{ profile.availabilityText }}
          </p>

          <h1
            class="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink-primary"
          >
            {{ profile.fullName }}
          </h1>

          <p class="mt-3 text-lg sm:text-xl font-medium text-brand-500">
            {{ profile.roleHeadline }}
          </p>

          <div class="mt-5 flex flex-wrap gap-2">
            <BaseBadge v-for="badge in profile.roleBadges" :key="badge">
              {{ badge }}
            </BaseBadge>
          </div>

          <p class="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-ink-secondary">
            {{ profile.tagline }}
          </p>

          <div class="mt-8 flex flex-wrap gap-3">
            <BaseButton href="#projects" size="lg">
              Lihat Projects
              <ArrowUpRight :size="18" aria-hidden="true" />
            </BaseButton>
            <BaseButton href="#kontak" variant="secondary" size="lg">
              <Mail :size="18" aria-hidden="true" />
              Hubungi Saya
            </BaseButton>
          </div>
        </div>

        <div class="lg:col-span-5">
          <div
            class="relative mx-auto w-full max-w-sm rounded-2xl border border-navy-800 bg-navy-900 p-2.5"
          >
            <img
              :src="profile.avatar"
              :alt="`Foto profil ${profile.fullName}`"
              width="480"
              height="600"
              class="h-auto w-full rounded-xl object-cover"
              loading="eager"
            />
            <p
              class="absolute bottom-5 left-5 inline-flex items-center gap-1.5 rounded-full border border-navy-800 bg-navy-950/80 px-3 py-1 font-mono text-xs text-accent-cyan backdrop-blur-sm"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-accent-cyan" aria-hidden="true"></span>
              {{ profile.location }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
