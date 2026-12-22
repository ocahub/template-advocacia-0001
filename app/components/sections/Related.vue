<script setup lang="ts">
// Últimos artigos, de um assunto ou de todos (nas páginas das áreas).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
const { editing } = useRhSite()
const { data } = await useRhBlogPosts()
const any = computed(() => (data.value?.items ?? []).some(x => !p.value.topic || x.tags.some(t => templateSameTopic(t, p.value.topic))))
</script>

<template>
  <!-- Sem artigo do assunto, a seção não aparece no site. -->
  <section v-if="any || editing" :id="p.anchor || undefined" class="a-sec" :class="{ 'a-bg-2': p.tone === 'faixa' }">
    <div class="a-wrap">
      <SecHead :p="p" align="split"><NuxtLink v-if="p.button" to="/artigos" class="a-btn a-btn--line">{{ company.text(p.button) }}</NuxtLink></SecHead>
      <ArticleGrid :topic="p.topic" :topics="p.topic ? [p.topic] : []" :max="3" :fill="false" />
    </div>
  </section>
</template>
