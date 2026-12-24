<script setup lang="ts">
import { formatDateRange } from '~/composables/timelineStore';

const route = useRoute();
const siteConfig = useSiteConfig();
const { projects, latestProjectSlug, loadContentByTitle } = await timelineStore();

const slug = computed(() => String(route.params.slug || '').toLowerCase());

const projectIndex = computed(() =>
  projects.value.findIndex((p) => p.slug.toLowerCase() === slug.value)
);

const project = computed(() =>
  projectIndex.value >= 0 ? projects.value[projectIndex.value] : null
);

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found' });
}

const prevProject = computed(() => {
  if (projectIndex.value < 0 || projects.value.length < 2) return null;
  const idx = (projectIndex.value - 1 + projects.value.length) % projects.value.length;
  return projects.value[idx];
});

const nextProject = computed(() => {
  if (projectIndex.value < 0 || projects.value.length < 2) return null;
  const idx = (projectIndex.value + 1) % projects.value.length;
  return projects.value[idx];
});

const { data: caseStudy } = await useAsyncData(
  `work-detail-${slug.value}`,
  () => (project.value ? loadContentByTitle('work', project.value.title) : Promise.resolve(null))
);

const showAllTech = ref(false);
const displayedTech = computed(() => {
  const list = project.value?.tech ?? project.value?.coreTech ?? [];
  return showAllTech.value ? list : list.slice(0, 12);
});
const hiddenTechCount = computed(() =>
  Math.max(0, (project.value?.tech ?? project.value?.coreTech ?? []).length - 12)
);

const levelVariant = computed<'high' | 'medium' | 'basic'>(() => {
  const name = project.value?.level?.name;
  if (name === 'High') return 'high';
  if (name === 'Medium') return 'medium';
  return 'basic';
});

const siteUrl = (siteConfig.url || '').replace(/\/+$/, '');
const canonicalUrl = siteUrl ? `${siteUrl}/work/${project.value.slug}` : undefined;
const ogImageUrl = project.value.images?.[0]?.url;

useSeoMeta({
  title: `${project.value.title} — Case Study | realdms`,
  description: project.value.description,
  ogTitle: `${project.value.title} — realdms`,
  ogDescription: project.value.tagline || project.value.description,
  ogType: 'article',
  ogImage: ogImageUrl,
  twitterCard: 'summary_large_image',
  twitterTitle: `${project.value.title} — realdms`,
  twitterDescription: project.value.tagline || project.value.description,
  twitterImage: ogImageUrl,
});

useHead({
  link: canonicalUrl ? [{ rel: 'canonical', href: canonicalUrl }] : [],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: project.value.title,
        description: project.value.description,
        image: ogImageUrl,
        dateCreated: project.value.dateStart,
        author: {
          '@type': 'Person',
          name: 'Dimas Oktavian',
          alternateName: 'realdms',
        },
        url: canonicalUrl,
      }),
    },
  ],
});
</script>

