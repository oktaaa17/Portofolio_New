<script setup lang="ts">
import type { ProjectData } from '~/types/stepper';
import { formatDateRange } from '~/composables/timelineStore';

interface Props {
  projects: ProjectData[];
  latestSlug?: string;
}

defineProps<Props>();

const emit = defineEmits<{
  (e: 'select', project: ProjectData): void;
}>();

const levelVariant = (name?: string): 'high' | 'medium' | 'basic' => {
  if (name === 'High') return 'high';
  if (name === 'Medium') return 'medium';
  return 'basic';
};
</script>

<template>
  <ol class="relative mx-auto max-w-3xl space-y-6 border-l border-slate-200 pl-6 sm:pl-8 dark:border-white/10">
    <li
      v-for="(project, index) in projects"
      :key="project.slug"
      v-reveal="Math.min(index * 50, 220)"
      class="relative"
    >
      <!-- Timeline node -->
      <span
        aria-hidden="true"
        class="absolute -left-[31px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-indigo-500 ring-4 ring-indigo-500/15 sm:-left-[39px] dark:border-[#090B11] dark:bg-violet-400 dark:ring-violet-400/20"
      />

      <UiSpotlightCard as="article" padding-class="p-5 sm:p-6">
        <div class="flex flex-col gap-5 sm:flex-row">
          <!-- Thumbnail -->
          <button
            v-if="project.picture"
            type="button"
            :aria-label="`Open case study for ${project.title}`"
            class="aspect-[16/10] w-full shrink-0 overflow-hidden rounded-lg border border-slate-200/80 bg-slate-100 sm:w-44 dark:border-white/10 dark:bg-slate-900"
            @click="emit('select', project)"
          >
            <NuxtImg
              provider="cloudinary"
              preset="projectCard"
              :src="project.picture"
              :alt="project.title"
              width="352"
              height="220"
              loading="lazy"
              decoding="async"
              class="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
            />
          </button>

          <div class="flex min-w-0 flex-1 flex-col gap-2.5">
            <div class="flex flex-wrap items-center gap-2">
              <time class="font-mono text-xs text-slate-500 dark:text-slate-400">
                {{ formatDateRange(project.dateStart, project.dateEnd) }}
              </time>
              <UiBadge v-if="latestSlug && project.slug === latestSlug" variant="accent">
                Latest
              </UiBadge>
              <UiBadge v-if="project.level" :variant="levelVariant(project.level.name)">
                {{ project.level.name }}
              </UiBadge>
            </div>

            <h2 class="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              {{ project.title }}
            </h2>

            <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {{ project.description }}
            </p>

            <ul
              v-if="project.coreTech?.length"
              class="flex flex-wrap items-center gap-1.5 pt-1"
            >
              <li v-for="tech in project.coreTech.slice(0, 5)" :key="tech">
                <UiBadge>{{ tech }}</UiBadge>
              </li>
              <li v-if="(project.tech?.length ?? 0) > 5">
                <UiBadge>+{{ (project.tech?.length ?? 0) - 5 }} more</UiBadge>
              </li>
            </ul>

            <div class="mt-2 flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                class="btn-primary px-3 py-1.5 text-xs"
                @click="emit('select', project)"
              >
                <span>Read Case Study</span>
                <Icon name="mdi:arrow-right" class="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <a
                v-for="item in project.links"
                :key="item.link"
                :href="item.link"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-secondary px-3 py-1.5 text-xs"
              >
                <Icon :name="item.preview" class="h-3.5 w-3.5" aria-hidden="true" />
                <span>{{ item.live }}</span>
              </a>
            </div>
          </div>
        </div>
      </UiSpotlightCard>
    </li>
  </ol>
</template>
