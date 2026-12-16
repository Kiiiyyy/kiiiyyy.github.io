<script setup>
import { computed, useAttrs } from 'vue'
import { cn } from '../../lib/cn.js'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'ghost'].includes(value),
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
  },
  href: {
    type: String,
    default: '',
  },
  type: {
    type: String,
    default: 'button',
  },
  external: {
    type: Boolean,
    default: false,
  },
  class: {
    type: String,
    default: '',
  },
})

const attrs = useAttrs()

const variantClasses = {
  primary:
    'bg-brand-500 text-white hover:bg-brand-600 focus-visible:outline-brand-500',
  secondary:
    'border border-navy-700 bg-navy-900 text-ink-primary hover:border-brand-500/60 hover:bg-navy-850 focus-visible:outline-brand-500',
  ghost:
    'bg-transparent text-ink-secondary hover:bg-navy-850 hover:text-ink-primary focus-visible:outline-navy-700',
}

const sizeClasses = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}

const isLink = computed(() => Boolean(props.href))
const tag = computed(() => (isLink.value ? 'a' : 'button'))

const classes = computed(() =>
  cn(
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
    variantClasses[props.variant],
    sizeClasses[props.size],
    props.class,
  ),
)

const bindings = computed(() => {
  if (isLink.value) {
    return {
      href: props.href,
      ...(props.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
    }
  }

  return { type: props.type }
})
</script>

<template>
  <component :is="tag" v-bind="{ ...attrs, ...bindings }" :class="classes">
    <slot />
  </component>
</template>
