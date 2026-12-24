<script setup lang="ts">
import { useClipboard } from '@vueuse/core';
import { WORK_PROJECTS } from '~/composables/timelineStore';

interface PaletteItem {
  id: string;
  group: 'Pages' | 'Projects' | 'Blog' | 'Actions';
  label: string;
  subtitle?: string;
  icon: string;
  action: () => void | Promise<void>;
}

const router = useRouter();
const colorMode = useColorMode();
const { isOpen, close } = useCommandPalette();
const pulseCounter = useState<number>('bg-pulse-trigger', () => 0);
const { copy } = useClipboard();

const query = ref('');
const activeIndex = ref(0);
const inputRef = ref<HTMLInputElement | null>(null);
const blogItems = ref<Array<{ _path: string; headline: string; description?: string }>>([]);
let blogLoaded = false;

const isMac = computed(
  () => import.meta.client && /mac|iphone|ipad/i.test(navigator.platform || '')
);

const loadBlogPosts = async () => {
  if (blogLoaded) return;
  blogLoaded = true;
  try {
    const posts = await queryContent('/blog')
      .only(['_path', 'headline', 'description'])
      .sort({ date: -1 })
      .find();
    blogItems.value = posts.filter((p): p is { _path: string; headline: string; description?: string } =>
      Boolean(p._path && p.headline)
    );
  } catch {
    blogItems.value = [];
  }
};

const navigateToPath = async (path: string) => {
  close();
  await router.push(path);
};

const allItems = computed<PaletteItem[]>(() => {
  const pages: PaletteItem[] = [
    { id: 'page-home', group: 'Pages', label: 'Home', subtitle: 'Overview & featured work', icon: 'mdi:home-outline', action: () => navigateToPath('/') },
    { id: 'page-work', group: 'Pages', label: 'Work', subtitle: 'All projects & case studies', icon: 'material-symbols:grid-view', action: () => navigateToPath('/work') },
    { id: 'page-timeline', group: 'Pages', label: 'Timeline', subtitle: 'Experience & education', icon: 'material-symbols:work-outline', action: () => navigateToPath('/timeline') },
    { id: 'page-stack', group: 'Pages', label: 'Stack', subtitle: 'Technologies & tools', icon: 'codicon:code', action: () => navigateToPath('/stack') },
    { id: 'page-about', group: 'Pages', label: 'About', subtitle: 'Bio, workspace & FAQ', icon: 'mdi:account-outline', action: () => navigateToPath('/about') },
    { id: 'page-story', group: 'Pages', label: 'Story', subtitle: 'Medium & external notes', icon: 'mdi:book-open-outline', action: () => navigateToPath('/story') },
    { id: 'page-blog', group: 'Pages', label: 'Blog', subtitle: 'Technical articles', icon: 'mdi:newspaper-variant-outline', action: () => navigateToPath('/blog') },
  ];

  const projects: PaletteItem[] = WORK_PROJECTS.map((project) => ({
    id: `proj-${project.slug}`,
    group: 'Projects',
    label: project.title,
    subtitle: project.tagline || project.category,
    icon: 'mdi:arrow-right',
    action: () => navigateToPath(`/work/${project.slug}`),
  }));

  const blogs: PaletteItem[] = blogItems.value.map((post) => ({
    id: `blog-${post._path}`,
    group: 'Blog',
    label: post.headline,
    subtitle: post.description,
    icon: 'mdi:file-document-outline',
    action: () => navigateToPath(post._path),
  }));

  const actions: PaletteItem[] = [
    {
      id: 'act-theme',
      group: 'Actions',
      label: colorMode.value === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      subtitle: 'Toggle appearance theme',
      icon: colorMode.value === 'dark' ? 'material-symbols:light-mode' : 'material-symbols:dark-mode',
      action: () => {
        colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark';
        close();
      },
    },
    {
      id: 'act-email',
      group: 'Actions',
      label: 'Copy email address',
      subtitle: 'dimas.ooktavian.17@gmail.com',
      icon: 'mdi:content-copy',
      action: async () => {
        await copy('dimas.ooktavian.17@gmail.com');
        close();
      },
    },
    {
      id: 'act-pulse',
      group: 'Actions',
      label: 'Trigger background glow pulse',
      subtitle: 'Replay ambient transition pulse',
      icon: 'mdi:lightning-bolt',
      action: () => {
        pulseCounter.value += 1;
        close();
      },
    },
  ];

  return [...pages, ...projects, ...blogs, ...actions];
});

const filteredItems = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return allItems.value;
  return allItems.value.filter(
    (item) =>
      item.label.toLowerCase().includes(q) ||
      (item.subtitle ?? '').toLowerCase().includes(q) ||
      item.group.toLowerCase().includes(q)
  );
});

