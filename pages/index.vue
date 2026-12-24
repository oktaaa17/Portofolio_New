<script lang="ts" setup>
import type { ProjectData } from '~/types/stepper';

useSeoMeta({
  title: 'realdms — Dimas Oktavian | Front-end Developer & Web Designer',
  description:
    'Portfolio Dimas Oktavian (realdms): Front-end Developer & Web Designer berbasis di Surabaya yang fokus membangun aplikasi web modern dengan Vue, Nuxt, dan TypeScript.',
  ogTitle: 'realdms — Front-end Developer & Web Designer',
  ogDescription:
    'Jelajahi project web terpilih, pengalaman, tech stack, dan tulisan teknis Dimas Oktavian.',
});

defineOgImage({
  url: 'https://res.cloudinary.com/duvpel2np/image/upload/v1710481946/Screenshot_2024-03-15_125148_fquim6.png',
  alt: 'realdms portfolio preview',
});

const router = useRouter();
const { projects, latestProjectSlug } = await timelineStore();

const featuredProjects = computed(() => projects.value.slice(0, 3));

const openProject = (project: ProjectData) => {
  router.push({ path: '/work', query: { project: project.slug } });
};
</script>

<template>
  <div class="page-shell pb-8">
    <Home />

    <section v-reveal aria-labelledby="featured-projects-heading" class="pt-12 sm:pt-16">
      <div class="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-violet-400">
            Selected Work
          </p>
          <h2
            id="featured-projects-heading"
            class="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
          >
            Featured Projects
          </h2>
        </div>

        <NuxtLink
          to="/work"
          class="group inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
        >
          <span>View all {{ projects.length }} projects</span>
          <Icon
            name="mdi:arrow-right"
            class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </NuxtLink>
      </div>

      <WorkGrid
        :projects="featuredProjects"
        :latest-slug="latestProjectSlug"
        :columns="3"
        @select="openProject"
      />
    </section>

    <Contact v-reveal="80" />
  </div>
</template>
