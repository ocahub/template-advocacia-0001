<script setup lang="ts">
/**
 * Formulário de contato: registra o lead no painel do escritório (guardado cifrado); o
 * WhatsApp dele, com a mensagem já escrita, é um botão opcional depois do envio. Conta como lead no Analytics/Meta (generate_lead).
 */
const props = defineProps<{ p: Record<string, any> }>()
const { editing } = useRhSite()
const company = useRhCompany()
const form = reactive({ name: '', phone: '', email: '', topic: '', message: '', website: '' })
const topics = computed(() => templateList(props.p.formTopics))
const { send, state, status, continueUrl } = useRhLead()

function submit() {
  if (editing.value) return
  const text = [
    company.text(props.p.formIntro) || 'Olá! Vim pelo site.',
    `Nome: ${form.name}`,
    `Telefone: ${form.phone}`,
    form.email && `E-mail: ${form.email}`,
    form.topic && `Área de interesse: ${form.topic}`,
    form.message && `Mensagem: ${form.message}`
  ].filter(Boolean).join('\n')
  // O texto do caso não vai para o Analytics: só a área escolhida.
  void send({ name: form.name, phone: form.phone, email: form.email, subject: form.topic, message: form.message, website: form.website }, { text, source: 'contato' })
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
    <input v-model="form.website" name="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">
    <div class="a-form__end">
      <button type="submit" class="a-btn a-btn--gold" :disabled="state === 'sending'"><RhText path="formButton" :value="p.formButton" ph="Enviar mensagem" /> <span aria-hidden="true">→</span></button>
      <p v-if="state" class="a-small" role="status">{{ status }} <a v-if="continueUrl" :href="continueUrl" target="_blank" rel="noopener" data-rh-lead="off">Continuar no WhatsApp</a></p>
      <RhText v-else tag="p" class="a-small" path="formNote" :value="p.formNote" ph="Aviso sobre os dados" />
    </div>
  </form>
</template>
