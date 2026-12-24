<script setup lang="ts">
import { withBase } from 'ufo';

const props = defineProps({
  src: {
    type: String,
    default: '',
  },
  alt: {
    type: String,
    default: '',
  },
  width: {
    type: [String, Number],
    default: undefined,
  },
  height: {
    type: [String, Number],
    default: undefined,
  },
});

const refinedSrc = computed(() => {
  if (props.src?.startsWith('/') && !props.src.startsWith('//')) {
    return withBase(props.src, useRuntimeConfig().app.baseURL);
  }
  return props.src;
});
</script>

<template>
  <figure class="my-6">
    <img
      :src="refinedSrc"
      :alt="alt"
      :width="width"
      :height="height"
      loading="lazy"
      decoding="async"
      class="mx-auto h-auto max-w-full rounded-xl border border-slate-200/80 dark:border-white/10"
    />
    <figcaption
      v-if="alt"
      class="mt-2 text-center text-xs text-slate-500 dark:text-slate-400"
    >
      {{ alt }}
    </figcaption>
  </figure>
</template>
