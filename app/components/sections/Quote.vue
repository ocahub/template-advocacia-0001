<script setup lang="ts">
// Frase em destaque, com as aspas grandes e o autor.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section :id="p.anchor || undefined" class="a-wrap a-quote">
    <div class="a-quote__mark" aria-hidden="true">“</div>
    <blockquote><RhText tag="p" class="a-pre" path="text" :value="p.text" ph="A frase" ml /></blockquote>
    <RhText tag="div" class="a-eb a-eb--plain" path="author" :value="p.author" ph="— Autor" />
  </section>
</template>
