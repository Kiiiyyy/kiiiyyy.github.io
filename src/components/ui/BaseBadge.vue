<script setup>
import { computed } from 'vue'
import { cn } from '../../lib/cn.js'

const props = defineProps({
  variant: {
    type: String,
    default: 'cyan',
    validator: (value) => ['cyan', 'brand', 'neutral'].includes(value),
  },
  class: {
    type: String,
    default: '',
  },
})

const variantClasses = {
  cyan: 'border-navy-800 bg-navy-950/80 text-accent-cyan',
  brand: 'border-brand-500/30 bg-brand-500/10 text-brand-500',
  neutral: 'border-navy-700 bg-navy-850 text-ink-secondary',
}

const classes = computed(() =>
  cn(
    'inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs',
    variantClasses[props.variant],
    props.class,
  ),
)
</script>

<template>
  <span :class="classes">
    <slot />
  </span>
</template>
