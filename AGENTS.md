# AGENTS.md

## O que é este projeto

Landing page da **FAYA LAB**, um laboratório de fotografia e audiovisual focado em esporte e movimento: cobertura de eventos esportivos, conteúdo para marcas, séries editoriais e direção criativa.

O objetivo do site é apresentar o trabalho da FAYA e levar o visitante a entrar em contato (principalmente pelo WhatsApp) para pedir um orçamento.

## Público

- Organizadores de eventos esportivos (corridas, provas, torneios).
- Marcas ligadas a esporte e estilo de vida ativo.
- Atletas e participantes que querem encontrar suas fotos.

## Princípios

- **Página única, estática e rápida.** O site é pré-renderizado no build e pode ser hospedado em qualquer serviço estático, sem servidor.
- **Visual em primeiro lugar.** Fotos e vídeos são o centro da página; o texto é curto e direto.
- **Movimento com moderação.** Animações reforçam a ideia de "movimento", mas respeitam a preferência do usuário por reduzir movimento.
- **Mobile primeiro.** A maior parte do tráfego vem do celular; o contato precisa estar sempre ao alcance.
- **Conteúdo separado do código.** Textos, links e dados editáveis ficam centralizados em um arquivo de conteúdo, para que possam ser alterados sem mexer na estrutura da página.
- **Leve.** Evitar dependências desnecessárias e carregar mídia pesada só quando for preciso.

## Identidade visual

As cores e fontes oficiais vêm do arquivo de marca da FAYA no Figma ("FAYA LAB — Digital Brand Handoff", página Brand Foundations). No código, elas existem como tokens (variáveis CSS): use os tokens em vez de valores soltos e não crie cores ou fontes fora da paleta da marca.

- **Cores:** Roxo Movimento, Bege Base, Preto Grafite, Azul FAYA, Amarelo Pulso e Vermelho Endorfina.
- **Fontes:** Anton para títulos e chamadas, Outfit para subtítulos e Manrope para textos corridos.

## Idioma

Todo o conteúdo do site é em **português do Brasil**. Mantenha o tom simples, próximo e direto.

## Como trabalhar aqui

- Leia o `README.md` para comandos e detalhes atualizados do projeto.
- Siga as configurações de formatação e estilo já presentes no repositório.
- Antes de concluir uma tarefa, rode `npm run lint` e `npm run format` e resolva os problemas apontados. Use `npm run format:check` para só verificar a formatação, sem alterar arquivos.
- Prefira mudanças pequenas e coerentes com o que já existe, em vez de introduzir novas bibliotecas ou padrões.
- Não invente dados reais (números, depoimentos, contatos): use os marcadores existentes até que o conteúdo real seja fornecido.
