<script setup lang="ts">
// Cartão de um artigo: capa, assunto, data, título e resumo.
const props = withDefaults(defineProps<{ post: { slug: string, title: string, excerpt: string | null, tags: string[], publishedAt: string | null, cover: any }, topics?: string[], excerpt?: boolean }>(), { topics: () => [], excerpt: false })
const topic = computed(() => templateTopic(props.post.tags, props.topics))
</script>

<template>
  <NuxtLink :to="`/artigos/${post.slug}`" class="a-article">
    <RhImage :image="post.cover?.landscape" format="LANDSCAPE" class="a-article__img" sizes="(min-width: 1000px) 400px, 100vw" />
    <span class="a-meta"><template v-if="topic"><span class="a-gold">{{ topic }}</span><span aria-hidden="true">—</span></template><span>{{ rhBlogDate(post.publishedAt) }}</span></span>
    <h3>{{ post.title }}</h3>
    <span v-if="excerpt && post.excerpt" class="a-small">{{ post.excerpt }}</span>
    <span class="a-more">Ler artigo <span class="a-gold" aria-hidden="true">↗</span></span>
  </NuxtLink>
</template>
