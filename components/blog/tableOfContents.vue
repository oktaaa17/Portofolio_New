<script setup lang="ts">
interface TocLink {
  id: string;
  text: string;
  depth: number;
  children?: TocLink[];
}

defineProps<{
  links: TocLink[];
}>();

const flattenLinks = (items: TocLink[]): TocLink[] =>
  items.flatMap((link) => [
    link,
    ...(link.children ? flattenLinks(link.children) : []),
  ]);

const isVisible = ref(true);
</script>

<template>
  <nav aria-label="Table of contents">
    <button
      type="button"
      class="flex w-full items-center justify-between text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
      :aria-expanded="isVisible ? 'true' : 'false'"
      @click="isVisible = !isVisible"
    >
      <span>On this page</span>
      <Icon
        name="mdi:chevron-down"
        class="h-4 w-4 transition-transform duration-200"
        :class="isVisible ? '' : '-rotate-90'"
        aria-hidden="true"
      />
    </button>

    <ul v-if="isVisible && links.length" class="mt-3 space-y-2 border-l border-slate-200/80 pl-3 dark:border-white/10">
      <li
        v-for="link in flattenLinks(links)"
        :key="link.id"
        :class="link.depth >= 3 ? 'pl-3' : ''"
      >
        <a
          :href="`#${link.id}`"
          class="block text-sm text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-violet-300"
        >
          {{ link.text }}
        </a>
      </li>
    </ul>
  </nav>
</template>
