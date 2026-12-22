<script setup lang="ts">
// Texto com lista de um lado e a foto sangrando do outro.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section :id="p.anchor || undefined" class="a-split">
    <div class="a-split__text">
      <SecHead :p="p" class="a-head--flush" />
      <ul v-if="p.items?.length" class="a-lines">
        <li v-for="(it, i) in p.items" :key="i">
          <RhText tag="h3" :path="`items.${i}.title`" :value="it.title" ph="Título" />
          <RhText tag="span" class="a-small" :path="`items.${i}.text`" :value="it.text" ph="Texto" />
        </li>
      </ul>
      <TActions :p="p" source="secao" />
    </div>
    <div class="a-split__img"><img v-if="p.image" :src="p.image" :alt="p.imageAlt || ''" :style="{ objectPosition: p.focus || undefined }" loading="lazy"></div>
  </section>
</template>
