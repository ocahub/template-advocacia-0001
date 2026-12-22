<script setup lang="ts">
/** Botão/link do template: uma página do site, outro site ou, vazio, o WhatsApp (com a mensagem, se houver). */
const props = withDefaults(defineProps<{ link?: string | null, message?: string, source?: string }>(), { link: '', message: '', source: 'site' })
const target = computed(() => templateLink(props.link))
</script>

<template>
  <RhWhatsappButton v-if="target.kind === 'whatsapp'" :message="message" :source="source"><slot /></RhWhatsappButton>
  <a v-else-if="target.kind === 'external'" :href="target.to" target="_blank" rel="noopener"><slot /></a>
  <NuxtLink v-else :to="target.to"><slot /></NuxtLink>
</template>
