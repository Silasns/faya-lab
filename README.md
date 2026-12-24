# FAYA LAB · landing page

Angular 22, com várias páginas pré-renderizadas (o build gera HTML estático de cada uma) e animações com GSAP.

## Rodar

```bash
npm install
npm start        # http://localhost:4200
npm run build    # gera dist/faya-lab/browser: suba essa pasta em qualquer hospedagem estática
npm test         # build + servidor local + checagem das respostas (home e /eventos 200, rota inexistente 404)
```

## Onde mexer

| O quê                                                              | Arquivo                       |
| ------------------------------------------------------------------ | ----------------------------- |
| Textos, links, menu, projetos, serviços e depoimentos              | `src/app/conteudo/mock/dados` |
| Tipos do conteúdo e fonte dos dados (repositories)                 | `src/app/conteudo`            |
| Endereços (rotas) do site                                          | `src/app/app.routes.ts`       |
| Home: estrutura, animações e barra de CTAs do celular              | `src/app/features/home`       |
| Página de eventos (casca)                                          | `src/app/features/eventos`    |
| Página de erro (404) e peças da marca (botão, grafismo, animações) | `src/app/shared/ui`           |
| Cores, fontes e layout                                             | `src/styles.css`              |
| Fotos e vídeos                                                     | `public/img` e `public/video` |

## Antes de publicar

- [ ] WhatsApp (55 + DDD + número) e mensagem pronta em `configuracoes.json`
- [ ] Link da FAYA na Fotop e Instagram em `configuracoes.json`
- [ ] Trocar imagens e vídeo de exemplo. Hero 1200x1500 e cards 800x1000; se mudar a proporção, ajuste `width`/`height` em `features/home/home.html`
- [ ] Logo do Figma da Mundana no lugar do texto "FAYA LAB" (menu, história 1.3)
- [ ] `SEU-DOMINIO` nas tags `og:` do `src/index.html` (prévia do link no WhatsApp)
- [ ] `SEU-DOMINIO` em `site.url` de `configuracoes.json`: é o endereço usado na prévia de compartilhamento (og:image e og:url) da página de cada evento
- [ ] Depoimentos reais em `depoimentos.json` (`"exemplo": false`, com autorização de uso)
- [ ] Trocar os apoiadores de exemplo (logos em `public/img/apoiadores`, "logo de exemplo") pelos reais em `conteudo/mock/dados/apoiadores.json`: nome, logo, link (pode ficar vazio), ordem, eventos (slugs) e se aparece na home
- [ ] Trocar os 4 projetos de exemplo (título termina com "(exemplo)") pelos reais em `projetos.json`, com as fotos em `public/img/projetos` (ou no S3): uma miniatura e uma versão grande de cada foto, texto, créditos e autorização de uso (card "Quatro projetos")
- [ ] Trocar os 8 eventos de exemplo (nome termina com "(exemplo)") pelos eventos reais em `conteudo/mock/dados/eventos.json`: nome, slug, data (AAAA-MM-DD), cidade, estado, modalidade, texto curto, capa e link da Fotop (vazio quando ainda não há)

## Como funciona

