# template-advocacia-0001 · Toga

Site de advogado ou escritório de advocacia (00078), para os planos só de site
(`"modules": ["cloud"]`: aparece para toda tenant com site). Nuxt 4 + `@ocahub/kit`.

- **Seções (25)**: abertura com foto e assinatura, topo de página (com foto emoldurada ou
  caminho), destaques, apresentação com formação, áreas de atuação, etapas ou linha do
  tempo, cartões, capítulos, fotos com legenda, frase, equipe, unidades, formulário e
  canais, serviços da área, perguntas, outras áreas, artigos, vídeos, chamada final, texto,
  documento, cabeçalho e rodapé.
- **Artigos**: o blog da plataforma (Gestor de mídias › Blog) mora em `/artigos` e
  `/artigos/{post}`; `/blog` redireciona. A etiqueta do post é o assunto do filtro.
- **Paletas**: Toga, Noite, Jade e Marfim (clara). **Fontes**: Cormorant Garamond com
  Manrope ou Playfair Display com Inter.
- **Formulário**: não guarda nada; abre o WhatsApp (ou o e-mail) com a mensagem pronta e
  conta como lead (`generate_lead`) no Analytics/Meta.
- **Fotos** em `public/_template/img`: banco de imagens Pexels (uso livre), ilustrativas.

O conteúdo padrão (template.json) é neutro.

```bash
npm install
RHFACTOR_STORE_ID=... RHFACTOR_API_BASE=http://localhost:8085 npm run dev   # :3029
```
