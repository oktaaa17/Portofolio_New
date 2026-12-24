<script setup lang="ts">
import type { ProjectData } from '~/types/stepper';
import { formatDateRange } from '~/composables/timelineStore';

interface Props {
  open: boolean;
  project: ProjectData | null;
  content?: Record<string, any> | null;
  loading?: boolean;
  error?: string | null;
}

const props = withDefaults(defineProps<Props>(), {
  content: null,
  loading: false,
  error: null,
});

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const closeButtonRef = ref<HTMLButtonElement | null>(null);
const showAllTech = ref(false);

const levelVariant = computed<'high' | 'medium' | 'basic'>(() => {
  const name = props.project?.level?.name;
  if (name === 'High') return 'high';
  if (name === 'Medium') return 'medium';
  return 'basic';
});

const displayedTech = computed(() => {
  const list = props.project?.tech ?? props.project?.coreTech ?? [];
  return showAllTech.value ? list : list.slice(0, 10);
});

const hiddenTechCount = computed(() => {
  const total = (props.project?.tech ?? props.project?.coreTech ?? []).length;
  return Math.max(0, total - 10);
});

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && props.open) {
    emit('close');
  }
};

watch(
  () => props.open,
  async (isOpen) => {
    if (!import.meta.client) return;
    if (isOpen) {
      showAllTech.value = false;
      document.body.style.overflow = 'hidden';
      await nextTick();
      closeButtonRef.value?.focus();
    } else {
      document.body.style.overflow = '';
    }
  },
  { immediate: true }
);

watch(
  () => props.project?.slug,
  () => {
    showAllTech.value = false;
  }
);

onMounted(() => {
  window.addEventListener('keydown', handleKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown);
  if (import.meta.client) {
    document.body.style.overflow = '';
  }
});
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="open && project"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="`case-study-title-${project.slug}`"
        class="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
      >
        <!-- Backdrop -->
        <div
          aria-hidden="true"
          class="absolute inset-0 bg-slate-950/65 backdrop-blur-sm"
          @click="emit('close')"
        />

        <!-- Dialog panel -->
        <div
          class="modal-panel relative z-10 flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#0D1018]"
        >
          <!-- Sticky header -->
          <header class="flex items-start justify-between gap-4 border-b border-slate-200/80 px-5 py-4 sm:px-6 dark:border-white/10">
            <div class="min-w-0">
              <div class="mb-1.5 flex flex-wrap items-center gap-2">
                <UiBadge v-if="project.level" :variant="levelVariant">
                  {{ project.level.name }} Complexity
                </UiBadge>
                <span v-if="project.category" class="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {{ project.category }}
                </span>
                <time class="font-mono text-xs text-slate-400">
                  {{ formatDateRange(project.dateStart, project.dateEnd) }}
                </time>
              </div>
              <h2
                :id="`case-study-title-${project.slug}`"
                class="truncate text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white"
              >
                {{ project.title }}
              </h2>
            </div>

            <div class="flex shrink-0 items-center gap-2">
              <NuxtLink
                v-if="project.level"
                :to="`/work/${project.slug}`"
                class="btn-secondary hidden px-3 py-1.5 text-xs sm:inline-flex"
                @click="emit('close')"
              >
                <Icon name="mdi:open-in-new" class="h-3.5 w-3.5" aria-hidden="true" />
                <span>Full Page</span>
              </NuxtLink>

              <button
                ref="closeButtonRef"
                type="button"
                aria-label="Close case study dialog"
                class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                @click="emit('close')"
              >
                <Icon name="mdi:close" class="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </header>

          <!-- Scrollable body -->
          <div class="flex-1 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
            <div class="grid gap-6 lg:grid-cols-12">
              <!-- Media & stack column -->
              <div class="flex flex-col gap-5 lg:col-span-6">
                <WorkMediaViewer
                  :images="project.images"
                  :video-path="project.linkYt"
                  :project-title="project.title"
                />

                <!-- Action links -->
                <div v-if="project.links?.length" class="flex flex-wrap gap-2.5">
                  <a
                    v-for="(item, idx) in project.links"
                    :key="item.link"
                    :href="item.link"
                    target="_blank"
                    rel="noopener noreferrer"
                    :class="idx === 0 ? 'btn-primary' : 'btn-secondary'"
                  >
                    <Icon :name="item.preview" class="h-4 w-4" aria-hidden="true" />
                    <span>{{ item.live }}</span>
                  </a>
                </div>

                <!-- Highlights -->
                <div
                  v-if="project.highlights?.length"
                  class="rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <h3 class="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Key Highlights
                  </h3>
                  <ul class="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                    <li
                      v-for="point in project.highlights"
                      :key="point"
                      class="flex items-start gap-2"
                    >
                      <Icon name="mdi:check" class="mt-0.5 h-4 w-4 shrink-0 text-indigo-500 dark:text-violet-400" aria-hidden="true" />
                      <span>{{ point }}</span>
                    </li>
                  </ul>
                </div>

                <!-- Tech stack -->
                <div v-if="displayedTech.length">
                  <h3 class="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Tech Stack ({{ project.tech?.length ?? project.coreTech?.length ?? 0 }})
                  </h3>
                  <div class="flex flex-wrap gap-1.5">
                    <UiBadge v-for="tech in displayedTech" :key="tech" size="md">
                      {{ tech }}
                    </UiBadge>
                    <button
                      v-if="hiddenTechCount > 0"
                      type="button"
                      class="rounded-md border border-dashed border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-900 dark:border-white/20 dark:text-slate-300 dark:hover:text-white"
                      @click="showAllTech = !showAllTech"
                    >
                      {{ showAllTech ? 'Show less' : `+${hiddenTechCount} more` }}
                    </button>
                  </div>
                </div>
              </div>

              <!-- Case study article column -->
              <div class="lg:col-span-6">
                <div v-if="loading" class="space-y-3" aria-busy="true" aria-label="Loading case study">
                  <div class="h-6 w-2/3 animate-pulse rounded bg-slate-200 dark:bg-white/10" />
                  <div class="h-4 w-full animate-pulse rounded bg-slate-200 dark:bg-white/10" />
                  <div class="h-4 w-5/6 animate-pulse rounded bg-slate-200 dark:bg-white/10" />
                  <div class="h-4 w-4/6 animate-pulse rounded bg-slate-200 dark:bg-white/10" />
                </div>

                <div
                  v-else-if="error"
                  class="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-400/25 dark:bg-amber-500/10 dark:text-amber-200"
                >
                  {{ error }}
                </div>

                <article
                  v-else-if="content"
                  class="prose prose-sm prose-slate max-w-none dark:prose-invert prose-headings:tracking-tight prose-a:text-indigo-600 prose-a:no-underline hover:prose-a:underline dark:prose-a:text-violet-400 prose-pre:border prose-pre:border-white/10 prose-pre:bg-[#0d1117]"
                >
                  <ContentRenderer :value="content" />
                </article>

                <div v-else class="space-y-3">
                  <h3 class="text-base font-semibold text-slate-900 dark:text-white">
                    Overview
                  </h3>
                  <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {{ project.description }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
