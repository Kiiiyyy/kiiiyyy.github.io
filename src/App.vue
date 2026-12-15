<script setup>
import { ArrowUpRight } from 'lucide-vue-next'
import SectionHeader from './components/ui/SectionHeader.vue'
import BaseButton from './components/ui/BaseButton.vue'
import BaseBadge from './components/ui/BaseBadge.vue'
import { profile } from './data/profile.js'
import { experiences } from './data/experience.js'
import { projects } from './data/projects.js'
import { educations, activities } from './data/education.js'
</script>

<template>
  <main class="min-h-screen px-4 py-20 sm:px-6 lg:px-8">
    <div class="mx-auto w-full max-w-3xl space-y-10">
      <SectionHeader
        eyebrow="Sanity Check — Ticket #2"
        :title="profile.fullName"
        description="Verifikasi data layer dan UI primitives sebelum section halaman dibangun."
      />

      <div class="flex flex-wrap gap-2">
        <BaseBadge v-for="badge in profile.roleBadges" :key="badge">
          {{ badge }}
        </BaseBadge>
        <BaseBadge variant="brand">Data Layer</BaseBadge>
        <BaseBadge variant="neutral">UI Primitives</BaseBadge>
      </div>

      <article class="bg-navy-900 border border-navy-800 rounded-2xl p-6">
        <dl class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <dt class="font-mono text-xs text-ink-muted">projects</dt>
            <dd class="mt-1 text-2xl font-bold text-ink-primary">{{ projects.length }}</dd>
          </div>
          <div>
            <dt class="font-mono text-xs text-ink-muted">experiences</dt>
            <dd class="mt-1 text-2xl font-bold text-ink-primary">{{ experiences.length }}</dd>
          </div>
          <div>
            <dt class="font-mono text-xs text-ink-muted">educations</dt>
            <dd class="mt-1 text-2xl font-bold text-ink-primary">{{ educations.length }}</dd>
          </div>
          <div>
            <dt class="font-mono text-xs text-ink-muted">activities</dt>
            <dd class="mt-1 text-2xl font-bold text-ink-primary">{{ activities.length }}</dd>
          </div>
        </dl>

        <div class="mt-6 flex flex-wrap items-center gap-3">
          <BaseButton href="#projects">
            Lihat Proyek
            <ArrowUpRight :size="16" aria-hidden="true" />
          </BaseButton>
          <BaseButton href="#kontak" variant="secondary">Hubungi Saya</BaseButton>
          <BaseButton variant="ghost" size="sm">Ghost</BaseButton>
        </div>
      </article>

      <p class="text-xs text-ink-muted">
        {{ profile.email }} · {{ profile.location }}
      </p>
    </div>
  </main>
</template>
