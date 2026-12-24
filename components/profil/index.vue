<script setup lang="ts">
const profil = '/v1681908492/portofolio/profil-removebg-preview_k5fd2a.png';
</script>

<template>
  <UiSpotlightCard as="div" padding-class="p-6 sm:p-8">
    <div class="flex flex-col items-center gap-5 sm:flex-row sm:text-left text-center">
      <div class="h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-indigo-50 to-rose-50 dark:border-white/10 dark:from-violet-950/50 dark:to-slate-900">
        <NuxtImg
          provider="cloudinary"
          preset="projectCard"
          :src="profil"
          alt="Dimas Oktavian portrait"
          width="112"
          height="112"
          loading="lazy"
          decoding="async"
          class="h-full w-full object-cover object-center"
        />
      </div>
      <div class="space-y-1.5">
        <h2 class="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          Dimas Oktavian
        </h2>
        <p class="text-sm font-medium text-indigo-600 dark:text-violet-400">
          Front-end Developer &amp; Web Designer
        </p>
        <p class="max-w-md text-sm text-slate-600 dark:text-slate-400">
          Fokus membangun pengalaman web yang cepat, responsif, dan menyenangkan dengan Vue, Nuxt, dan TypeScript.
        </p>
      </div>
    </div>
  </UiSpotlightCard>
</template>
