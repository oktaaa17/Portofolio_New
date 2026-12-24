<script setup lang="ts">
interface Props {
  title: string;
  description?: string;
  icon?: string;
  actionLabel?: string;
}

withDefaults(defineProps<Props>(), {
  description: undefined,
  icon: 'material-symbols:search-rounded',
  actionLabel: undefined,
});

defineEmits<{
  (e: 'action'): void;
}>();
</script>

<template>
  <div
    role="status"
    class="surface-panel flex flex-col items-center justify-center px-6 py-14 text-center"
  >
    <div
      class="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
    >
      <Icon :name="icon" class="h-6 w-6" aria-hidden="true" />
    </div>
    <h2 class="text-lg font-semibold text-slate-900 dark:text-white">
      {{ title }}
    </h2>
    <p
      v-if="description"
      class="mt-1.5 max-w-md text-sm text-slate-600 dark:text-slate-400"
    >
      {{ description }}
    </p>
    <button
      v-if="actionLabel"
      type="button"
      class="btn-secondary mt-5"
      @click="$emit('action')"
    >
      {{ actionLabel }}
    </button>
  </div>
</template>
