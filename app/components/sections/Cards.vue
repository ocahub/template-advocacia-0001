<script setup lang="ts">
// Cartões: valores (título, traço e texto) ou sinais de alerta (marca e título).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="a-sec" :class="{ 'a-bg-2': p.tone === 'faixa' }">
    <div class="a-wrap">
      <SecHead :p="p" />
      <div class="a-cards">
        <div v-for="(it, i) in p.items" :key="i" class="a-card">
          <RhText v-if="it.mark || editing" tag="span" class="a-mark" :path="`items.${i}.mark`" :value="it.mark" ph="I (opcional)" />
          <RhText tag="h3" :path="`items.${i}.title`" :value="it.title" ph="Título" />
          <template v-if="it.text || editing"><span class="a-rule" /><RhText tag="span" class="a-small a-pre" :path="`items.${i}.text`" :value="it.text" ph="Texto" ml /></template>
        </div>
      </div>
    </div>
  </section>
</template>