const groupedItems = computed(() => {
  const groups: Array<{ name: PaletteItem['group']; items: Array<PaletteItem & { flatIndex: number }> }> = [];
  const map = new Map<PaletteItem['group'], Array<PaletteItem & { flatIndex: number }>>();

  filteredItems.value.forEach((item, flatIndex) => {
    const bucket = map.get(item.group) ?? [];
    bucket.push({ ...item, flatIndex });
    if (!map.has(item.group)) {
      map.set(item.group, bucket);
      groups.push({ name: item.group, items: bucket });
    }
  });
  return groups;
});

watch(query, () => {
  activeIndex.value = 0;
});

watch(isOpen, async (open) => {
  if (!import.meta.client) return;
  if (open) {
    query.value = '';
    activeIndex.value = 0;
    document.body.style.overflow = 'hidden';
    loadBlogPosts();
    await nextTick();
    inputRef.value?.focus();
  } else {
    document.body.style.overflow = '';
  }
});

const runActive = () => {
  const item = filteredItems.value[activeIndex.value];
  if (item) item.action();
};

const handleGlobalKeydown = (event: KeyboardEvent) => {
  const key = event.key.toLowerCase();
  if ((event.metaKey || event.ctrlKey) && key === 'k') {
    event.preventDefault();
    isOpen.value = !isOpen.value;
    return;
  }
  if (!isOpen.value) return;
  if (key === 'escape') {
    event.preventDefault();
    close();
  } else if (key === 'arrowdown') {
    event.preventDefault();
    if (filteredItems.value.length) {
      activeIndex.value = (activeIndex.value + 1) % filteredItems.value.length;
    }
  } else if (key === 'arrowup') {
    event.preventDefault();
    if (filteredItems.value.length) {
      activeIndex.value =
        (activeIndex.value - 1 + filteredItems.value.length) % filteredItems.value.length;
    }
  } else if (key === 'enter') {
    event.preventDefault();
    runActive();
  }
};

onMounted(() => {
  window.addEventListener('keydown', handleGlobalKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleGlobalKeydown);
  if (import.meta.client) {
    document.body.style.overflow = '';
  }
});
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="isOpen"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        class="fixed inset-0 z-[120] flex items-start justify-center px-3 pt-[12vh] sm:px-6"
      >
        <div
          aria-hidden="true"
          class="absolute inset-0 bg-slate-950/55 backdrop-blur-sm"
          @click="close"
        />

        <div
          class="modal-panel relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-2xl shadow-slate-950/25 backdrop-blur-xl dark:border-white/10 dark:bg-[#0D1018]/95"
        >
          <!-- Search input -->
          <div class="flex items-center gap-3 border-b border-slate-200/80 px-4 py-3 dark:border-white/10">
            <Icon name="mdi:magnify" class="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
            <input
              ref="inputRef"
              v-model="query"
              type="search"
              placeholder="Jump to pages, projects, blog, or actions..."
              aria-label="Search commands"
              class="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white dark:placeholder:text-slate-500"
            />
            <kbd
              class="hidden rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-500 sm:inline-block dark:border-white/10 dark:bg-white/5 dark:text-slate-400"
            >
              ESC
            </kbd>
          </div>

          <!-- Results list -->
          <div class="max-h-[55vh] overflow-y-auto p-2">
            <div v-if="!groupedItems.length" class="px-4 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              No results found for "{{ query }}".
            </div>

            <div v-for="group in groupedItems" :key="group.name" class="mb-2 last:mb-0">
              <p class="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {{ group.name }}
              </p>
              <ul>
                <li v-for="item in group.items" :key="item.id">
                  <button
                    type="button"
                    class="flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors"
                    :class="
                      item.flatIndex === activeIndex
                        ? 'bg-indigo-50 text-indigo-700 dark:bg-violet-500/15 dark:text-violet-200'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/[0.05]'
                    "
                    @mouseenter="activeIndex = item.flatIndex"
                    @click="item.action()"
                  >
                    <Icon :name="item.icon" class="h-4 w-4 shrink-0 opacity-80" aria-hidden="true" />
                    <div class="min-w-0 flex-1">
                      <p class="truncate text-sm font-medium">{{ item.label }}</p>
                      <p
                        v-if="item.subtitle"
                        class="truncate text-xs text-slate-500 dark:text-slate-400"
                      >
                        {{ item.subtitle }}
                      </p>
                    </div>
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <!-- Footer hints -->
          <footer class="flex items-center justify-between border-t border-slate-200/80 px-4 py-2 text-[11px] text-slate-500 dark:border-white/10 dark:text-slate-400">
            <div class="flex items-center gap-3">
              <span>↑↓ navigate</span>
              <span>↵ select</span>
            </div>
            <span class="font-mono">{{ isMac ? '⌘K' : 'Ctrl+K' }}</span>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
