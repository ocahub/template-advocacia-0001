<script setup lang="ts">
// Foto emoldurada e texto, com a lista de formação (rótulo e descrição).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section :id="p.anchor || undefined" class="a-sec" :class="{ 'a-bg-2': p.tone === 'faixa' }">
    <div class="a-wrap a-two">
      <FramedPhoto :src="p.image" :alt="p.imageAlt" :focus="p.focus" ratio="3 / 4" />
      <div>
        <SecHead :p="p" class="a-head--flush" />
        <dl v-if="p.items?.length" class="a-facts">
          <div v-for="(it, i) in p.items" :key="i">
            <RhText tag="dt" class="a-eb" :path="`items.${i}.label`" :value="it.label" ph="Rótulo" />
            <RhText tag="dd" :path="`items.${i}.text`" :value="it.text" ph="Descrição" />
          </div>
        </dl>
        <TActions :p="p" source="sobre" />
      </div>
    </div>
  </section>
</template>
