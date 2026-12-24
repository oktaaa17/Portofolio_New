<script setup lang="ts">
import type { Images } from '~/types/stepper';

withDefaults(
  defineProps<{
    images?: Images[];
    projectTitle?: string;
  }>(),
  {
    images: () => [],
    projectTitle: 'Project preview',
  }
);
</script>

<template>
  <WorkMediaViewer :images="images" :project-title="projectTitle" />
</template>
