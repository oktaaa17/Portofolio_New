<script setup lang="ts">
const props = defineProps<{
  currentPage: number;
  totalPages: number;
  nextPage: boolean;
  baseUrl: string;
  pageUrl: string;
}>();

const getPageUrl = (pageNo: number) => `${props.pageUrl}${pageNo}/`;

const pageRange = computed(() => {
  const start = Math.max(1, props.currentPage - 1);
  const end = Math.min(props.totalPages, props.currentPage + 1);
  const pages: number[] = [];
  for (let i = start; i <= end; i += 1) {
    pages.push(i);
  }
  return pages;
});

const prevLink = computed(() =>
  props.currentPage === 2 ? props.baseUrl : `${props.pageUrl}${props.currentPage - 1}/`
);
</script>

<template>
  <nav aria-label="Blog pagination" class="flex items-center justify-center gap-1.5">
    <NuxtLink
      v-if="currentPage > 1"
      :to="prevLink"
      aria-label="Previous page"
      class="btn-secondary h-9 w-9 p-0"
    >
      <Icon name="mdi:chevron-left" class="h-4 w-4" aria-hidden="true" />
    </NuxtLink>

    <NuxtLink
      :to="baseUrl"
      :aria-current="currentPage === 1 ? 'page' : undefined"
      class="inline-flex h-9 w-9 items-center justify-center rounded-lg border text-sm font-medium transition-colors"
      :class="
        currentPage === 1
          ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-950'
          : 'border-slate-200 bg-white/80 text-slate-700 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
      "
    >
      1
    </NuxtLink>

    <span v-if="currentPage > 3" class="px-1 text-slate-400">…</span>

    <template v-for="page in pageRange" :key="page">
      <NuxtLink
        v-if="page !== 1 && page !== totalPages"
        :to="getPageUrl(page)"
        :aria-current="currentPage === page ? 'page' : undefined"
        class="inline-flex h-9 w-9 items-center justify-center rounded-lg border text-sm font-medium transition-colors"
        :class="
          currentPage === page
            ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-950'
            : 'border-slate-200 bg-white/80 text-slate-700 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
        "
      >
        {{ page }}
      </NuxtLink>
    </template>

    <span v-if="currentPage < totalPages - 2" class="px-1 text-slate-400">…</span>

    <NuxtLink
      v-if="totalPages > 1"
      :to="getPageUrl(totalPages)"
      :aria-current="currentPage === totalPages ? 'page' : undefined"
      class="inline-flex h-9 w-9 items-center justify-center rounded-lg border text-sm font-medium transition-colors"
      :class="
        currentPage === totalPages
          ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-950'
          : 'border-slate-200 bg-white/80 text-slate-700 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
      "
    >
      {{ totalPages }}
    </NuxtLink>

    <NuxtLink
      v-if="currentPage < totalPages"
      :to="getPageUrl(currentPage + 1)"
      aria-label="Next page"
      class="btn-secondary h-9 w-9 p-0"
    >
      <Icon name="mdi:chevron-right" class="h-4 w-4" aria-hidden="true" />
    </NuxtLink>
  </nav>
</template>
