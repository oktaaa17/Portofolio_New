<script setup lang="ts">
useSeoMeta({
  title: 'Story — realdms',
  description:
    'Cerita perjalanan dan studi kasus yang saya bagikan di Medium dan LinkedIn.',
});

const socialLinks = [
  {
    label: 'Medium',
    href: 'https://medium.com/@dimas.ooktavian.17',
    icon: 'mdi:medium',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/dimas-oktavian/',
    icon: 'mdi:linkedin',
  },
];
</script>

<template>
  <div class="reading-shell pb-8">
    <UiPageHeader
      eyebrow="Notes &amp; Reflections"
      title="Story"
      description="Kadang saya membagikan proses belajar dan studi kasus melalui Medium maupun LinkedIn."
    >
      <div class="mt-4 flex flex-wrap items-center justify-center gap-3">
        <a
          v-for="item in socialLinks"
          :key="item.href"
          :href="item.href"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-secondary px-4 py-2"
        >
          <Icon :name="item.icon" class="h-4 w-4" aria-hidden="true" />
          <span>{{ item.label }}</span>
        </a>
      </div>
    </UiPageHeader>

    <Storytxt />
  </div>
</template>
