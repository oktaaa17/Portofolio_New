<script setup lang="ts">
import type {
  ProjectData,
  WorkLevelFilter,
  WorkSortOption,
  WorkViewMode,
} from '~/types/stepper';
import { filterProjects } from '~/composables/timelineStore';

useSeoMeta({
  title: 'Work & Projects — realdms',
  description:
    'Kumpulan project front-end dan full-stack Dimas Oktavian (realdms) — mulai dari AI blog platform, dashboard Firebase, hingga aplikasi Vue/Nuxt.',
  ogTitle: 'Work & Projects — realdms',
  ogDescription:
    'Jelajahi project web terpilih lengkap dengan tech stack, live preview, dan studi kasus.',
});

const route = useRoute();
const router = useRouter();
const { projects, latestProjectSlug, loadContentByTitle } = await timelineStore();

const normalizeView = (val: unknown): WorkViewMode =>
  val === 'timeline' ? 'timeline' : 'grid';

const normalizeSort = (val: unknown): WorkSortOption =>
  val === 'most-complex' || val === 'oldest' ? val : 'most-recent';

const normalizeLevel = (val: unknown): WorkLevelFilter =>
  val === 'High' || val === 'Medium' || val === 'Basic' ? val : 'all';

const search = ref(typeof route.query.q === 'string' ? route.query.q : '');
const view = ref<WorkViewMode>(normalizeView(route.query.view));
const sort = ref<WorkSortOption>(normalizeSort(route.query.sort));
const level = ref<WorkLevelFilter>(normalizeLevel(route.query.level));

const filteredProjects = computed(() =>
  filterProjects(projects.value, {
    query: search.value,
    level: level.value,
    sort: sort.value,
  })
);

const isDefaultOrder = computed(
  () => !search.value.trim() && level.value === 'all' && sort.value === 'most-recent'
);

// Modal & case-study loading state
const selectedProject = ref<ProjectData | null>(null);
const caseStudyContent = ref<Record<string, any> | null>(null);
const isLoadingContent = ref(false);
const contentError = ref<string | null>(null);
const isModalOpen = ref(false);

const findProjectByQuery = (raw: string): ProjectData | undefined => {
  const key = raw.trim().toLowerCase();
  return projects.value.find(
    (p) => p.slug.toLowerCase() === key || p.title.toLowerCase() === key
  );
};

const syncQuery = () => {
  const nextQuery: Record<string, string> = {};
  if (view.value !== 'grid') nextQuery.view = view.value;
  if (sort.value !== 'most-recent') nextQuery.sort = sort.value;
  if (level.value !== 'all') nextQuery.level = level.value;
  if (search.value.trim()) nextQuery.q = search.value.trim();
  if (selectedProject.value && isModalOpen.value) {
    nextQuery.project = selectedProject.value.slug;
  }
  router.replace({ query: nextQuery });
};

const openProject = async (project: ProjectData, updateUrl = true) => {
  selectedProject.value = project;
  isModalOpen.value = true;
  isLoadingContent.value = true;
  contentError.value = null;
  caseStudyContent.value = null;

  if (updateUrl) syncQuery();

  try {
    const doc = await loadContentByTitle('work', project.title);
    if (selectedProject.value?.slug === project.slug) {
      caseStudyContent.value = doc;
    }
  } catch {
    if (selectedProject.value?.slug === project.slug) {
      contentError.value = 'Detail studi kasus gagal dimuat. Ringkasan project tetap ditampilkan.';
    }
  } finally {
    if (selectedProject.value?.slug === project.slug) {
      isLoadingContent.value = false;
    }
  }
};

const closeModal = () => {
  isModalOpen.value = false;
  selectedProject.value = null;
  caseStudyContent.value = null;
  contentError.value = null;
  syncQuery();
};

const resetFilters = () => {
  search.value = '';
  level.value = 'all';
  sort.value = 'most-recent';
  syncQuery();
};

const pulseCounter = useState<number>('bg-pulse-trigger', () => 0);

watch(view, () => {
  pulseCounter.value += 1;
});

watch([view, sort, level], () => {
  syncQuery();
});

let searchDebounce: ReturnType<typeof setTimeout> | null = null;
watch(search, () => {
  if (searchDebounce) clearTimeout(searchDebounce);
  searchDebounce = setTimeout(syncQuery, 180);
});

onBeforeUnmount(() => {
  if (searchDebounce) clearTimeout(searchDebounce);
});

// Deep-link support for ?project=<slug> (and legacy ?slug=<Title>)
onMounted(async () => {
  const param = route.query.project ?? route.query.slug;
  if (typeof param === 'string' && param.trim()) {
    const match = findProjectByQuery(param);
    if (match) {
      await openProject(match, false);
    }
  }
});

watch(
  () => route.query.project ?? route.query.slug,
  async (val) => {
    if (typeof val === 'string' && val.trim()) {
      const match = findProjectByQuery(val);
      if (match && match.slug !== selectedProject.value?.slug) {
        await openProject(match, false);
      }
    } else if (!val && isModalOpen.value) {
      isModalOpen.value = false;
      selectedProject.value = null;
    }
  }
);
</script>

<template>
  <div class="page-shell pb-8">
    <UiPageHeader
      eyebrow="Selected Projects"
      title="Work"
      description="Sepanjang perjalanan saya membangun berbagai project web — dari landing page responsif hingga platform full-stack terintegrasi AI."
    />

    <WorkToolbar
      v-model:search="search"
      v-model:level="level"
      v-model:sort="sort"
      v-model:view="view"
      :total-count="projects.length"
      :filtered-count="filteredProjects.length"
      @reset="resetFilters"
    />

    <Transition name="view-switch" mode="out-in">
      <div v-if="filteredProjects.length" :key="view">
        <WorkGrid
          v-if="view === 'grid'"
          :projects="filteredProjects"
          :latest-slug="latestProjectSlug"
          :highlight-first="isDefaultOrder"
          :columns="2"
          @select="openProject"
        />
        <WorkTimeline
          v-else
          :projects="filteredProjects"
          :latest-slug="latestProjectSlug"
          @select="openProject"
        />
      </div>

      <UiEmptyState
        v-else
        key="empty"
        title="No matching projects"
        description="Coba ubah kata kunci pencarian atau reset filter kompleksitas untuk melihat seluruh project."
        action-label="Reset filters"
        @action="resetFilters"
      />
    </Transition>

    <WorkDetailModal
      :open="isModalOpen"
      :project="selectedProject"
      :content="caseStudyContent"
      :loading="isLoadingContent"
      :error="contentError"
      @close="closeModal"
    />
  </div>
</template>
