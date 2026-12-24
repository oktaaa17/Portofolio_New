<script setup lang="ts">
import type { ProjectData } from '~/types/stepper';

interface Props {
  projects: ProjectData[];
  latestSlug?: string;
  highlightFirst?: boolean;
  columns?: 2 | 3;
}

const props = withDefaults(defineProps<Props>(), {
  latestSlug: '',
  highlightFirst: false,
  columns: 2,
});

const emit = defineEmits<{
  (e: 'select', project: ProjectData): void;
}>();

const gridClass = computed(() =>
  props.columns === 3
    ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
    : 'grid-cols-1 md:grid-cols-2'
);
</script>

<template>
  <div class="grid gap-5" :class="gridClass">
    <WorkCard
      v-for="(project, index) in projects"
      :key="project.slug"
      v-reveal="Math.min(index * 55, 240)"
      :project="project"
      :featured-span="highlightFirst && index === 0 && projects.length > 1"
      :is-latest="Boolean(latestSlug && project.slug === latestSlug)"
      :priority="index === 0"
      @select="emit('select', $event)"
    />
  </div>
</template>
