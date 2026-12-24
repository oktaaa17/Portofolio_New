<script setup lang="ts">
const cvUrl =
  'https://drive.google.com/file/d/1x_GHNi6RcoZy65vQSTHSWHjt5bs-Dp8x/view?usp=sharing';

const quickStats = [
  { label: 'Focus', value: 'Vue / Nuxt / TS' },
  { label: 'Base', value: 'Surabaya, ID' },
  { label: 'Experience', value: '2021 – Present' },
];
</script>

<template>
  <section class="flex flex-col items-start gap-6 pb-8 pt-28 sm:pt-36">
    <!-- Status pill -->
    <div
      class="reveal-up inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-500/10 dark:text-emerald-300"
      style="--reveal-delay: 0ms"
    >
      <span class="relative flex h-2 w-2" aria-hidden="true">
        <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
      </span>
      <span>Open for Front-end opportunities</span>
    </div>

    <!-- Intro headline -->
    <div class="reveal-up max-w-3xl space-y-4" style="--reveal-delay: 70ms">
      <div class="flex items-center gap-3">
        <Icon
          name="mdi:hand-wave"
          class="h-10 w-10 text-indigo-500 transition-transform duration-300 hover:rotate-12 sm:h-12 sm:w-12 dark:text-violet-400"
          aria-hidden="true"
        />
        <p class="font-mono text-sm font-medium text-slate-600 dark:text-slate-400">
          Hi, I'm <span class="text-slate-900 dark:text-white">realdms</span>
        </p>
      </div>

      <h1 class="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
        Dimas Okta<span class="brand-gradient-text">.</span>
        <span class="mt-2 block text-2xl font-semibold text-slate-600 sm:text-3xl dark:text-slate-300">
          Front-end Developer &amp; Web Designer
        </span>
      </h1>

      <p class="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
        Passion dalam membangun antarmuka web yang cepat, aksesibel, dan rapi.
        Saya menghabiskan sebagian besar waktu merancang project Vue/Nuxt,
        menulis studi kasus di Medium, dan terus mengeksplorasi teknologi web modern.
      </p>
    </div>

    <!-- CTA actions -->
    <div class="reveal-up flex flex-wrap items-center gap-3 pt-1" style="--reveal-delay: 140ms">
      <NuxtLink to="/work" class="btn-primary px-5 py-2.5">
        <span>Explore Work</span>
        <Icon name="mdi:arrow-right" class="h-4 w-4" aria-hidden="true" />
      </NuxtLink>

      <a
        :href="cvUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="btn-secondary px-5 py-2.5"
      >
        <Icon name="mdi:open-in-new" class="h-4 w-4" aria-hidden="true" />
        <span>Download CV</span>
      </a>

      <NuxtLink
        to="/about"
        class="inline-flex items-center gap-1 px-2 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
      >
        About me
      </NuxtLink>
    </div>

    <!-- Compact metadata strip -->
    <dl
      class="reveal-up mt-4 grid w-full grid-cols-1 gap-3 border-t border-slate-200/70 pt-6 sm:grid-cols-3 dark:border-white/[0.08]"
      style="--reveal-delay: 210ms"
    >
      <div
        v-for="stat in quickStats"
        :key="stat.label"
        class="flex flex-col gap-0.5"
      >
        <dt class="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {{ stat.label }}
        </dt>
        <dd class="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
          {{ stat.value }}
        </dd>
      </div>
    </dl>
  </section>
</template>
