<script setup lang="ts">
/** Artigos (o blog da plataforma): a página /artigos do editor; sem ela, a do template. */
const { page } = useRhSite()
const current = computed(() => page('/artigos') ?? templateDefaultContent().pages.find(p => p.slug === '/artigos')!)
useSeoMeta({
  title: () => current.value.seoTitle || current.value.title,
  description: () => current.value.seoDescription || undefined
})
</script>

<template>
  <RhSiteSections :sections="current.sections" />
</template>
