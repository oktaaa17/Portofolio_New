<script setup lang="ts">
import type { Images } from '~/types/stepper';

interface Props {
  images?: Images[];
  videoPath?: string;
  projectTitle: string;
}

const props = withDefaults(defineProps<Props>(), {
  images: () => [],
  videoPath: undefined,
});

const config = useRuntimeConfig();
const activeTab = ref<'gallery' | 'video'>('gallery');
const activeIndex = ref(0);

const hasVideo = computed(() => Boolean(props.videoPath));
const activeImage = computed(() => props.images[activeIndex.value] ?? props.images[0]);

const videoUrl = computed(() => {
  if (!props.videoPath) return '';
  if (props.videoPath.startsWith('http')) return props.videoPath;
  const cloud = config.public.cloudinaryCloudName || 'duvpel2np';
  const normalized = props.videoPath.startsWith('/') ? props.videoPath : `/${props.videoPath}`;
  return `https://res.cloudinary.com/${cloud}/video/upload/q_auto,f_auto,h_720${normalized}`;
});

const prevSlide = () => {
  if (!props.images.length) return;
  activeIndex.value = (activeIndex.value - 1 + props.images.length) % props.images.length;
};

const nextSlide = () => {
  if (!props.images.length) return;
  activeIndex.value = (activeIndex.value + 1) % props.images.length;
};

watch(
  () => props.projectTitle,
  () => {
    activeIndex.value = 0;
    activeTab.value = 'gallery';
  }
);
</script>

<template>
  <div class="flex flex-col gap-3">
    <!-- Mode switcher when video exists -->
    <div
      v-if="hasVideo && images.length"
      role="tablist"
      aria-label="Project media mode"
      class="inline-flex w-fit rounded-lg border border-slate-200/80 bg-slate-100/80 p-1 dark:border-white/10 dark:bg-white/[0.04]"
    >
      <button
        type="button"
        role="tab"
        :aria-selected="activeTab === 'gallery' ? 'true' : 'false'"
        class="inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors"
        :class="
          activeTab === 'gallery'
            ? 'bg-white text-slate-950 shadow-sm dark:bg-white/15 dark:text-white'
            : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
        "
        @click="activeTab = 'gallery'"
      >
        <Icon name="mdi:image-multiple-outline" class="h-3.5 w-3.5" aria-hidden="true" />
        <span>Gallery ({{ images.length }})</span>
      </button>
      <button
        type="button"
        role="tab"
        :aria-selected="activeTab === 'video' ? 'true' : 'false'"
        class="inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors"
        :class="
          activeTab === 'video'
            ? 'bg-white text-slate-950 shadow-sm dark:bg-white/15 dark:text-white'
            : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
        "
        @click="activeTab = 'video'"
      >
        <Icon name="mdi:play-circle-outline" class="h-3.5 w-3.5" aria-hidden="true" />
        <span>Demo Video</span>
      </button>
    </div>

    <!-- Gallery view -->
    <div v-if="activeTab === 'gallery' && activeImage" class="flex flex-col gap-2.5">
      <div class="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 dark:border-white/10 dark:bg-slate-900">
        <img
          :src="activeImage.url"
          :alt="activeImage.alt || `${projectTitle} screenshot ${activeIndex + 1}`"
          width="800"
          height="500"
          loading="eager"
          decoding="async"
          class="h-full w-full object-cover object-top"
        />

        <template v-if="images.length > 1">
          <button
            type="button"
            aria-label="Previous image"
            class="absolute left-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-950/60 text-white backdrop-blur-sm transition-colors hover:bg-slate-950/80"
            @click="prevSlide"
          >
            <Icon name="mdi:chevron-left" class="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            class="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-950/60 text-white backdrop-blur-sm transition-colors hover:bg-slate-950/80"
            @click="nextSlide"
          >
            <Icon name="mdi:chevron-right" class="h-5 w-5" aria-hidden="true" />
          </button>
          <span
            class="absolute bottom-2.5 right-2.5 rounded-full bg-slate-950/65 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white backdrop-blur-sm"
          >
            {{ activeIndex + 1 }} / {{ images.length }}
          </span>
        </template>
      </div>

      <!-- Thumbnails -->
      <div
        v-if="images.length > 1"
        class="scrollbar-none flex gap-2 overflow-x-auto pb-1"
      >
        <button
          v-for="(img, idx) in images"
          :key="img.id"
          type="button"
          :aria-label="`Show screenshot ${idx + 1}`"
          class="aspect-[16/10] w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all"
          :class="
            idx === activeIndex
              ? 'border-indigo-500 opacity-100 dark:border-violet-400'
              : 'border-transparent opacity-55 hover:opacity-90'
          "
          @click="activeIndex = idx"
        >
          <img
            :src="img.url"
            :alt="img.alt || `${projectTitle} thumbnail ${idx + 1}`"
            width="160"
            height="100"
            loading="lazy"
            decoding="async"
            class="h-full w-full object-cover object-top"
          />
        </button>
      </div>
    </div>

    <!-- Native lightweight Cloudinary video player (lazy-loaded on tab click) -->
    <div
      v-else-if="activeTab === 'video' && videoUrl"
      class="aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200/80 bg-black dark:border-white/10"
    >
      <video
        controls
        preload="metadata"
        playsinline
        :poster="images[0]?.url"
        class="h-full w-full object-contain"
      >
        <source :src="videoUrl" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  </div>
</template>
