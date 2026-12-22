<script setup lang="ts">
// Fotos com nome e legenda, com o título centralizado (a família, o escritório).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="a-sec a-bg-2">
    <div class="a-wrap">
      <SecHead :p="p" align="center"><RhText v-if="p.note || editing" tag="p" class="a-note a-pre" path="note" :value="p.note" ph="Observação (opcional)" ml /></SecHead>
      <div class="a-gallery">
        <figure v-for="(it, i) in p.items" :key="i" :class="{ 'a-gallery__tall': p.items.length === 3 && i === 1 }">
          <img v-if="it.image" :src="it.image" :alt="it.imageAlt || it.title || ''" :style="{ objectPosition: it.focus || undefined }" loading="lazy">
          <figcaption>
            <RhText tag="h3" :path="`items.${i}.title`" :value="it.title" ph="Nome" />
            <RhText tag="div" class="a-eb a-eb--muted" :path="`items.${i}.text`" :value="it.text" ph="Legenda" />
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
