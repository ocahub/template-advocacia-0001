<script setup lang="ts">
/**
 * Formulário de contato: não guarda nada no servidor. Ao enviar, abre o WhatsApp do
 * escritório (ou o e-mail, sem WhatsApp) com a mensagem já escrita, e o envio conta como
 * lead no Analytics/Meta (generate_lead, método "formulario").
 */
const props = defineProps<{ p: Record<string, any> }>()
const { editing } = useRhSite()
const company = useRhCompany()
const form = reactive({ name: '', phone: '', email: '', topic: '', message: '' })
const topics = computed(() => templateList(props.p.formTopics))
const sent = ref(false)
const channel = computed(() => (company.values.value.whatsapp ? 'whatsapp' : company.values.value.email ? 'email' : ''))

function submit() {
  if (editing.value) return
  const lines = [
    company.text(props.p.formIntro) || 'Olá! Vim pelo site.',
    `Nome: ${form.name}`,
    `Telefone: ${form.phone}`,
    form.email && `E-mail: ${form.email}`,
    form.topic && `Área de interesse: ${form.topic}`,
    form.message && `Mensagem: ${form.message}`
  ].filter(Boolean).join('\n')
  // O texto do caso não vai para o Analytics: só a área escolhida.
  rhTrack('generate_lead', { method: 'formulario', origem: 'contato', assunto: form.topic || undefined })
  const email = company.values.value.email
  const url = company.whatsappUrl(lines) || (email ? `mailto:${email}?subject=${encodeURIComponent('Contato pelo site')}&body=${encodeURIComponent(lines)}` : '')
  if (url) window.open(url, '_blank', 'noopener')
  sent.value = true
}
</script>

<template>
  <form class="a-form" @submit.prevent="submit">
    <TTitle path="formTitle" :value="p.formTitle" ph="Título do formulário" />
    <div class="a-form__grid">
      <label>Nome completo<input v-model="form.name" required autocomplete="name" placeholder="Como podemos te chamar?"></label>
      <label>Telefone / WhatsApp<input v-model="form.phone" type="tel" required autocomplete="tel" placeholder="(11) 00000-0000"></label>
      <label>E-mail<input v-model="form.email" type="email" autocomplete="email" placeholder="seu@email.com"></label>
      <label v-if="topics.length">Área de interesse<select v-model="form.topic"><option value="">Selecione</option><option v-for="t in topics" :key="t">{{ t }}</option></select></label>
    </div>
    <label>Mensagem<textarea v-model="form.message" rows="4" placeholder="Conte brevemente o que aconteceu…" /></label>
    <div class="a-form__end">
      <button type="submit" class="a-btn a-btn--gold"><RhText path="formButton" :value="p.formButton" ph="Enviar mensagem" /> <span aria-hidden="true">→</span></button>
      <p v-if="sent" class="a-small" role="status">{{ channel === 'whatsapp' ? 'Abrimos o WhatsApp com a sua mensagem. É só tocar em enviar.' : channel === 'email' ? 'Abrimos o seu e-mail com a mensagem pronta. É só enviar.' : 'Fale com o escritório pelos canais desta página.' }}</p>
      <RhText v-else tag="p" class="a-small" path="formNote" :value="p.formNote" ph="Aviso sobre os dados" />
    </div>
  </form>
</template>
