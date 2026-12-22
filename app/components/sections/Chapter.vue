<script setup lang="ts">
// Capítulo da história: o número grande, o título e os parágrafos.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="a-sec" :class="{ 'a-bg-2': p.tone === 'faixa' }">
    <div class="a-wrap a-aside">
      <div>
        <RhText tag="div" class="a-chapter" path="number" :value="p.number" ph="01" />
        <RhText tag="div" class="a-eb a-eb--muted" path="eyebrow" :value="p.eyebrow" ph="Capítulo um · Origem" />
      </div>
      <div class="a-stack">
        <TTitle path="title" :value="p.title" />
        <RhText tag="p" class="a-lead a-pre" path="text" :value="p.text" ph="Texto" ml />
        <RhText v-if="p.note || editing" tag="p" class="a-note a-pre" path="note" :value="p.note" ph="Observação (opcional)" ml />
      </div>
    </div>
  </section>
</template>
