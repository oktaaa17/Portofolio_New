<script setup lang="ts">
const deskPicture = '/v1682418516/portofolio/setup.jpg';
</script>

<template>
  <div>
    <UiPageHeader
      eyebrow="About Me"
      title="About"
      description="Ketahui lebih banyak tentang perjalanan dan fokus saya — saya juga sesekali menulis catatan teknis di Medium."
    />

    <figure class="mt-4 flex flex-col items-center">
      <div class="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-sm dark:border-white/10 dark:bg-slate-900">
        <NuxtImg
          provider="cloudinary"
          preset="projectHero"
          :src="deskPicture"
          alt="Dimas Oktavian workspace setup"
          width="768"
          height="480"
          loading="eager"
          fetchpriority="high"
          decoding="async"
          class="h-full w-full object-cover grayscale transition-all duration-500 hover:grayscale-0"
        />
      </div>
      <figcaption class="mt-3 font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
        What's on my desk
      </figcaption>
    </figure>
  </div>
</template>
