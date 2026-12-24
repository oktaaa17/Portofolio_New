<script setup lang="ts">
const { params } = useRoute();
const router = useRouter();
const blogCountLimit = 6;

const pageNumber = Number(params.number);
if (Number.isNaN(pageNumber) || pageNumber <= 0) {
  router.replace('/blog/');
}

const getPageLimit = (totalPosts: number) => Math.ceil(totalPosts / blogCountLimit);
</script>

<template>
  <div class="reading-shell pb-8">
    <UiPageHeader
      eyebrow="Archive"
      title="Blog"
      :description="`Halaman ${pageNumber} dari kumpulan artikel teknis dan studi kasus.`"
    />

    <ContentQuery
      path="/blog"
      :only="['headline', 'description', 'excerpt', 'date', 'tags', '_path', 'image']"
      :sort="{ date: -1 }"
      :skip="blogCountLimit * (pageNumber - 1)"
      :limit="blogCountLimit"
    >
      <template #default="{ data }">
        <section id="main">
          <BlogList :data="data" />
          <ContentQuery path="/blog" :only="['headline']">
            <template #default="{ data: allPosts }">
              <BlogPagination
                v-if="getPageLimit(allPosts.length) > 1"
                class="mt-8"
                :current-page="pageNumber"
                :total-pages="getPageLimit(allPosts.length)"
                :next-page="pageNumber < getPageLimit(allPosts.length)"
                base-url="/blog/"
                page-url="/blog/page/"
              />
            </template>
          </ContentQuery>
        </section>
      </template>

      <template #not-found>
        <UiEmptyState
          title="No posts on this page"
          description="Belum ada artikel di halaman ini."
          action-label="Back to Blog"
          @action="router.push('/blog')"
        />
      </template>
    </ContentQuery>
  </div>
</template>
