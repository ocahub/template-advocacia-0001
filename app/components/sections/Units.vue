<script setup lang="ts">
// Unidades: a imagem, o nome, o endereço e o link do mapa.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
</script>

<template>
  <section :id="p.anchor || undefined" class="a-sec">
    <div class="a-wrap">
      <SecHead :p="p" />
      <div class="a-units">
        <div v-for="(it, i) in p.items" :key="i" class="a-unit">
          <img v-if="it.image" :src="it.image" alt="" :style="{ objectPosition: it.focus || undefined }" loading="lazy">
          <div>
            <RhText tag="h3" :path="`items.${i}.title`" :value="it.title" ph="Unidade" />
            <RhText tag="span" :path="`items.${i}.address`" :value="it.address" ph="Rua, número e sala" />
            <RhText tag="span" class="a-small" :path="`items.${i}.city`" :value="it.city" ph="Bairro, cidade e CEP" />
            <a v-if="p.more" :href="it.link || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${it.address ?? ''}, ${it.city ?? ''}`)}`" target="_blank" rel="noopener" class="a-more a-gold">{{ company.text(p.more) }} ↗</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
