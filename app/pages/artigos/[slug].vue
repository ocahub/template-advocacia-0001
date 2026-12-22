<script setup lang="ts">
/**
 * Um artigo (post do Gestor de mídias › Blog): assunto, tempo de leitura, capa, o texto do
 * editor visual (HTML já limpo no media-service), os assuntos e outros artigos. Estática:
 * gerada no build com o post no ar.
 */
const route = useRoute()
const seo = useRhSeo()
const url = useRequestURL()
const { page } = useRhSite()
const slug = computed(() => String(route.params.slug ?? ''))
const { data: post, error } = await useRhBlogPost(slug)
if (error.value || !post.value) throw createError({ statusCode: error.value?.statusCode ?? 404, message: 'Artigo não encontrado', fatal: true })
const p = computed(() => post.value!)
const topics = computed(() => templateList(page('/artigos')?.sections.find(s => s.type === 'articles')?.props.topics))
const topic = computed(() => templateTopic(p.value.tags, topics.value))
const minutes = computed(() => Math.max(1, Math.round(p.value.contentHtml.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 200)))
const description = computed(() => p.value.seoDescription || p.value.excerpt || '')
const image = computed(() => p.value.cover?.landscape?.full?.url ?? seo.image.value)

useSeoMeta({
  title: () => p.value.seoTitle || p.value.title,
  description: () => description.value,
  ogType: 'article',
  ogTitle: () => p.value.seoTitle || p.value.title,
  ogDescription: () => description.value,
  ogImage: () => image.value,
  articlePublishedTime: () => p.value.publishedAt ?? undefined
})
useHead({
  script: computed(() => [{
    type: 'application/ld+json',
    key: 'a-article',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      'headline': p.value.title,
      'url': url.href.split('?')[0],
      ...(description.value ? { description: description.value } : {}),
      ...(image.value ? { image: [image.value] } : {}),
      ...(p.value.publishedAt ? { datePublished: p.value.publishedAt } : {}),
      'keywords': p.value.tags.join(', ')
    }).replace(/</g, '\\u003c')
  }])
})
</script>

<template>
  <article>
    <header class="a-wrap a-post__head">
      <nav class="a-crumbs" aria-label="Você está em">
        <NuxtLink to="/">Início</NuxtLink><span aria-hidden="true">/</span><NuxtLink to="/artigos">Artigos</NuxtLink>
        <template v-if="topic"><span aria-hidden="true">/</span><NuxtLink :to="{ path: '/artigos', query: { assunto: topic } }" class="a-gold">{{ topic }}</NuxtLink></template>
      </nav>
      <h1 class="a-post__title">{{ p.title }}</h1>
      <p v-if="p.excerpt" class="a-lead">{{ p.excerpt }}</p>
      <p class="a-meta"><time :datetime="p.publishedAt ?? undefined">{{ rhBlogDate(p.publishedAt) }}</time><span aria-hidden="true">—</span><span>{{ minutes }} min de leitura</span></p>
    </header>
    <div v-if="p.cover?.landscape" class="a-wrap a-post__cover"><RhImage :image="p.cover.landscape" format="LANDSCAPE" eager sizes="(min-width: 1280px) 1216px, 100vw" /></div>
    <!-- eslint-disable-next-line vue/no-v-html -- HTML limpo no media-service (lista fechada de marcações) -->
    <div class="a-wrap a-post__body rh-prose" v-html="p.contentHtml" />
    <footer class="a-wrap a-post__foot">
      <NuxtLink v-for="t in p.tags" :key="t" :to="{ path: '/artigos', query: { assunto: t } }" class="a-chip">{{ t }}</NuxtLink>
      <a v-if="p.instagramUrl" :href="p.instagramUrl" target="_blank" rel="noopener">Ver no Instagram ↗</a>
    </footer>
    <section class="a-sec a-bg-2">
      <div class="a-wrap">
        <div class="a-head a-head--split"><h2>Leia também</h2><NuxtLink to="/artigos" class="a-btn a-btn--line">Ver todos os artigos</NuxtLink></div>
        <ArticleGrid :topic="topic" :topics="topics" :except="p.slug" :max="3" />
      </div>
    </section>
  </article>
</template>
