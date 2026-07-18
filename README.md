# NexusToons - Landing Page de Manhwas 🌟

Este projeto é uma landing page moderna, responsiva e de alta fidelidade visual voltada para uma plataforma ou scan de **Manhwas (Webtoons Coreanos)**, batizada de **NexusToons**.

O design foi estruturado seguindo os mais altos padrões estéticos atuais de plataformas de streaming e leitura (como Netflix, Webtoons e Kakao Webtoon), utilizando um tema escuro (dark mode por padrão) com elementos em glassmorfismo e realces em cores neon vibrantes.

---

## 📂 Arquivos do Projeto

- 📄 **[index.html](file:///C:/Users/Vitor%20Teo/manhwa-landing-page/index.html)**: Estrutura HTML5 semântica e otimizada para SEO.
- 🎨 **[style.css](file:///C:/Users/Vitor%20Teo/manhwa-landing-page/style.css)**: Estilos Vanilla CSS com sistema de variáveis, efeitos de hover, animações fluidas e responsividade completa.
- ⚡ **[app.js](file:///C:/Users/Vitor%20Teo/manhwa-landing-page/app.js)**: Lógica Javascript para busca interativa, troca de temas, filtros dinâmicos de gêneros, calendários e gerenciamento de modais.

---

## ✨ Funcionalidades Principais

1. **Tema Dual Inteligente**: Alternância entre Modo Escuro (Default) e Modo Claro diretamente no cabeçalho.
2. **Busca Avançada**: Campo de busca com filtro em tempo real que exibe sugestões de títulos. Clicar em uma sugestão altera o conteúdo do banner principal (**Hero Section**) dinamicamente com efeitos de transição!
3. **Hero Banner Interativo**: Destaque semanal com sinopse, capítulos totais, visualizações e botões de ação ("Ler Agora" e "Adicionar à Lista").
4. **Filtro Dinâmico por Gênero**: Abas interativas que atualizam instantaneamente a grade de manhwas na tela usando JavaScript puro e transições em CSS.
5. **Calendário Semanal**: Grade de lançamentos diários que muda de dia dinamicamente em telas móveis e se organiza em colunas para desktop.
6. **Leitor Embutido (Modal Mockup)**: Prévia interativa vertical com scroll para ler o primeiro capítulo direto na página.
7. **Formulários Interativos**: Registro/Login com abas alternáveis e assinatura de newsletter com tratamento de sucesso dinâmico.

---

## 🎨 Decisões de Design (Aesthetics & UI)

- **Tipografia**: Uso da fonte geométrica *Space Grotesk* para títulos principais (aspecto moderno/futurista) e *Outfit* para textos corporativos (legibilidade limpa e contemporânea).
- **Esquema de Cores**:
  - Fundo Dark: `#0a0b0e` e `#12141c` (tonalidades de preto/azul profundo).
  - Acento Primário: `#7c4dff` (Violeta Elétrico) para foco em marca.
  - Acento de Ação: `#ff2a5f` (Rosa Neon/Cereja) para badges de fogo, favoritos e chamadas de atenção.
  - Rating: `#ffb300` (Ouro Quente) para estrelas e destaques.
- **Glassmorphism**: Aplicação de `backdrop-filter: blur(12px)` em conjunto com cores semitransparentes e bordas sutis (`rgba(255,255,255,0.08)`) no cabeçalho colado (sticky header), caixas de buscas e modais.
- **Animações (Micro-interactions)**:
  - Levitação flutuante nos cards e alertas da seção CTA (`float1` & `float2`).
  - Efeito suave de Zoom-in na imagem de fundo do Hero ao passar o mouse.
  - Indicador de rolagem do mouse animado na parte inferior do banner inicial.

---

## 🖼️ Imagens Geradas via IA

Para evitar placeholders genéricos, foram geradas 5 ilustrações exclusivas em estilo Webtoon/Manhwa de alta qualidade:
- **Hero Banner**: Ilustração de caçador de masmorras estilo *Solo Leveling* com aura elétrica.
- **Ação**: Artista marcial envolto em fogo, estilo *Murim*.
- **Romance**: Imperatriz/vilã com cabelos prateados em um jardim gótico, estilo *Fantasy Otome*.
- **Sistema**: Caçador com adagas e painéis holográficos estilo *RPG/Dungeon*.
- **Fantasia**: Mago com livro de feitiços dourado na academia imperial.

> 💡 **Nota de Portabilidade**: As imagens estão atualmente referenciadas através de caminhos absolutos do diretório cache da IA para renderizarem instantaneamente no seu navegador. Se mover o projeto para outra pasta ou servidor web remoto, basta criar uma pasta `assets` no mesmo nível do `index.html` e salvar as imagens nela, alterando as referências no `index.html` e `app.js` de volta para `assets/nome_da_imagem.jpg`.

---

## 🚀 Como Executar

1. Abra a pasta do projeto `C:\Users\Vitor Teo\manhwa-landing-page`.
2. Dê um duplo clique no arquivo **[index.html](file:///C:/Users/Vitor%20Teo/manhwa-landing-page/index.html)** para abri-lo diretamente em qualquer navegador moderno.
3. Teste os botões interativos (Busca, Favoritos, Filtro de Gêneros, Calendário, Botão "Ler Agora" e Alternância de Tema).
