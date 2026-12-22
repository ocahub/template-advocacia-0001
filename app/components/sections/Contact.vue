<script setup lang="ts">
// Formulário (abre o WhatsApp ou o e-mail com a mensagem pronta) e os canais de contato.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section :id="p.anchor || 'contato'" class="a-sec a-bg-2">
    <div class="a-wrap a-contact">
      <LeadForm :p="p" />
      <div class="a-channels">
        <div v-for="(it, i) in p.items" :key="i">
          <RhText tag="span" class="a-eb a-eb--plain" :path="`items.${i}.title`" :value="it.title" ph="Canal" />
          <TButton v-if="it.link" :link="it.link === 'whatsapp' ? '' : it.link" class="a-channels__v" source="contato"><RhText :path="`items.${i}.text`" :value="it.text" ph="Valor" /></TButton>
          <RhText v-else tag="span" class="a-channels__v" :path="`items.${i}.text`" :value="it.text" ph="Valor" />
        </div>
      </div>
    </div>
  </section>
</template>
