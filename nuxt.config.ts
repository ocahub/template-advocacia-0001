// Template de site de advocacia 0001 "Toga" (00078): site de advogado ou escritório, sem
// loja na vitrine. Fundo escuro quente, dourado, Cormorant Garamond nos títulos e Manrope
// no texto. O conteúdo (páginas, seções, textos e imagens) a tenant edita no painel em
// Loja › Site › Editar páginas; o build lê a versão publicada no cloud-management.
// O blog da plataforma (Gestor de mídias › Blog) aqui se chama "Artigos" e mora em /artigos.
export default defineNuxtConfig({
  modules: ['@ocahub/kit'],
  compatibilityDate: '2026-10-01',
  devtools: { enabled: false },

  rhfactor: {
    storeId: process.env.RHFACTOR_STORE_ID ?? '',
    apiBase: process.env.RHFACTOR_API_BASE ?? 'http://localhost:8085',
    iamBase: process.env.RHFACTOR_IAM_BASE ?? 'http://localhost:8080',
    contractsBase: process.env.RHFACTOR_CONTRACTS_BASE ?? 'http://localhost:8082',
    paymentsBase: process.env.RHFACTOR_PAYMENTS_BASE ?? 'http://localhost:8089',
    pages: { shelf: '/loja', blog: '/artigos' },
    siteContent: true
  },

  // O painel e o Instagram montam o link do post como /blog/{post}: aqui é /artigos/{post}.
  routeRules: {
    '/blog': { redirect: { to: '/artigos', statusCode: 301 } },
    '/blog/**': { redirect: { to: '/artigos/**', statusCode: 301 } }
  },

  // Cada tipo de seção é um componente global Section{Tipo}: o kit monta a página pelo tipo.
  components: [
    { path: '~/components/sections', prefix: 'Section', global: true },
    '~/components'
  ],

  css: ['~/assets/css/template.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Manrope:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;1,400&family=Inter:wght@300;400;500;600&display=swap' }
      ]
    }
  }
})
