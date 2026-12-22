<script setup lang="ts">
// Cartão do canal de vídeos: texto, botão e a imagem com o play.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section :id="p.anchor || undefined" class="a-wrap a-sec a-sec--tight">
    <div class="a-video">
      <div><SecHead :p="p" class="a-head--flush" /><TActions :p="p" source="video" /></div>
      <TButton :link="p.link" class="a-video__img" source="video" :aria-label="p.button || 'Assistir'">
        <img v-if="p.image" :src="p.image" :alt="p.imageAlt || ''" loading="lazy"><span aria-hidden="true">▶</span>
      </TButton>
    </div>
  </section>
</template>
