<script setup lang="ts">
useSeoMeta({
  title: 'About — realdms',
  description:
    'Kenali Dimas Oktavian (realdms) — seorang Front-end Developer otodidak dari Surabaya yang gemar membangun web modern dan berbagi di Medium.',
});

defineOgImage({
  url: 'https://res.cloudinary.com/duvpel2np/image/upload/v1710481946/Screenshot_2024-03-15_125148_fquim6.png',
  alt: 'About realdms',
});
</script>

<template>
  <div class="reading-shell space-y-14 pb-8">
    <Aboutme />
    <Artikel v-reveal />
    <Accordion v-reveal="60" />
    <Profil v-reveal="80" />
  </div>
</template>
