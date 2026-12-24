<script setup lang="ts">
useSeoMeta({
  title: 'Blog — realdms',
  description:
    'Artikel teknis, catatan belajar Vue/Nuxt, dan studi kasus dari pengalaman pengembangan web Dimas Oktavian.',
});

const blogCountLimit = 6;
const { data: totalPages } = await useAsyncData('content-blog-count', async () => {
  const posts = await queryContent('/blog').only(['headline']).find();
  return Math.ceil(posts.length / blogCountLimit);
});
</script>

<template>
  <div class="reading-shell pb-8">
    <UiPageHeader
      eyebrow="Articles &amp; Notes"
      title="Blog"
      description="Berbagi proses, solusi teknis, dan studi kasus seputar Front-end Development serta pengembangan web modern."
    />

    <section id="main">
      <ContentQuery
        path="/blog"
        :only="['headline', 'description', 'excerpt', 'date', 'tags', '_path', 'image']"
        :sort="{ date: -1 }"
        :limit="blogCountLimit"
        v-slot="{ data }"
      >
        <BlogList :data="data" />
      </ContentQuery>

      <BlogPagination
        v-if="totalPages && totalPages > 1"
        class="mt-8"
        :current-page="1"
        :total-pages="totalPages"
        :next-page="totalPages > 1"
        base-url="/blog/"
        page-url="/blog/page/"
      />
    </section>
  </div>
</template>
