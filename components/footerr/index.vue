<script setup lang="ts">
const year = new Date().getFullYear();

const footerLinks = [
  { to: '/about', label: 'About' },
  { to: '/work', label: 'Work' },
  { to: '/timeline', label: 'Timeline' },
  { to: '/stack', label: 'Stack' },
  { to: '/story', label: 'Story' },
  { to: '/blog', label: 'Blog' },
];
</script>

<template>
  <footer class="mt-20 border-t border-slate-200/70 dark:border-white/[0.08]">
    <div class="page-shell flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
      <div class="flex flex-col items-center gap-1 sm:items-start">
        <p class="text-sm font-semibold text-slate-900 dark:text-white">
          realdms
          <span class="mx-1 text-xs text-slate-400" aria-hidden="true">✦</span>
          <span class="font-medium text-slate-600 dark:text-slate-400">Dimas Oktavian</span>
        </p>
        <p class="text-xs text-slate-500 dark:text-slate-400">
          © {{ year }} — Stay hungry, stay foolish.
        </p>
      </div>

      <nav aria-label="Footer navigation">
        <ul class="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <li v-for="link in footerLinks" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="text-sm text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </footer>
</template>
