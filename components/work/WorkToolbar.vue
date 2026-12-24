<script setup lang="ts">
import type { WorkLevelFilter, WorkSortOption, WorkViewMode } from '~/types/stepper';

interface Props {
  search: string;
  level: WorkLevelFilter;
  sort: WorkSortOption;
  view: WorkViewMode;
  totalCount: number;
  filteredCount: number;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: 'update:search', value: string): void;
  (e: 'update:level', value: WorkLevelFilter): void;
  (e: 'update:sort', value: WorkSortOption): void;
  (e: 'update:view', value: WorkViewMode): void;
  (e: 'reset'): void;
}>();

const levelOptions: { label: string; value: WorkLevelFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'High', value: 'High' },
  { label: 'Medium', value: 'Medium' },
  { label: 'Basic', value: 'Basic' },
];

const sortOptions: { label: string; value: WorkSortOption }[] = [
  { label: 'Most Recent', value: 'most-recent' },
  { label: 'Most Complex', value: 'most-complex' },
  { label: 'Oldest First', value: 'oldest' },
];

const isSortOpen = ref(false);
const sortDropdownRef = ref<HTMLElement | null>(null);

const activeSortLabel = computed(
  () => sortOptions.find((opt) => opt.value === props.sort)?.label ?? 'Most Recent'
);

const hasActiveFilters = computed(
  () => props.search.trim().length > 0 || props.level !== 'all' || props.sort !== 'most-recent'
);

const selectSort = (value: WorkSortOption) => {
  emit('update:sort', value);
  isSortOpen.value = false;
};

const handleOutsideClick = (event: MouseEvent) => {
  if (!isSortOpen.value || !sortDropdownRef.value) return;
  if (!sortDropdownRef.value.contains(event.target as Node)) {
    isSortOpen.value = false;
  }
};

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && isSortOpen.value) {
    isSortOpen.value = false;
  }
};

