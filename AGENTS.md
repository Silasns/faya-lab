# AGENTS.md

## O que é este projeto

Site da **FAYA LAB**, um laboratório de fotografia e audiovisual focado em esporte e movimento: cobertura de eventos esportivos, conteúdo para marcas, séries editoriais e direção criativa.

O site tem várias páginas (home, eventos realizados, portfólio e sobre). O objetivo nº 1 é levar o atleta até as fotos do seu evento, que ficam à venda na Fotop. Depois vêm apresentar o trabalho da FAYA e levar o visitante a entrar em contato (principalmente pelo WhatsApp) para pedir um orçamento.

## Público

- Organizadores de eventos esportivos (corridas, provas, torneios).
- Marcas ligadas a esporte e estilo de vida ativo.
- Atletas e participantes que querem encontrar suas fotos.

## Princípios

- **Estático e rápido.** Cada página (rota) é carregada sob demanda e pré-renderizada no build, e o site pode ser hospedado em qualquer serviço estático, sem servidor.
- **Visual em primeiro lugar.** Fotos e vídeos são o centro de cada página; o texto é curto e direto.
- **Movimento com moderação.** Animações reforçam a ideia de "movimento", mas respeitam a preferência do usuário por reduzir movimento.
- **Mobile primeiro.** A maior parte do tráfego vem do celular; o caminho para as fotos e o contato precisam estar sempre ao alcance.
- **Conteúdo separado do código.** Textos, links e dados editáveis ficam em `src/app/conteudo` (tipos, repositories e os JSON do mock), para que possam ser alterados sem mexer na estrutura da página. As telas recebem o conteúdo da rota e nunca guardam texto editável no HTML.
- **Leve.** Evitar dependências desnecessárias e carregar mídia pesada só quando for preciso.

## Identidade visual

As cores e fontes oficiais vêm do arquivo de marca da FAYA no Figma ("FAYA LAB — Digital Brand Handoff", página Brand Foundations). No código, elas existem como tokens (variáveis CSS): use os tokens em vez de valores soltos e não crie cores ou fontes fora da paleta da marca.

- **Cores:** Roxo Movimento, Bege Base, Preto Grafite, Azul FAYA, Amarelo Pulso e Vermelho Endorfina.
- **Fontes:** Anton para títulos e chamadas, Outfit para subtítulos e Manrope para textos corridos.
- **Onde ficam:** as variáveis estão no bloco `:root` de `src/styles.css`. Cores: `--roxo-movimento`, `--bege-base`, `--preto-grafite`, `--azul-faya`, `--amarelo-pulso` e `--vermelho-endorfina`. Fontes: `--fonte-display` (Anton), `--titulo` (Outfit) e `--fonte-texto` (Manrope).
- **O que o Figma não define:** espaçamentos, cantos, bordas e sombras. Não há valores oficiais; não invente: combine com o Silas antes de criar variáveis para eles.

## Assets gráficos da marca

O mesmo arquivo do Figma traz, na página Graphic Assets, o repertório visual da marca. Os arquivos exportados ficam em `public/img`.

- **Grafismos de contorno e de massa:** formas abstratas de movimento, usadas como elemento decorativo. Cada grafismo existe em uma versão por cor da paleta, com a cor no nome do arquivo. Escolha a versão da cor desejada em vez de recolorir por CSS, e não crie cores fora da paleta.
- **Personagens:** ilustrações autorais, em versão colorida e em preenchimento sólido.
- **Ícones ilustrados:** câmera, filmadora, tênis e claquete.

Pastas em `public/img`:

- `grafismos/`: contornos 01 a 06 e massas 01 a 05, um arquivo por cor (todos os que o Figma traz).
- `personagens/`: ilustrações coloridas (`personagem-NN-colorido.svg`). O personagem 04 (preenchimento sólido) ainda não existe no Figma: a página só traz o aviso de problema de exportação, sem desenho. Peça o arquivo à Mundana. O 03 pesa cerca de 2,9 MB: avalie antes de usar na página.
- `icones/`: câmera, filmadora, tênis e claquete.
- `logo/`: logos horizontal e compacto, cada um em preto (`-preto`) e em claro (`-claro`).
- `componentes/`: os 6 componentes digitais do Figma em SVG (2 CTAs, 3 setas de navegação e o botão de contato). Nos botões o texto vem como curvas, então servem de referência visual: construa os botões em Angular, com texto real e acessível.
- `favicon.svg` e `favicon.ico` (em `public`) vêm do logo horizontal preto sobre o Bege Base.

Componentes digitais do Figma (página 03 — Digital Components), para a história "Peças visuais da marca". O Figma mostra uma variação de cada, sem estados (hover, foco, desabilitado); defina-os no projeto:

- **CTA "Conheça a FAYA LAB"** (preto) e **CTA "Ver galerias"** (vermelho): botões inclinados (paralelogramo de cantos arredondados), texto em itálico negrito e seta diagonal ↗ à direita.
- **Navegação:** seta para a esquerda em círculo só com contorno, seta para a direita em círculo preenchido de preto (servem de controle de carrossel) e seta diagonal ↗ dentro de um paralelogramo com contorno.
- **Seta ↗** (`seta-diagonal-preto.svg` e `seta-diagonal-bege.svg`): vai depois do texto dos botões "Encontre sua foto". Clara nos botões vermelhos, escura no botão claro.
- **Botão de contato "Entre em contato":** botão vermelho inclinado com ícone de balão de conversa.
- Não há cards nem etiquetas no Figma.
- Os textos dos botões no Figma usam uma fonte que parece fora da trinca Anton/Outfit/Manrope. O vermelho de "Ver galerias" é diferente do vermelho de "Entre em contato", e o primeiro não parece ser o Vermelho Endorfina. Confirmar com o Silas antes de copiar.

Peças prontas em `src/app/shared/ui`: botão inclinado (`appBotao`: preto, vermelho e claro), `<app-grafismo>` e as diretivas `appTituloPalavras` e `appRevelar`. Use essas peças em vez de recriar botões, grafismos ou animações nas telas.

Regras:

- Exporte sempre do Figma em SVG, nunca redesenhe nem aproxime à mão.
- Use só as camadas vetoriais do desenho. Exportar uma tela inteira traz junto o fundo do Figma.
- Não deforme os assets: mantenha a proporção original.
- Assets decorativos entram com `alt=""` e `aria-hidden`; só descreva a imagem quando ela carregar informação.

## Idioma

Todo o conteúdo do site é em **português do Brasil**. Mantenha o tom simples, próximo e direto.

## Como trabalhar aqui

- Leia o `README.md` para comandos e detalhes atualizados do projeto.
- Siga as configurações de formatação e estilo já presentes no repositório.
- Antes de concluir uma tarefa, rode `npm run lint` e `npm run format` e resolva os problemas apontados. Use `npm run format:check` para só verificar a formatação, sem alterar arquivos. `npm test` faz o build, sobe um servidor local, confere as respostas do site (home e página inexistente) e desliga o servidor no fim.
- Antes de abrir um PR ou fazer deploy, atualize a página de acompanhamento do cliente (`public/acompanhamento/index.html`) com a skill `atualizar-acompanhamento-faya`. Sem a skill, altere só o bloco `const D` da página, a partir do status dos cartões em `C:\Users\silas\Documents\faya\Histórias`, e mostre o que mudou antes do commit. Esta regra sai junto com a página, na história 6.8.
- Prefira mudanças pequenas e coerentes com o que já existe, em vez de introduzir novas bibliotecas ou padrões.
- Não invente dados reais (números, depoimentos, contatos): use os marcadores existentes até que o conteúdo real seja fornecido.
