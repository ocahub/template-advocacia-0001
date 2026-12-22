<script setup lang="ts">
// Chamada final: grande e centralizada, ou uma faixa com o botão ao lado.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section v-if="p.style === 'faixa'" :id="p.anchor || undefined" class="a-cta" :class="{ 'a-bg-2': p.tone === 'faixa' }">
    <div class="a-wrap a-cta__row"><TTitle path="title" :value="p.title" /><TActions :p="p" source="chamada" /></div>
  </section>
  <section v-else :id="p.anchor || undefined" class="a-wrap a-cta a-cta--big">
    <RhText v-if="p.eyebrow || editing" tag="div" class="a-eb" path="eyebrow" :value="p.eyebrow" ph="Chamada" />
    <TTitle class="a-display" path="title" :value="p.title" />
    <RhText tag="p" class="a-lead a-pre" path="text" :value="p.text" ph="Texto" ml />
    <TActions :p="p" source="chamada" />
  </section>
</template>