<template>
  <div v-if="project" class="page-shell pb-12 pt-24 sm:pt-28">
    <!-- Breadcrumbs -->
    <nav aria-label="Breadcrumb" class="mb-6">
      <ol class="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
        <li>
          <NuxtLink to="/" class="transition-colors hover:text-slate-900 dark:hover:text-white">Home</NuxtLink>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <NuxtLink to="/work" class="transition-colors hover:text-slate-900 dark:hover:text-white">Work</NuxtLink>
        </li>
        <li aria-hidden="true">/</li>
        <li class="truncate text-slate-800 dark:text-slate-200">{{ project.title }}</li>
      </ol>
    </nav>

    <!-- Project Hero -->
    <header class="reveal-up mb-10 space-y-4">
      <div class="flex flex-wrap items-center gap-2">
        <UiBadge v-if="latestProjectSlug === project.slug" variant="accent">Latest</UiBadge>
        <UiBadge v-if="project.level" :variant="levelVariant">
          {{ project.level.name }} Complexity
        </UiBadge>
        <UiBadge v-if="project.category">{{ project.category }}</UiBadge>
        <time class="font-mono text-xs text-slate-500 dark:text-slate-400">
          {{ formatDateRange(project.dateStart, project.dateEnd) }}
        </time>
      </div>

      <h1 class="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
        {{ project.title }}
      </h1>

      <p v-if="project.tagline" class="text-base font-medium text-indigo-600 sm:text-lg dark:text-violet-300">
        {{ project.tagline }}
      </p>

      <p class="max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
        {{ project.description }}
      </p>

      <div v-if="project.links?.length" class="flex flex-wrap items-center gap-3 pt-2">
        <a
          v-for="(item, idx) in project.links"
          :key="item.link"
          :href="item.link"
          target="_blank"
          rel="noopener noreferrer"
          :class="idx === 0 ? 'btn-primary px-5 py-2.5' : 'btn-secondary px-5 py-2.5'"
        >
          <Icon :name="item.preview" class="h-4 w-4" aria-hidden="true" />
          <span>{{ item.live }}</span>
        </a>

        <NuxtLink to="/work" class="btn-secondary px-4 py-2.5">
          <Icon name="mdi:chevron-left" class="h-4 w-4" aria-hidden="true" />
          <span>All Projects</span>
        </NuxtLink>
      </div>
    </header>

    <!-- Main Showcase Layout -->
    <div class="grid gap-8 lg:grid-cols-12">
      <!-- Media & Markdown column -->
      <div class="min-w-0 space-y-8 lg:col-span-8">
        <UiSpotlightCard as="div" :interactive="false" padding-class="p-3 sm:p-4">
          <WorkMediaViewer
            :images="project.images"
            :video-path="project.linkYt"
            :project-title="project.title"
          />
        </UiSpotlightCard>

        <article
          v-if="caseStudy"
          v-reveal
          class="surface-panel p-6 sm:p-8"
        >
          <ContentRenderer
            :value="caseStudy"
            class="prose prose-slate max-w-none dark:prose-invert prose-headings:scroll-mt-24 prose-headings:tracking-tight prose-a:font-medium prose-a:text-indigo-600 prose-a:no-underline hover:prose-a:underline dark:prose-a:text-violet-400 prose-pre:m-0 prose-pre:border-0 prose-pre:bg-transparent prose-pre:p-4"
          />
        </article>
      </div>

      <!-- Sticky Sidebar -->
      <aside class="space-y-5 lg:col-span-4">
        <div class="sticky top-24 space-y-5">
          <UiSpotlightCard
            v-if="project.highlights?.length"
            as="section"
            padding-class="p-5"
          >
            <h2 class="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Key Highlights
            </h2>
            <ul class="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              <li
                v-for="point in project.highlights"
                :key="point"
                class="flex items-start gap-2"
              >
                <Icon
                  name="mdi:check"
                  class="mt-0.5 h-4 w-4 shrink-0 text-indigo-500 dark:text-violet-400"
                  aria-hidden="true"
                />
                <span>{{ point }}</span>
              </li>
            </ul>
          </UiSpotlightCard>

          <UiSpotlightCard
            v-if="displayedTech.length"
            as="section"
            padding-class="p-5"
          >
            <h2 class="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Tech Stack ({{ project.tech?.length ?? project.coreTech?.length ?? 0 }})
            </h2>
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
          </UiSpotlightCard>
        </div>
      </aside>
    </div>

    <!-- Next / Previous Project Navigation -->
    <nav
      v-if="prevProject || nextProject"
      v-reveal
      aria-label="Project pagination"
      class="mt-14 grid gap-4 border-t border-slate-200/80 pt-8 sm:grid-cols-2 dark:border-white/10"
    >
      <UiSpotlightCard
        v-if="prevProject"
        as="div"
        padding-class="p-5"
      >
        <NuxtLink :to="`/work/${prevProject.slug}`" class="flex flex-col gap-1">
          <span class="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            <Icon name="mdi:chevron-left" class="h-4 w-4" aria-hidden="true" />
            Previous Project
          </span>
          <span class="text-base font-bold text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-violet-300">
            {{ prevProject.title }}
          </span>
        </NuxtLink>
      </UiSpotlightCard>

      <UiSpotlightCard
        v-if="nextProject"
        as="div"
        padding-class="p-5 sm:text-right"
      >
        <NuxtLink :to="`/work/${nextProject.slug}`" class="flex flex-col gap-1 sm:items-end">
          <span class="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            Next Project
            <Icon name="mdi:chevron-right" class="h-4 w-4" aria-hidden="true" />
          </span>
          <span class="text-base font-bold text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-violet-300">
            {{ nextProject.title }}
          </span>
        </NuxtLink>
      </UiSpotlightCard>
    </nav>
  </div>
</template>
