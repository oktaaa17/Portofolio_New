<script setup lang="ts">
const techStack = useTechStack();
const learnStack = useLearnStack();

const viewMode = ref<'list' | 'grid'>('list');
const activeCategory = ref<string>('All');
const pulseCounter = useState<number>('bg-pulse-trigger', () => 0);

watch(viewMode, () => {
  pulseCounter.value += 1;
});

const categories = computed(() => {
  const unique = new Set<string>(techStack.value.map((item: { btn: string }) => item.btn));
  return ['All', ...Array.from(unique)];
});

const filteredTech = computed(() => {
  if (activeCategory.value === 'All') return techStack.value;
  return techStack.value.filter((item: { btn: string }) => item.btn === activeCategory.value);
});
</script>

<template>
  <div class="space-y-12">
    <!-- Controls -->
    <div class="surface-panel flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Filter stack category">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          :aria-pressed="activeCategory === cat ? 'true' : 'false'"
          class="rounded-full border px-3 py-1 text-xs font-medium transition-all"
          :class="
            activeCategory === cat
              ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-950'
              : 'border-slate-200 bg-white/70 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white'
          "
          @click="activeCategory = cat"
        >
          {{ cat }}
        </button>
      </div>

      <div
        role="group"
        aria-label="Stack view mode"
        class="inline-flex w-fit shrink-0 rounded-lg border border-slate-200/90 bg-slate-100/80 p-1 dark:border-white/10 dark:bg-white/[0.04]"
      >
        <button
          type="button"
          :aria-pressed="viewMode === 'list' ? 'true' : 'false'"
          aria-label="List view"
          class="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium transition-all"
          :class="
            viewMode === 'list'
              ? 'bg-white text-slate-950 shadow-sm dark:bg-white/15 dark:text-white'
              : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
          "
          @click="viewMode = 'list'"
        >
          <Icon name="material-symbols:format-list-bulleted" class="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          :aria-pressed="viewMode === 'grid' ? 'true' : 'false'"
          aria-label="Grid view"
          class="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium transition-all"
          :class="
            viewMode === 'grid'
              ? 'bg-white text-slate-950 shadow-sm dark:bg-white/15 dark:text-white'
              : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
          "
          @click="viewMode = 'grid'"
        >
          <Icon name="material-symbols:grid-view" class="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>

    <!-- Core Stack -->
    <section aria-labelledby="core-stack-heading" class="space-y-5">
      <h2
        id="core-stack-heading"
        class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
      >
        Stack Technology ({{ filteredTech.length }})
      </h2>

      <Transition name="view-switch" mode="out-in">
        <div
          v-if="viewMode === 'list'"
          key="list"
          class="grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          <UiSpotlightCard
            v-for="item in filteredTech"
            :key="item.title"
            as="article"
            padding-class="p-5"
          >
            <div class="flex items-start gap-4">
              <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white dark:border-white/10 dark:bg-white/[0.04]">
                <Icon
                  :name="item.picture"
                  class="h-7 w-7 transition-transform duration-300 group-hover:rotate-6"
                  aria-hidden="true"
                />
              </div>
              <div class="min-w-0 flex-1 space-y-1.5">
                <div class="flex flex-wrap items-center gap-2">
                  <h3 class="text-base font-bold text-slate-900 dark:text-white">
                    {{ item.title }}
                  </h3>
                  <UiBadge variant="accent">{{ item.btn }}</UiBadge>
                </div>
                <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {{ item.deskripsi }}
                </p>
              </div>
            </div>
          </UiSpotlightCard>
        </div>

        <div
          v-else
          key="grid"
          class="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
        >
          <UiSpotlightCard
            v-for="item in filteredTech"
            :key="item.title"
            as="div"
            padding-class="flex flex-col items-center justify-center gap-2.5 p-5 text-center"
          >
            <Icon
              :name="item.picture"
              class="h-10 w-10 transition-transform duration-300 group-hover:scale-110"
              aria-hidden="true"
            />
            <span class="text-xs font-semibold text-slate-800 dark:text-slate-200">
              {{ item.title }}
            </span>
          </UiSpotlightCard>
        </div>
      </Transition>
    </section>

    <!-- Currently Learning -->
    <section v-reveal aria-labelledby="learning-stack-heading" class="space-y-5">
      <h2
        id="learning-stack-heading"
        class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
      >
        Currently Learning ({{ learnStack.length }})
      </h2>

      <div
        :class="
          viewMode === 'list'
            ? 'grid grid-cols-1 gap-4 md:grid-cols-2'
            : 'grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5'
        "
      >
        <UiSpotlightCard
          v-for="item in learnStack"
          :key="item.title"
          as="article"
          :padding-class="viewMode === 'list' ? 'p-5' : 'flex flex-col items-center justify-center gap-2.5 p-5 text-center'"
        >
          <template v-if="viewMode === 'list'">
            <div class="flex items-start gap-4">
              <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white dark:border-white/10 dark:bg-white/[0.04]">
                <Icon
                  :name="item.picture"
                  class="h-7 w-7 text-slate-800 transition-transform duration-300 group-hover:rotate-6 dark:text-slate-100"
                  aria-hidden="true"
                />
              </div>
              <div class="min-w-0 flex-1 space-y-1.5">
                <div class="flex flex-wrap items-center gap-2">
                  <h3 class="text-base font-bold text-slate-900 dark:text-white">
                    {{ item.title }}
                  </h3>
                  <UiBadge>{{ item.btn }}</UiBadge>
                </div>
                <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {{ item.deskripsi }}
                </p>
              </div>
            </div>
          </template>
          <template v-else>
            <Icon
              :name="item.picture"
              class="h-10 w-10 text-slate-800 transition-transform duration-300 group-hover:scale-110 dark:text-slate-100"
              aria-hidden="true"
            />
            <span class="text-xs font-semibold text-slate-800 dark:text-slate-200">
              {{ item.title }}
            </span>
          </template>
        </UiSpotlightCard>
      </div>
    </section>
  </div>
</template>
