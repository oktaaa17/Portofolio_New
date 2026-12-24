<script setup lang="ts">
defineProps<{
  data: Array<Record<string, any>>;
  message?: string;
}>();

const { $formatDate } = useNuxtApp();
</script>

<template>
  <div v-if="data.length" class="space-y-4">
    <UiSpotlightCard
      v-for="article in data"
      :key="article._path"
      as="article"
      padding-class="p-6"
    >
      <NuxtLink :to="article._path" class="flex flex-col gap-2">
        <p class="font-mono text-xs text-slate-500 dark:text-slate-400">
          {{ $formatDate(article.date) }}
        </p>
        <h2 class="flex items-center justify-between gap-3 text-xl font-bold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-violet-300">
          <span>{{ article.headline }}</span>
          <Icon
            name="mdi:arrow-right"
            class="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </h2>
        <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {{ article.description }}
        </p>
      </NuxtLink>
    </UiSpotlightCard>
  </div>

  <UiEmptyState
    v-else
    title="No posts yet"
    :description="message || 'There are no posts right now, but stay tuned for newer releases in the future.'"
  />
</template>
