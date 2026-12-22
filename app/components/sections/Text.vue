<script setup lang="ts">
// Texto corrido (uma página simples): título e parágrafos.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section :id="p.anchor || undefined" class="a-sec" :class="{ 'a-bg-2': p.tone === 'faixa' }">
    <div class="a-wrap a-narrow">
      <SecHead :p="{ eyebrow: p.eyebrow, title: p.title }" />
      <RhText tag="div" class="a-lead a-pre" path="text" :value="p.text" ph="Texto" ml />
    </div>
  </section>
</template>
