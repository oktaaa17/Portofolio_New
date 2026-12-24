<script setup lang="ts">
import type { ProjectData, Timeline } from '~/types/stepper';
import { formatDateRange, toProjectSlug } from '~/composables/timelineStore';

useSeoMeta({
  title: 'Timeline — realdms',
  description: 'Pengalaman kerja dan riwayat pendidikan Dimas Oktavian (realdms).',
});

const { experinceWork, experinceEducation, loadContentByTitle } = await timelineStore();

const activeTab = ref<'work' | 'education'>('work');
const pulseCounter = useState<number>('bg-pulse-trigger', () => 0);

watch(activeTab, () => {
  pulseCounter.value += 1;
});

const activeItems = computed(() =>
  activeTab.value === 'work' ? experinceWork.value : experinceEducation.value
);

// Detail modal state for work experience entries
const selectedEntry = ref<ProjectData | null>(null);
const entryContent = ref<Record<string, any> | null>(null);
const isLoading = ref(false);
const contentError = ref<string | null>(null);
const isModalOpen = ref(false);

const openExperience = async (item: Timeline) => {
  const mapped: ProjectData = {
    slug: toProjectSlug(item.title),
    title: item.title,
    category: item.locationType,
    dateStart: item.dateStart,
    dateEnd: item.dateEnd,
    description: item.description,
    images: item.images,
    tech: item.tech,
    coreTech: item.tech,
  };
  selectedEntry.value = mapped;
  isModalOpen.value = true;
  isLoading.value = true;
  contentError.value = null;
  entryContent.value = null;

  try {
    const doc = await loadContentByTitle('timeline', item.title);
    if (selectedEntry.value?.slug === mapped.slug) {
      entryContent.value = doc;
    }
  } catch {
    contentError.value = 'Detail pengalaman gagal dimuat.';
  } finally {
    isLoading.value = false;
  }
};

const closeModal = () => {
  isModalOpen.value = false;
  selectedEntry.value = null;
  entryContent.value = null;
};
</script>

<template>
  <div class="page-shell pb-8">
    <UiPageHeader
      eyebrow="Journey"
      title="Timeline"
      description="Tampilan linier perjalanan pengalaman kerja, magang, dan pendidikan saya."
    >
      <div class="mt-4 flex justify-center">
        <div
          role="tablist"
          aria-label="Timeline category"
          class="inline-flex rounded-xl border border-slate-200/90 bg-slate-100/80 p-1 dark:border-white/10 dark:bg-white/[0.04]"
        >
          <button
            type="button"
            role="tab"
            :aria-selected="activeTab === 'work' ? 'true' : 'false'"
            class="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all"
            :class="
              activeTab === 'work'
                ? 'bg-white text-slate-950 shadow-sm dark:bg-white/15 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            "
            @click="activeTab = 'work'"
          >
            <Icon name="material-symbols:work-outline" class="h-4 w-4" aria-hidden="true" />
            <span>Work Experience</span>
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="activeTab === 'education' ? 'true' : 'false'"
            class="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all"
            :class="
              activeTab === 'education'
                ? 'bg-white text-slate-950 shadow-sm dark:bg-white/15 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            "
            @click="activeTab = 'education'"
          >
            <Icon name="mdi:school" class="h-4 w-4" aria-hidden="true" />
            <span>Education</span>
          </button>
        </div>
      </div>
    </UiPageHeader>

    <Transition name="view-switch" mode="out-in">
      <ol
        :key="activeTab"
        class="relative mx-auto max-w-3xl space-y-6 border-l border-slate-200 pl-6 sm:pl-8 dark:border-white/10"
      >
      <li
        v-for="(item, index) in activeItems"
        :key="item.title"
        v-reveal="Math.min(index * 45, 200)"
        class="relative"
      >
        <span
          aria-hidden="true"
          class="absolute -left-[31px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-indigo-500 ring-4 ring-indigo-500/15 sm:-left-[39px] dark:border-[#090B11] dark:bg-violet-400 dark:ring-violet-400/20"
        />

        <UiSpotlightCard as="article" padding-class="p-5 sm:p-6">
          <div class="flex flex-col gap-3">
            <div class="flex flex-wrap items-center gap-2">
              <time class="font-mono text-xs text-slate-500 dark:text-slate-400">
                {{ formatDateRange(item.dateStart, item.dateEnd) }}
              </time>
              <UiBadge v-if="index === 0 && activeTab === 'work'" variant="accent">
                Latest
              </UiBadge>
              <UiBadge v-if="item.locationType">{{ item.locationType }}</UiBadge>
            </div>

            <h2 class="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              {{ item.title }}
            </h2>

            <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {{ item.description }}
            </p>

            <ul v-if="item.tech?.length" class="flex flex-wrap gap-1.5 pt-1">
              <li v-for="tech in item.tech" :key="tech">
                <UiBadge>{{ tech }}</UiBadge>
              </li>
            </ul>

            <div v-if="activeTab === 'work' && item.images?.length" class="pt-2">
              <button
                type="button"
                class="btn-secondary px-3 py-1.5 text-xs"
                @click="openExperience(item)"
              >
                <span>View Details</span>
                <Icon name="mdi:arrow-right" class="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </UiSpotlightCard>
      </li>
      </ol>
    </Transition>

    <WorkDetailModal
      :open="isModalOpen"
      :project="selectedEntry"
      :content="entryContent"
      :loading="isLoading"
      :error="contentError"
      @close="closeModal"
    />
  </div>
</template>
