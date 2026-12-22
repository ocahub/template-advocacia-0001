<script setup lang="ts">
// Etapas ou marcos em colunas: a marca (I, II, um ano), o título e o texto.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section :id="p.anchor || undefined" class="a-sec" :class="{ 'a-bg-2': p.tone !== 'fundo' }">
    <div class="a-wrap">
      <SecHead :p="p" />
      <ol class="a-steps">
        <li v-for="(it, i) in p.items" :key="i">
          <RhText tag="span" class="a-mark" :path="`items.${i}.mark`" :value="it.mark" ph="I" />
          <RhText tag="h3" :path="`items.${i}.title`" :value="it.title" ph="Título" />
          <RhText tag="span" class="a-small a-pre" :path="`items.${i}.text`" :value="it.text" ph="Texto" ml />
        </li>
      </ol>
    </div>
  </section>
</template>
