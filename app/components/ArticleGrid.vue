<script setup lang="ts">
// Os últimos artigos de um assunto (completa com os outros quando faltam), sem o que está aberto.
const props = withDefaults(defineProps<{ topic?: string, topics?: string[], except?: string, max?: number, fill?: boolean }>(), { topic: '', topics: () => [], except: '', max: 3, fill: true })
const { editing } = useRhSite()
const { data } = await useRhBlogPosts()
const posts = computed(() => {
  const all = (data.value?.items ?? []).filter(p => p.slug !== props.except)
  if (!props.topic) return all.slice(0, props.max)
  const same = all.filter(p => p.tags.some(t => templateSameTopic(t, props.topic)))
  return [...same, ...(props.fill ? all.filter(p => !same.includes(p)) : [])].slice(0, props.max)
})
</script>

<template>
  <div v-if="posts.length" class="a-articles"><ArticleCard v-for="p in posts" :key="p.slug" :post="p" :topics="topics" /></div>
  <p v-else class="a-muted">{{ editing ? 'Os artigos publicados em Gestor de mídias › Blog aparecem aqui.' : 'Em breve, novos artigos.' }}</p>
</template>
