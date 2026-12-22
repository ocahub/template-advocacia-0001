<script setup lang="ts">
// Topo das páginas internas: título com o texto ao lado, ou com a foto emoldurada; o caminho (Início / página-mãe / página) é opcional.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const route = useRoute()
const { page, editing } = useRhSite()
const here = computed(() => page(route.path)?.title || '')
/** As páginas acima desta que existem (ex.: /atuacao em /atuacao/civil). */
const parents = computed(() => {
  const parts = route.path.split('/').filter(Boolean)
  return parts.slice(0, -1).map((_, i) => '/' + parts.slice(0, i + 1).join('/'))
    .map(to => ({ to, title: page(to)?.title })).filter((x): x is { to: string, title: string } => !!x.title)
})
</script>

<template>
  <section :id="p.anchor || undefined" class="a-wrap a-pagehead" :class="{ 'a-pagehead--photo': p.image }">
    <nav v-if="p.crumbs === 'sim'" class="a-crumbs" aria-label="Você está em">
      <NuxtLink to="/">Início</NuxtLink>
      <template v-for="x in parents" :key="x.to"><span aria-hidden="true">/</span><NuxtLink :to="x.to">{{ x.title }}</NuxtLink></template>
      <span aria-hidden="true">/</span><span class="a-gold">{{ here }}</span>
    </nav>
    <div class="a-pagehead__row">
      <div class="a-stack a-stack--lg">
        <RhText v-if="p.eyebrow || editing" tag="div" class="a-eb" path="eyebrow" :value="p.eyebrow" ph="Chamada" />
        <TTitle tag="h1" class="a-display" path="title" :value="p.title" />
        <template v-if="p.image">
          <RhText tag="p" class="a-lead a-pre" path="text" :value="p.text" ph="Texto" ml />
          <TActions :p="p" source="topo" />
        </template>
      </div>
      <FramedPhoto v-if="p.image" :src="p.image" :alt="p.imageAlt" :focus="p.focus" :side="p.frame === 'esq' ? 'esq' : 'dir'" eager />
      <div v-else class="a-pagehead__side">
        <RhText tag="p" class="a-lead a-pre" path="text" :value="p.text" ph="Texto" ml />
        <TActions :p="p" source="topo" />
      </div>
    </div>
  </section>
</template>
