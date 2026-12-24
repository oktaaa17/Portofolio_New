<script setup lang="ts">
interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
}

withDefaults(defineProps<Props>(), {
  eyebrow: undefined,
  description: undefined,
  align: 'center',
});
</script>

<template>
  <section
    class="flex flex-col gap-4 pb-10 pt-24 sm:pt-28"
    :class="align === 'center' ? 'items-center text-center' : 'items-start text-left'"
  >
    <span
      v-if="eyebrow"
      class="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 text-xs font-medium tracking-wide text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
    >
      <span class="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#256BFA] to-[#DC79FF]" aria-hidden="true" />
      {{ eyebrow }}
    </span>

    <h1 class="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
      <span class="brand-gradient-text">{{ title }}</span>
    </h1>

    <p
      v-if="description"
      class="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
    >
      {{ description }}
    </p>

    <div v-if="$slots.default" class="mt-2 w-full">
      <slot />
    </div>
  </section>
</template>
