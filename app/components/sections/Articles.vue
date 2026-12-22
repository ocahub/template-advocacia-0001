<script setup lang="ts">
// Os artigos (Gestor de mídias › Blog): filtro por assunto, busca, o artigo em destaque e os mais recentes, com páginas.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const route = useRoute()
const { data } = await useRhBlogPosts()
const posts = computed(() => data.value?.items ?? [])
const topics = computed(() => templateList(p.value.topics))
const topic = ref('')
const text = ref('')
const n = ref(1)
onMounted(() => { if (!editing.value && typeof route.query.assunto === 'string') topic.value = route.query.assunto })
watch([topic, text], () => { n.value = 1 })
// Assunto que veio no endereço e não está na lista do site: entra como filtro para dar para tirar.
const chips = computed(() => [...topics.value, ...(topic.value && !topics.value.some(t => templateSameTopic(t, topic.value)) ? [topic.value] : [])])
const filtering = computed(() => !!topic.value || !!text.value.trim())
const featured = computed(() => (filtering.value || p.value.featured === 'nao') ? null : posts.value[0] ?? null)
const found = computed(() => posts.value.filter(x => x !== featured.value
  && (!topic.value || x.tags.some(t => templateSameTopic(t, topic.value)))
  && rhBlogMatches(x, text.value, '')))
const size = computed(() => Math.max(3, Number(p.value.perPage) || 6))
const pages = computed(() => Math.max(1, Math.ceil(found.value.length / size.value)))
const shown = computed(() => found.value.slice((n.value - 1) * size.value, n.value * size.value))
const list = ref<HTMLElement>()
function go(to: number) {
  n.value = to
  list.value?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div :id="p.anchor || undefined">
    <div class="a-wrap">
      <div class="a-filter">
        <div v-if="chips.length" class="a-chips" role="group" aria-label="Assuntos">
          <button type="button" class="a-chip" :aria-pressed="!topic" @click="topic = ''">Todos</button>
          <button v-for="t in chips" :key="t" type="button" class="a-chip" :aria-pressed="templateSameTopic(t, topic)" @click="topic = templateSameTopic(t, topic) ? '' : t">{{ t }}</button>
        </div>
        <label class="a-search">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><circle cx="7" cy="7" r="5" /><path d="M11 11l3.5 3.5" /></svg>
          <input v-model="text" type="search" aria-label="Buscar artigos" placeholder="Buscar artigos">
        </label>
      </div>
      <article v-if="featured" class="a-featured">
        <RhImage :image="featured.cover?.landscape" format="LANDSCAPE" eager class="a-article__img" sizes="(min-width: 1000px) 680px, 100vw" />
        <div class="a-stack">
          <span class="a-meta">Em destaque</span>
          <span class="a-meta"><template v-if="featured.tags.length"><span class="a-gold">{{ templateTopic(featured.tags, topics) }}</span><span aria-hidden="true">—</span></template><span>{{ rhBlogDate(featured.publishedAt) }}</span></span>
          <h2>{{ featured.title }}</h2>
          <p v-if="featured.excerpt" class="a-body">{{ featured.excerpt }}</p>
          <NuxtLink :to="`/artigos/${featured.slug}`" class="a-btn a-btn--line">Ler artigo</NuxtLink>
        </div>
      </article>
    </div>
    <section v-if="shown.length || !featured" ref="list" class="a-sec a-sec--tight a-bg-2">
      <div class="a-wrap">
        <RhText tag="h2" class="a-eb a-articles__title" path="title" :value="p.title" ph="Mais recentes" />
        <div v-if="shown.length" class="a-articles"><ArticleCard v-for="x in shown" :key="x.slug" :post="x" :topics="topics" excerpt /></div>
        <p v-else class="a-muted" role="status">{{ posts.length ? 'Nenhum artigo com esse filtro.' : editing ? 'Os artigos publicados em Gestor de mídias › Blog aparecem aqui.' : 'Em breve, os primeiros artigos.' }}</p>
        <nav v-if="pages > 1" class="a-chips a-pages" aria-label="Páginas">
          <button v-for="i in pages" :key="i" type="button" class="a-chip" :aria-current="i === n ? 'page' : undefined" :aria-label="`Página ${i}`" @click="go(i)">{{ i }}</button>
          <button v-if="n < pages" type="button" class="a-chip" @click="go(n + 1)">Próxima →</button>
        </nav>
      </div>
    </section>
  </div>
</template>
