<script setup>
import { computed } from 'vue'
import { cn } from '../../lib/cn.js'
import SplitReveal from '../SplitReveal.vue'

const props = defineProps({
  eyebrow: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
  align: {
    type: String,
    default: 'left',
    validator: (value) => ['left', 'center'].includes(value),
  },
})

const alignClasses = {
  left: 'text-left',
  center: 'text-center mx-auto',
}

const descriptionAlignClasses = {
  left: 'text-left',
  center: 'text-center mx-auto',
}

const wrapperClasses = computed(() => cn('max-w-2xl', alignClasses[props.align]))
const descriptionClasses = computed(() =>
  cn(
    'mt-3 text-sm sm:text-base leading-relaxed text-ink-secondary',
    descriptionAlignClasses[props.align],
  ),
)
</script>

<template>
  <div :class="wrapperClasses">
    <p
      v-if="eyebrow"
      class="font-mono text-xs sm:text-sm uppercase tracking-widest text-accent-cyan"
    >
      {{ eyebrow }}
    </p>
    <h2 class="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary">
      <SplitReveal>{{ title }}</SplitReveal>
    </h2>
    <p v-if="description" :class="descriptionClasses">
      {{ description }}
    </p>
    <slot />
  </div>
</template>
