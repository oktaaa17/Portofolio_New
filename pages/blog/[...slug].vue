<script setup lang="ts">
const { $formatDate } = useNuxtApp();
const { path } = useRoute();
const siteConfig = useSiteConfig();

const cleanPath = path.replace(/\/+$/, '');

const { data } = await useAsyncData(`content-${cleanPath}`, async () => {
  const [article, surround] = await Promise.all([
    queryContent('/blog').where({ _path: cleanPath }).findOne(),
    queryContent('/blog')
      .sort({ date: -1 })
      .only(['_path', 'headline', 'excerpt'])
      .findSurround(cleanPath, { before: 1, after: 1 }),
  ]);
  return { article, surround };
});

const siteUrl = (siteConfig.url || '').replace(/\/+$/, '');
const canonicalPath = siteUrl ? `${siteUrl}${cleanPath}/` : `${cleanPath}/`;
const socialSrc = data.value?.article?.socialImage?.src;
const socialImage = socialSrc
  ? socialSrc.startsWith('http')
    ? socialSrc
    : `${siteUrl}${socialSrc}`
  : undefined;

const authorProfile = {
  '@type': 'Person',
  name: data.value?.article?.author || 'Dimas Oktavian',
  url: siteUrl ? `${siteUrl}/about` : '/about',
};

if (data.value?.article) {
  useSeoMeta({
    title: data.value.article.title || data.value.article.headline,
    description: data.value.article.description,
    author: data.value.article.author || 'Dimas Oktavian',
    ogTitle: data.value.article.headline,
    ogDescription: data.value.article.description,
    ogType: 'article',
    ogImage: socialImage,
    twitterCard: 'summary_large_image',
    twitterTitle: data.value.article.headline,
    twitterDescription: data.value.article.description,
    twitterImage: socialImage,
  });

  useHead({
    link: siteUrl ? [{ rel: 'canonical', href: canonicalPath }] : [],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonicalPath,
          },
          url: canonicalPath,
          image: socialImage,
          headline: data.value.article.headline,
          abstract: data.value.article.excerpt,
          datePublished: data.value.article.date,
          dateModified: data.value.article.dateUpdated || data.value.article.date,
          author: authorProfile,
          publisher: authorProfile,
        }),
      },
    ],
  });
}

// Lightweight reading progress bar
const readingProgress = ref(0);
let progressRaf: number | null = null;

const updateProgress = () => {
  if (progressRaf !== null) return;
  progressRaf = requestAnimationFrame(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    readingProgress.value = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    progressRaf = null;
  });
};

onMounted(() => {
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateProgress);
  if (progressRaf !== null) cancelAnimationFrame(progressRaf);
});
</script>

<template>
  <div class="page-shell pb-12 pt-24 sm:pt-28">
    <!-- Reading progress bar -->
    <div
      aria-hidden="true"
      class="fixed inset-x-0 top-0 z-[60] h-0.5 bg-transparent"
    >
      <div
        class="h-full bg-gradient-to-r from-[#256BFA] via-[#8D2DE3] to-[#EC4899] transition-[width] duration-75"
        :style="{ width: `${readingProgress}%` }"
      />
    </div>

    <ContentDoc>
      <template #default="{ doc }">
        <article class="mx-auto max-w-5xl">
          <!-- Breadcrumbs -->
          <nav aria-label="Breadcrumb" class="mb-6">
            <ol
              itemscope
              itemtype="https://schema.org/BreadcrumbList"
              class="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400"
            >
              <li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
                <NuxtLink itemprop="item" to="/" class="transition-colors hover:text-slate-900 dark:hover:text-white">
                  <span itemprop="name">Home</span>
                </NuxtLink>
                <meta itemprop="position" content="1" />
              </li>
              <li aria-hidden="true">/</li>
              <li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
                <NuxtLink itemprop="item" to="/blog" class="transition-colors hover:text-slate-900 dark:hover:text-white">
                  <span itemprop="name">Blog</span>
                </NuxtLink>
                <meta itemprop="position" content="2" />
              </li>
              <li aria-hidden="true">/</li>
              <li
                class="truncate text-slate-800 dark:text-slate-200"
                itemprop="itemListElement"
                itemscope
                itemtype="https://schema.org/ListItem"
              >
                <span itemprop="name">{{ doc.headline }}</span>
                <meta itemprop="position" content="3" />
              </li>
            </ol>
          </nav>

          <!-- Article header -->
          <header class="mb-10 max-w-3xl border-b border-slate-200/80 pb-8 dark:border-white/10">
            <h1 class="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
              {{ doc.headline }}
            </h1>
            <p class="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {{ doc.description }}
            </p>

            <div class="mt-6 flex items-center gap-3">
              <img
                src="/profil.jpeg"
                :alt="doc.author || 'Dimas Oktavian'"
                width="44"
                height="44"
                loading="eager"
                decoding="async"
                class="h-11 w-11 rounded-full border border-slate-200 object-cover dark:border-white/15"
              />
              <div class="text-sm">
                <NuxtLink
                  :to="doc.authorUrl || '/about'"
                  class="font-semibold text-slate-900 hover:text-indigo-600 dark:text-white dark:hover:text-violet-400"
                >
                  {{ doc.author || 'Dimas Oktavian' }}
                </NuxtLink>
                <p class="text-xs text-slate-500 dark:text-slate-400">
                  <time :datetime="doc.date">{{ $formatDate(doc.date) }}</time>
                  <span v-if="doc.dateUpdated"> · Updated {{ $formatDate(doc.dateUpdated) }}</span>
                </p>
              </div>
            </div>
          </header>

          <!-- Article layout + sticky TOC -->
          <div class="grid gap-10 lg:grid-cols-12">
            <div class="min-w-0 lg:col-span-8">
              <ContentRenderer
                :value="doc"
                class="prose prose-slate max-w-none dark:prose-invert prose-headings:scroll-mt-24 prose-headings:tracking-tight prose-a:font-medium prose-a:text-indigo-600 prose-a:no-underline hover:prose-a:underline dark:prose-a:text-violet-400 prose-pre:m-0 prose-pre:border-0 prose-pre:bg-transparent prose-pre:p-4"
              />
            </div>

            <aside
              v-if="doc.body?.toc?.links?.length"
              class="hidden lg:col-span-4 lg:block"
            >
              <div class="surface-panel sticky top-24 p-5">
                <BlogTableOfContents :links="doc.body.toc.links" />
              </div>
            </aside>
          </div>
        </article>
      </template>

      <template #not-found>
        <SectionsError />
      </template>
    </ContentDoc>
  </div>
</template>
