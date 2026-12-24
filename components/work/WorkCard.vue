<script setup lang="ts">
import type { ProjectData } from '~/types/stepper';
import { formatDateRange } from '~/composables/timelineStore';

interface Props {
  project: ProjectData;
  featuredSpan?: boolean;
  isLatest?: boolean;
  priority?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  featuredSpan: false,
  isLatest: false,
  priority: false,
});

const emit = defineEmits<{
  (e: 'select', project: ProjectData): void;
}>();

const levelVariant = computed<'high' | 'medium' | 'basic'>(() => {
  const name = props.project.level?.name;
  if (name === 'High') return 'high';
  if (name === 'Medium') return 'medium';
  return 'basic';
});

const visibleTech = computed(() =>
  (props.project.coreTech ?? props.project.tech ?? []).slice(0, props.featuredSpan ? 6 : 4)
);

const extraTechCount = computed(() => {
  const total = (props.project.tech ?? props.project.coreTech ?? []).length;
  return Math.max(0, total - visibleTech.value.length);
});

const periodLabel = computed(() =>
  formatDateRange(props.project.dateStart, props.project.dateEnd)
);
</script>

<template>
  <UiSpotlightCard
    as="article"
    class="flex h-full cursor-pointer flex-col"
    :class="featuredSpan ? 'md:col-span-2' : ''"
    @click="emit('select', project)"
  >
    <div class="flex h-full flex-col" :class="featuredSpan ? 'lg:flex-row' : ''">
      <!-- Thumbnail -->
      <div
        class="relative overflow-hidden border-b border-slate-200/70 bg-slate-100 dark:border-white/[0.06] dark:bg-slate-900"
        :class="
          featuredSpan
            ? 'aspect-[16/10] lg:aspect-auto lg:w-[52%] lg:border-b-0 lg:border-r'
            : 'aspect-[16/10] w-full'
        "
      >
        <NuxtImg
          v-if="project.picture"
          provider="cloudinary"
          preset="projectCard"
          :src="project.picture"
          :alt="project.title"
          width="640"
          height="400"
          sizes="(max-width: 767px) 100vw, (max-width: 1024px) 50vw, 480px"
          :loading="priority ? 'eager' : 'lazy'"
          :fetchpriority="priority ? 'high' : 'auto'"
          decoding="async"
          class="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <!-- Floating badges -->
        <div class="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          <UiBadge v-if="isLatest" variant="accent">Latest</UiBadge>
          <UiBadge v-if="project.level" :variant="levelVariant">
            {{ project.level.name }}
          </UiBadge>
        </div>
      </div>

      <!-- Content body -->
      <div
        class="flex flex-1 flex-col justify-between gap-4 p-5"
        :class="featuredSpan ? 'lg:p-6' : ''"
      >
        <div class="flex flex-col gap-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span class="font-medium">{{ project.category || 'Project' }}</span>
            <time class="font-mono">{{ periodLabel }}</time>
          </div>

          <h2
            class="font-bold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-violet-300"
            :class="featuredSpan ? 'text-xl sm:text-2xl' : 'text-lg'"
          >
            {{ project.title }}
          </h2>

          <p
            v-if="project.tagline && featuredSpan"
            class="text-sm font-medium text-indigo-600 dark:text-violet-300"
          >
            {{ project.tagline }}
          </p>

          <p class="line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {{ project.description }}
          </p>

          <!-- Curated core tech pills -->
          <ul v-if="visibleTech.length" class="mt-1 flex flex-wrap items-center gap-1.5">
            <li v-for="tech in visibleTech" :key="tech">
              <UiBadge>{{ tech }}</UiBadge>
            </li>
            <li v-if="extraTechCount > 0">
              <UiBadge variant="neutral">+{{ extraTechCount }}</UiBadge>
            </li>
          </ul>
        </div>

        <!-- Actions footer -->
        <div class="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-3.5 dark:border-white/[0.06]">
          <button
            type="button"
            class="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 transition-colors hover:text-indigo-600 dark:text-white dark:hover:text-violet-300"
            @click.stop="emit('select', project)"
          >
            <span>Case Study</span>
            <Icon
              name="mdi:arrow-right"
              class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>

          <div v-if="project.links?.length" class="flex items-center gap-2">
            <a
              v-for="item in project.links"
              :key="item.link"
              :href="item.link"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="`${item.live} for ${project.title}`"
              class="inline-flex items-center gap-1 rounded-md border border-slate-200/80 bg-white/80 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-white hover:text-slate-950 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:border-white/20 dark:hover:bg-white/10 dark:hover:text-white"
              @click.stop
            >
              <Icon :name="item.preview" class="h-3.5 w-3.5" aria-hidden="true" />
              <span>{{ item.live === 'Live Preview' ? 'Live' : item.live }}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </UiSpotlightCard>
</template>