- **Pré-renderização:** `"outputMode": "static"` no `angular.json` gera o HTML pronto de cada rota (`/`, `/eventos` e `/404`). Não precisa de servidor.
- **Rotas por feature:** cada página fica em `src/app/features/<nome>` e é carregada sob demanda. As páginas `projetos` e `sobre` hoje são cascas (título e aviso) e ganham o conteúdo nos Épicos 4 e 5.
- **Página de erro:** `/404` sai do build como `404/index.html`. Na hospedagem, configure essa página como "documento de erro" para os endereços que não existem.
- **GSAP** só roda no navegador (dentro de `afterNextRender`). Os títulos entram palavra por palavra com `appTituloPalavras` e os blocos sobem ao aparecer na tela com `appRevelar` (`shared/ui/animacao`). Quem ativa "reduzir movimento" no sistema vê tudo pronto, sem animação.
- **Peças da marca** (`shared/ui`): botão inclinado `appBotao` (preto, `appBotao="vermelho"` ou `"claro"`, com hover e foco visível) e `<app-grafismo tipo cor numero>`, que usa os SVGs de `public/img/grafismos`.
- **Menu** (`shared/ui/menu`, dentro de `shared/ui/layout`, que envolve todas as páginas): não fica fixo ao rolar. No celular só o logo, o botão "Encontre sua foto" e o hambúrguer ficam à vista; o hambúrguer fecha com Esc (o foco volta ao botão) e ao escolher um item. A barra de baixo, só com o botão, aparece depois que o hero sai da tela (um `IntersectionObserver` confere a cada página; páginas sem hero não têm a barra). No computador os dois somem.
- **Rodapé** (`shared/ui/rodape`): fundo preto, logo claro, os mesmos links do menu, redes e links legais, e direitos reservados com o ano atual. Rede ou link legal com `url` vazio em `configuracoes.json` não aparece (hoje os links legais estão vazios, até a política de privacidade e os termos existirem).
- **Hero** (home): título, subtítulo e o botão "Encontre sua foto" (leva a `/eventos`), com a foto de abertura e os grafismos coloridos da marca (a massa apoia a foto na borda de baixo e tem bordas retas de propósito). Tem metade da altura da tela no computador e cerca de 70% no celular; se o texto não couber, cresce em vez de cortar. A foto de `public/img/hero.jpg` ainda é de exemplo.
- **Nossos serviços** (home, logo depois dos últimos eventos): lista com ícone ilustrado, uma linha de texto e seta; a linha inteira abre o WhatsApp com a mensagem daquele serviço (`home.json`: `nome`, `descricao`, `icone` e `mensagem` de cada item; a ordem é a do arquivo). O link "Serviços" do menu rola até aqui.
- **Faixa final** (home): "Tem uma história para contar?" com o botão principal "Falar com a FAYA LAB" (WhatsApp, mensagem geral do contato) e, ao lado, "Conheça a FAYA LAB" (leva a `/sobre`), que só aparece quando a página Sobre está no menu (`visivel: true` em `menu.json`).
- **Apoiadores** (home, entre os projetos e os depoimentos): usa a mesma faixa de logos da página do evento (`<app-faixa-apoiadores>`) com os apoiadores gerais (`apareceNaHome: true` em `apoiadores.json`). Com **5 logos ou mais** os logos correm devagar (7 s por logo, em ciclo), pausam quando o mouse passa ou o foco entra, e ficam parados com "reduzir movimento" ligado. Com **menos de 5** ficam parados, e sem apoiadores a faixa some. O limite está em `LOGOS_PARA_ROLAR` (`conteudo/apoiadores.ts`).
- **Depoimentos** (home, antes da faixa final): cards de atleta (com a prova) e de contratante (com cargo e empresa), com foto opcional, em `conteudo/mock/dados/depoimentos.json`. Depoimento com `"exemplo": true` **só aparece no desenvolvimento** (`ng serve`) e **nunca no site publicado** (build de produção); sem nenhum depoimento visível, a seção some. Hoje só existem os dois de exemplo, então o site publicado fica sem a seção até haver depoimentos reais (com `"exemplo": false`).
- **Últimos eventos** (home): carrossel (`shared/ui/carrossel`) com os 5 eventos mais recentes e um card final "Ver mais" que leva a `/eventos`. No celular arrasta com o dedo; no computador tem setas e barra de progresso; não gira sozinho. Sem eventos cadastrados, a seção some. O card (`shared/ui/card-evento`) é o mesmo que a lista de eventos usa.
- **Eventos realizados** (`/eventos`): lista todos os eventos do mais recente ao mais antigo, com busca pelo nome (sem depender de acento ou maiúscula) e filtros de estado, cidade e modalidade, que se combinam. As opções dos filtros vêm dos eventos cadastrados; escolher um estado mostra só as cidades dele e limpa a cidade que não pertence a ele. A seleção fica no endereço (`?busca=...&estado=...`), então dá para voltar e compartilhar. A lógica está em `conteudo/filtros-eventos.ts`.
- **Página do evento** (`/eventos/<slug>`): o build gera uma página por evento cadastrado (`getPrerenderParams` em `app.routes.server.ts`). Mostra capa, nome, data, cidade/UF, modalidade, o botão "Ver minhas fotos na Fotop" (em nova aba; sem link cadastrado vira "Fotos em breve") e o texto curto do evento, sem outras fotos. O título da aba e a prévia do link (og:title, og:image, og:description) são do próprio evento. Endereço de evento que não existe vai para a página de erro.
- **Apoiadores:** `<app-faixa-apoiadores>` (`shared/ui`) mostra a faixa de logos, cada um com link opcional; é o mesmo componente que a home vai usar (Épico 3). Na página do evento a faixa fica abaixo do botão da Fotop e mostra os apoiadores daquele evento (campo `eventos` do apoiador, em ordem). Evento sem apoiadores próprios esconde a faixa, a menos que o toggle `apoiadoresGeraisNoEvento` (em `configuracoes.json`, padrão desligado) esteja ligado: aí mostra os apoiadores gerais (`apareceNaHome: true`). A escolha está em `conteudo/apoiadores.ts`.
- **Página do projeto** (`/projetos/<slug>`, uma por projeto cadastrado, gerada no build): imagem grande no topo e, abaixo, tipo e ano, título, texto, créditos e as galerias "Fotos" e "Bastidores" (alternando duas fotos grandes e três menores). Campo ou galeria sem conteúdo some. A prévia do link (og:title, og:image, og:description) é do próprio projeto. Os projetos estão em `conteudo/mock/dados/projetos.json` (cada foto tem a miniatura, `src`, e a versão grande, `grande`); os 4 de exemplo têm `"exemplo": true` e fotos genéricas em `public/img/projetos`. No site o nome é sempre "Projetos", e o endereço é `/projetos`.
- **Projetos na home** (entre os serviços e os apoiadores): os projetos marcados como `"destaque": true` no `projetos.json` (até 3, na ordem do cadastro) em cards desencontrados (retrato e paisagem), cada um abrindo a página do projeto, e o link "Ver todos" para `/projetos`. Sem nenhum destaque, a seção some.
- **Página Projetos** (`/projetos`): todos os projetos, na ordem do campo `ordem` do `projetos.json`, em um grid desencontrado (cards em retrato e em paisagem, conforme a capa; a segunda coluna começa mais abaixo) sobre fundo Preto Grafite, com cantos de câmera nas capas. Sem filtros. No computador com mouse, passar o mouse (ou o foco do teclado) num card apaga um pouco os outros, e se o projeto tem `video` a prévia toca sem som (não toca com "reduzir movimento"). No celular, uma coluna. O card (`shared/ui/card-projeto`) é o mesmo que a home usa.
- **"Quero algo assim"** (fim da página do projeto): botão que abre o WhatsApp com a mensagem pronta "Olá, FAYA! Vi o projeto [nome] e quero algo assim.". O modelo da mensagem e o texto do botão estão em `configuracoes.json` (`textos.projeto`); `{projeto}` vira o título do projeto.
- **Foto ampliada** (`shared/ui/ampliador`): clicar numa foto das galerias (ou na imagem do topo) abre a foto em tela cheia numa janela `<dialog>` nativa. Avança e volta pelas setas da tela, pelas teclas ← → ou arrastando com o dedo (e dá a volta: da última vai para a primeira). Fecha com Esc, no X ou clicando fora da foto, e o foco volta para a última foto vista. A **versão grande da foto (`grande` no `projetos.json`) só carrega ao ampliar**, e a miniatura (`src`) é preguiçosa: só carrega quando aparece na tela.
- **Itens do menu** vêm de `conteudo/mock/dados/menu.json`: `rota`, `secao` (rola até a seção da home, mesmo partindo de outra página) ou `whatsapp`. Item com `visivel: false` não aparece (use para esconder um item). O item Projetos leva à página `/projetos`.
- **Vídeos** usam `preload="none"`: só baixam quando alguém passa o mouse no card.
- **Fontes** Outfit e Manrope vêm do npm (`@fontsource`), sem depender do Google Fonts.
- **Conteúdo por repository:** as telas não leem JSON direto. Cada rota carrega o conteúdo por um repository assíncrono (`src/app/conteudo/repositorios`), e hoje o adaptador de mock lê os JSON de `conteudo/mock/dados`. Para usar o CMS ou a Fotop, crie os adaptadores e troque só `provideConteudo()` no `app.config.ts`. Os feature toggles ficam em `configuracoes.json`, cada um com valor padrão.
- Toda mudança nos JSON do conteúdo precisa de novo build e deploy.
