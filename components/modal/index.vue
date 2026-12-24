<script setup lang="ts">
import type { ProjectData } from '~/types/stepper';

defineProps<{
  data: ProjectData;
  isVideos?: boolean;
  content?: Record<string, any> | null;
}>();

const showModal = defineModel<boolean>({ default: false });
const route = useRoute();
const galleryStores = galleryStore();

const closeModal = () => {
  showModal.value = false;
  galleryStores.closeModal(String(route.name));
};
</script>

<template>
  <WorkDetailModal
    :open="Boolean(showModal)"
    :project="data"
    :content="content"
    @close="closeModal"
  />
</template>
