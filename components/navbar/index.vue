<script setup lang="ts">
const route = useRoute();
const colorMode = useColorMode();
const { open: openPalette } = useCommandPalette();
const navOpen = ref(false);

const socials = [
  {
    label: 'Kunjungi profil LinkedIn Dimas Oktavian',
    url: 'https://www.linkedin.com/in/dimas-oktavian/',
    icon: 'mdi:linkedin',
  },
  {
    label: 'Kunjungi profil GitHub Dimas Oktavian',
    url: 'https://github.com/Dimas-oktavian17',
    icon: 'mdi:github',
  },
];

const navLinks = [
  { to: '/about', label: 'About' },
  { to: '/work', label: 'Work' },
  { to: '/timeline', label: 'Timeline' },
  { to: '/stack', label: 'Stack' },
  { to: '/story', label: 'Story' },
  { to: '/blog', label: 'Blog' },
];

const isActive = (path: string) => {
  if (path === '/') return route.path === '/';
  return route.path === path || route.path.startsWith(`${path}/`);
};

const toggleTheme = () => {
  const isDark = colorMode.value === 'dark';
  colorMode.preference = isDark ? 'light' : 'dark';
};

const closeMenu = () => {
  navOpen.value = false;
};

watch(
  () => route.fullPath,
  () => {
    navOpen.value = false;
  }
);

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && navOpen.value) {
    navOpen.value = false;
  }
};

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown);
});
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
    <nav
      aria-label="Primary navigation"
      class="mx-auto flex max-w-5xl items-center justify-between rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-2.5 shadow-sm shadow-slate-900/[0.03] backdrop-blur-xl transition-colors dark:border-white/10 dark:bg-[#0D1018]/75"
    >
      <!-- Brand (wordmark only) -->
      <NuxtLink
        to="/"
        class="rounded-lg px-1 py-0.5 text-lg font-bold tracking-tight transition-all duration-300 hover:opacity-80"
      >
        <span class="bg-gradient-to-tr from-[#ff1b6b] via-[#8D2DE3] to-[#45caff] bg-clip-text text-transparent dark:from-[#40c9ff] dark:via-[#a855f7] dark:to-[#e81cff]">
          realdms
        </span>
      </NuxtLink>

      <!-- Desktop nav links -->
      <ul class="hidden items-center gap-1 md:flex">
        <li v-for="item in navLinks" :key="item.to">
          <NuxtLink
            :to="item.to"
            :aria-current="isActive(item.to) ? 'page' : undefined"
            class="relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors duration-200"
            :class="
              isActive(item.to)
                ? 'bg-slate-900/[0.06] text-slate-950 dark:bg-white/10 dark:text-white'
                : 'text-slate-600 hover:bg-slate-900/[0.04] hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white'
            "
          >
            {{ item.label }}
          </NuxtLink>
        </li>
      </ul>

      <!-- Actions -->
      <div class="flex items-center gap-1">
        <!-- Quick Command Palette trigger -->
        <button
          type="button"
          aria-label="Open command palette (Ctrl+K)"
          class="mr-1 inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/70 px-2 text-xs font-medium text-slate-500 transition-colors hover:border-slate-300 hover:bg-white hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400 dark:hover:border-white/20 dark:hover:bg-white/10 dark:hover:text-white"
          @click="openPalette"
        >
          <Icon name="mdi:magnify" class="h-3.5 w-3.5" aria-hidden="true" />
          <span class="hidden lg:inline">Search</span>
          <kbd class="hidden rounded border border-slate-200/80 bg-slate-100/80 px-1 font-mono text-[10px] leading-4 text-slate-500 lg:inline dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-400">
            Ctrl K
          </kbd>
        </button>

        <div class="hidden items-center gap-0.5 border-r border-slate-200/80 pr-2 sm:flex dark:border-white/10">
          <a
            v-for="social in socials"
            :key="social.url"
            :href="social.url"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="social.label"
            class="flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-900/[0.05] hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <Icon :name="social.icon" class="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle color mode"
          class="flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-900/[0.05] hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
          @click="toggleTheme"
        >
          <Icon name="material-symbols:dark-mode" class="hidden h-4 w-4 dark:block" aria-hidden="true" />
          <Icon name="material-symbols:light-mode" class="block h-4 w-4 dark:hidden" aria-hidden="true" />
        </button>

        <button
          type="button"
          aria-controls="mobile-nav-menu"
          :aria-expanded="navOpen ? 'true' : 'false'"
          :aria-label="navOpen ? 'Close navigation menu' : 'Open navigation menu'"
          class="flex h-8 w-8 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-900/[0.05] md:hidden dark:text-slate-200 dark:hover:bg-white/10"
          @click="navOpen = !navOpen"
        >
          <Icon
            :name="navOpen ? 'mdi:close' : 'mdi:menu'"
            class="h-5 w-5"
            aria-hidden="true"
          />
        </button>
      </div>
    </nav>

    <!-- Mobile dropdown -->
    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="navOpen"
        id="mobile-nav-menu"
        class="mx-auto mt-2 max-w-5xl rounded-2xl border border-slate-200/80 bg-white/95 p-3 shadow-lg backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-[#0D1018]/95"
      >
        <ul class="flex flex-col gap-1">
          <li v-for="item in navLinks" :key="item.to">
            <NuxtLink
              :to="item.to"
              :aria-current="isActive(item.to) ? 'page' : undefined"
              class="block rounded-lg px-3 py-2 text-sm font-medium transition-colors"
              :class="
                isActive(item.to)
                  ? 'bg-slate-900/[0.06] text-slate-950 dark:bg-white/10 dark:text-white'
                  : 'text-slate-600 hover:bg-slate-900/[0.04] hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white'
              "
              @click="closeMenu"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
        <div class="mt-3 flex items-center gap-2 border-t border-slate-200/80 pt-3 dark:border-white/10">
          <a
            v-for="social in socials"
            :key="social.url"
            :href="social.url"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="social.label"
            class="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/80 text-slate-600 transition-colors hover:text-slate-950 dark:border-white/10 dark:text-slate-300 dark:hover:text-white"
          >
            <Icon :name="social.icon" class="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </Transition>
  </header>
</template>
