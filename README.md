# FAYA LAB · landing page

Angular 22, página única pré-renderizada (o build gera HTML estático) e animações com GSAP.

## Rodar

```bash
npm install
npm start        # http://localhost:4200
npm run build    # gera dist/faya-lab/browser: suba essa pasta em qualquer hospedagem estática
npm test         # build + servidor local + checagem das respostas (home 200, rota inexistente 404)
```

## Onde mexer

| O quê                                                    | Arquivo                       |
| -------------------------------------------------------- | ----------------------------- |
| Textos, links, números, projetos, serviços e depoimentos | `src/app/content.json`        |
| Estrutura da página (6 blocos)                           | `src/app/app.html`            |
| Animações e barra de CTAs do celular                     | `src/app/app.ts`              |
| Cores, fontes e layout                                   | `src/styles.css`              |
| Fotos e vídeos                                           | `public/img` e `public/video` |

## Antes de publicar

- [ ] WhatsApp (55 + DDD + número) e mensagem pronta em `content.json`
- [ ] Link da FAYA na Fotop e Instagram em `content.json`
- [ ] Trocar imagens e vídeo de exemplo. Hero 1200x1500 e cards 800x1000; se mudar a proporção, ajuste `width`/`height` no `app.html`
- [ ] Logo do Figma da Mundana no lugar do texto "FAYA LAB" (`app.html`)
- [ ] `SEU-DOMINIO` nas tags `og:` do `src/index.html` (prévia do link no WhatsApp)
- [ ] Números e depoimentos reais

## Como funciona

- **Pré-renderização:** `"outputMode": "static"` no `angular.json` gera o HTML pronto no build. Não precisa de servidor.
- **GSAP** roda dentro de `afterNextRender`, que só executa no navegador. Os títulos (`h2`) entram palavra por palavra com SplitText; blocos com `data-reveal` sobem ao aparecer na tela.
- **Barra do celular:** quando o hero sai da tela, o ScrollTrigger liga um signal e a barra entra/sai com `animate.enter`/`animate.leave`. No computador ela fica escondida, porque o topo fixo já tem os CTAs.
- **Vídeos** usam `preload="none"`: só baixam quando alguém passa o mouse no card.
- **Fontes** Outfit e Manrope vêm do npm (`@fontsource`), sem depender do Google Fonts.
- Quem ativa "reduzir movimento" no sistema vê a página sem animações.
- Toda mudança no `content.json` precisa de novo build e deploy.
