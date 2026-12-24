<script setup lang="ts">
type BadgeVariant = 'neutral' | 'accent' | 'high' | 'medium' | 'basic';

interface Props {
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'neutral',
  size: 'sm',
});

const variantClasses: Record<BadgeVariant, string> = {
  neutral:
    'border-slate-200/90 bg-slate-100/80 text-slate-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300',
  accent:
    'border-indigo-200/80 bg-indigo-50/90 text-indigo-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200',
  high:
    'border-rose-200/90 bg-rose-50/90 text-rose-700 dark:border-rose-400/25 dark:bg-rose-500/15 dark:text-rose-200',
  medium:
    'border-amber-200/90 bg-amber-50/90 text-amber-800 dark:border-amber-400/25 dark:bg-amber-500/15 dark:text-amber-200',
  basic:
    'border-emerald-200/90 bg-emerald-50/90 text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-500/15 dark:text-emerald-200',
};

const sizeClasses = computed(() =>
  props.size === 'md' ? 'px-2.5 py-1 text-xs' : 'px-2 py-0.5 text-[11px]'
);
</script>

<template>
  <span
    class="inline-flex items-center gap-1 rounded-md border font-medium leading-none"
    :class="[variantClasses[variant], sizeClasses]"
  >
    <slot />
  </span>
</template>
