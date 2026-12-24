<script setup lang="ts">
const story = useStory();
</script>

<template>
  <div class="space-y-4">
    <UiSpotlightCard
      v-for="(item, idx) in story"
      :key="item.url || idx"
      as="article"
      padding-class="p-6"
    >
      <a
        :href="item.url"
        target="_blank"
        rel="noopener noreferrer"
        class="flex flex-col gap-2"
      >
        <p class="font-mono text-xs text-slate-500 dark:text-slate-400">
          {{ item.date }}
        </p>
        <h2 class="flex items-center justify-between gap-3 text-lg font-bold text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-violet-300">
          <span>{{ item.title }}</span>
          <Icon name="mdi:open-in-new" class="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
        </h2>
        <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {{ item.deskripsi }}
        </p>
      </a>
    </UiSpotlightCard>
  </div>
</template>