onMounted(() => {
  document.addEventListener('click', handleOutsideClick);
  document.addEventListener('keydown', handleKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener('click', handleOutsideClick);
  document.removeEventListener('keydown', handleKeydown);
});
</script>

<template>
  <div class="surface-panel mb-8 flex flex-col gap-4 p-4 sm:p-5">
    <!-- Top row: Search + Sort + View Toggle -->
    <div class="flex flex-col gap-3 md:flex-row md:items-center">
      <!-- Search input -->
      <div class="relative flex-1">
        <Icon
          name="mdi:magnify"
          class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <label for="work-search-input" class="sr-only">Search projects</label>
        <input
          id="work-search-input"
          :value="search"
          type="search"
          placeholder="Search projects or tech stack..."
          class="w-full rounded-lg border border-slate-200/90 bg-white/90 py-2 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-slate-950/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-violet-400 dark:focus:ring-violet-500/20"
          @input="emit('update:search', ($event.target as HTMLInputElement).value)"
        />
        <button
          v-if="search"
          type="button"
          aria-label="Clear search"
          class="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 transition-colors hover:text-slate-700 dark:hover:text-white"
          @click="emit('update:search', '')"
        >
          <Icon name="mdi:close" class="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div class="flex items-center justify-between gap-2 sm:justify-end">
        <!-- Accessible sort dropdown -->
        <div ref="sortDropdownRef" class="relative">
          <button
            type="button"
            aria-haspopup="listbox"
            :aria-expanded="isSortOpen ? 'true' : 'false'"
            class="btn-secondary whitespace-nowrap px-3 py-2 text-xs sm:text-sm"
            @click="isSortOpen = !isSortOpen"
          >
            <span class="text-slate-400 dark:text-slate-500">Sort:</span>
            <span class="font-medium text-slate-800 dark:text-slate-100">{{ activeSortLabel }}</span>
            <Icon
              name="mdi:chevron-down"
              class="h-4 w-4 text-slate-400 transition-transform duration-150"
              :class="isSortOpen ? 'rotate-180' : ''"
              aria-hidden="true"
            />
          </button>

          <Transition
            enter-active-class="transition duration-150 ease-out"
            enter-from-class="opacity-0 scale-95 -translate-y-1"
            enter-to-class="opacity-100 scale-100 translate-y-0"
            leave-active-class="transition duration-100 ease-in"
            leave-from-class="opacity-100 scale-100 translate-y-0"
            leave-to-class="opacity-0 scale-95 -translate-y-1"
          >
            <ul
              v-if="isSortOpen"
              role="listbox"
              aria-label="Sort projects"
              class="absolute left-0 z-30 mt-2 w-44 rounded-xl border border-slate-200/90 bg-white p-1 shadow-xl shadow-slate-900/10 sm:left-auto sm:right-0 dark:border-white/10 dark:bg-[#10141F]"
            >
              <li
                v-for="opt in sortOptions"
                :key="opt.value"
                role="option"
                :aria-selected="sort === opt.value ? 'true' : 'false'"
              >
                <button
                  type="button"
                  class="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors"
                  :class="
                    sort === opt.value
                      ? 'bg-indigo-50 font-medium text-indigo-700 dark:bg-violet-500/15 dark:text-violet-200'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/[0.06]'
                  "
                  @click="selectSort(opt.value)"
                >
                  <span>{{ opt.label }}</span>
                  <Icon v-if="sort === opt.value" name="mdi:check" class="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            </ul>
          </Transition>
        </div>

        <!-- Segmented view mode toggle -->
        <div
          role="group"
          aria-label="View layout"
          class="inline-flex rounded-lg border border-slate-200/90 bg-slate-100/80 p-1 dark:border-white/10 dark:bg-white/[0.04]"
        >
          <button
            type="button"
            :aria-pressed="view === 'grid' ? 'true' : 'false'"
            aria-label="Grid view"
            class="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-all"
            :class="
              view === 'grid'
                ? 'bg-white text-slate-950 shadow-sm dark:bg-white/15 dark:text-white'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            "
            @click="emit('update:view', 'grid')"
          >
            <Icon name="material-symbols:grid-view" class="h-4 w-4" aria-hidden="true" />
            <span class="hidden sm:inline">Grid</span>
          </button>
          <button
            type="button"
            :aria-pressed="view === 'timeline' ? 'true' : 'false'"
            aria-label="Timeline view"
            class="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-all"
            :class="
              view === 'timeline'
                ? 'bg-white text-slate-950 shadow-sm dark:bg-white/15 dark:text-white'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            "
            @click="emit('update:view', 'timeline')"
          >
            <Icon name="material-symbols:format-list-bulleted" class="h-4 w-4" aria-hidden="true" />
            <span class="hidden sm:inline">Timeline</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Bottom row: Complexity filter chips + result count -->
    <div class="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-3 dark:border-white/[0.06]">
      <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by complexity">
        <span class="mr-1 text-xs font-medium text-slate-500 dark:text-slate-400">Complexity:</span>
        <button
          v-for="opt in levelOptions"
          :key="opt.value"
          type="button"
          :aria-pressed="level === opt.value ? 'true' : 'false'"
          class="rounded-full border px-3 py-1 text-xs font-medium transition-all"
          :class="
            level === opt.value
              ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-950'
              : 'border-slate-200 bg-white/70 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-white/20 dark:hover:text-white'
          "
          @click="emit('update:level', opt.value)"
        >
          {{ opt.label }}
        </button>
      </div>

      <div class="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
        <span>
          Showing
          <strong class="font-semibold text-slate-900 dark:text-white">{{ filteredCount }}</strong>
          of {{ totalCount }} projects
        </span>
        <button
          v-if="hasActiveFilters"
          type="button"
          class="font-medium text-indigo-600 transition-colors hover:text-indigo-500 dark:text-violet-400 dark:hover:text-violet-300"
          @click="emit('reset')"
        >
          Reset
        </button>
      </div>
    </div>
  </div>
</template>
