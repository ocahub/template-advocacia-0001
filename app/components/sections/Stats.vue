<script setup lang="ts">
// Faixa de destaques: número ou palavra grande e a legenda.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section :id="p.anchor || undefined" class="a-stats">
    <div class="a-wrap a-stats__row">
      <div v-for="(it, i) in p.items" :key="i">
        <RhText tag="div" class="a-stats__v" :path="`items.${i}.value`" :value="it.value" ph="19+" />
        <RhText tag="div" class="a-eb a-eb--muted" :path="`items.${i}.label`" :value="it.label" ph="Legenda" />
      </div>
    </div>
  </section>
</template>
