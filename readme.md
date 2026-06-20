================================================================================
          AGRINHO 2026 — FUTURO SUSTENTÁVEL, AGRICULTURA FAMILIAR E MST
                         Concurso Estadual — Paraná
================================================================================

ALUNO: VITOR HUGO
EDUCAÇÃO DIGITAL — 1º ANO DO ENSINO MÉDIO
TEMA: Futuro Sustentável, Agricultura Familiar e o MST
ESTILO VISUAL: Inspirado em Velozes e Furiosos (Fast & Furious)

================================================================================
                              SOBRE O PROJETO
================================================================================

Este site foi desenvolvido por Vitor Hugo para participar do concurso
Agrinho 2026, realizado no estado do Paraná. O projeto aborda a relação
entre o Futuro Sustentável, a Agricultura Familiar e o Movimento dos
Trabalhadores Rurais Sem Terra (MST).

A identidade visual é inspirada na franquia Velozes e Furiosos: fundo
escuro, cores neon (verde e laranja), linhas de velocidade animadas,
faixas diagonais, tipografia bold e efeitos de brilho. Tudo isso sem
usar nenhuma imagem — apenas código HTML, CSS e JavaScript puro.


================================================================================
                           ESTRUTURA DO PROJETO
================================================================================

O projeto é composto por 3 arquivos na mesma pasta:

  agrinho-2026/
  ├── index.html    ← Estrutura e conteúdo do site
  ├── styles.css    ← Estilos visuais (tema Velozes e Furiosos)
  └── script.js     ← Animações, interatividade e efeitos

Não há imagens. Não há dependências externas além das fontes Google.
Não precisa de internet depois do primeiro carregamento.


================================================================================
                           COMO EXECUTAR
================================================================================

OPÇÃO 1 — Abrir direto no navegador:
  1. Salve os 3 arquivos na mesma pasta
  2. Dê um duplo clique no arquivo index.html
  3. O site vai abrir no seu navegador padrão

OPÇÃO 2 — Usar o VS Code com Live Server (recomendado):
  1. Abra a pasta no VS Code
  2. Instale a extensão "Live Server" (se ainda não tiver)
  3. Clique com botão direito no index.html
  4. Selecione "Open with Live Server"
  5. O site abre automaticamente e atualiza sozinho quando você salva


================================================================================
                         SEÇÕES DO SITE
================================================================================

01 — HERO (Tela inicial)
    - Título gigante "FUTURO SUSTENTÁVEL" com efeito neon verde
    - Subtítulo "Agricultura Familiar & MST — A marcha que alimenta o Brasil"
    - Botão "ACELERAR" com brilho verde
    - Linhas de velocidade animadas cruzando a tela
    - Faixa diagonal estilizada no fundo (estilo Vin Diesel)
    - Badge circular "NOS" no canto inferior direito que pulsa
      e segue o cursor do mouse (parallax)
    - Barra de velocidade no topo que preenche conforme o scroll

02 — O MST
    - Dois cards escuros: "O que é?" e "Missão"
    - Cada card tem faixa colorida no topo (verde ou laranja)
    - Painel de 4 números animados: 1984, 24 estados, 750 assentamentos,
      1.500.000 pessoas (os números sobem com efeito de aceleração)

03 — AGRICULTURA FAMILIAR
    - Três cards com ícones: Alimentação (70% dos alimentos),
      Emprego (77% dos empregos rurais), Sustentabilidade
    - Citação destacada com borda laranja: "A agricultura familiar
      não é apenas um modo de produzir — é um jeito de viver..."

04 — FUTURO SUSTENTÁVEL
    - Dois cards escuros: Agroecologia e Energia Renovável
    - Linha do tempo de 2004 a 2026 com pontos que pulsam em neon
    - O ponto de 2026 fica piscando indicando o momento atual

05 — DADOS
    - Quatro cards de estatísticas com números enormes animados:
      70%, 77%, 23%, 4M
    - Faixas de corrida (racing stripes) verdes e laranjas na base

06 — FOOTER
    - Identificação do projeto e do aluno
    - Frase: "Não existe vida sem terra, nem terra sem vida."


================================================================================
                          FONTES UTILIZADAS
================================================================================

As fontes são carregadas do Google Fonts. Duas fontes, dois propósitos:

  OSWALD        → Títulos, subtítulos, botões, navegação, números
                   (tipografia condensada e forte, usada em pôsteres
                   de filmes de ação — combina perfeitamente com
                   a estética Velozes e Furiosos)

  SOURCE SANS 3 → Textos corridos, parágrafos, descrições, citações
                   (fonte limpa e legível, não cansa a leitura)

Não há imagens no site. Tudo é construído com código, cores, tipografia
e efeitos CSS/JS.


================================================================================
                         RECURSOS TÉCNICOS
================================================================================

HTML5 — Estrutura semântica com sections, nav, footer
CSS3  — Variáveis CSS, Grid Layout, Flexbox, animações keyframes,
        filtros, gradientes, box-shadow com neon, media queries
JS    — IntersectionObserver (scroll reveal e contadores),
        requestAnimationFrame (animação fluida dos números),
        EventListener (mouse, scroll), parallax com mousemove

O site é 100% estático. Não precisa de servidor, banco de dados ou
qualquer instalação. Funciona em qualquer navegador moderno.


================================================================================
                        INTERATIVIDADE (JS)
================================================================================

  Barra de velocidade     — Preenche com gradiente verde-laranja
                             conforme o scroll da página
  Navbar                  — Fica mais compacta e ganha borda verde
                             ao rolar para baixo
  Menu mobile             — Botão hambúrguer abre/fecha o menu
                             no celular
  Scroll reveal           — Cards e seções aparecem suavemente
                             (sobe e fade in) ao entrar na tela
  Contadores animados     — Números sobem de 0 até o valor final
                             com efeito de desaceleração (ease-out)
  Link ativo no menu      — O link da seção visível fica verde
  Parallax no badge NOS   — O badge circular segue o cursor
                             do mouse com movimento suave
  Timeline animada        — Os itens da linha do tempo surgem
                             um a um com delay progressivo
  Hover em cards          — Borda brilha, card sobe, sombra aumenta
  Hover nos botões        — Brilho neon intensifica, sobe 2px
  Hover nos links         — Aparece underline verde animado
  Racing stripes          — Faixas de corrida fixas na seção de dados
  Console easter egg      — Mensagem estilizada no console do navegador


================================================================================
                          PALETA DE CORES
================================================================================

  Fundo principal     #0A0A0A  (preto profundo — base de tudo)
  Fundo secundário    #111111  (preto um pouco mais claro — footer)
  Fundo dos cards     #161616  (cinza muito escuro — cards)
  Fundo hover card    #1C1C1C  (cards quando o mouse passa)
  Verde neon          #00FF41  (COR PRINCIPAL — velocidade, vida,
                                 natureza, MST, esperança)
  Laranja neon        #FF6A00  (COR SECUNDÁRIA — energia, ação,
                                 urgência, agricultura familiar)
  Texto principal     #E0E0E0  (branco suave — parágrafos)
  Texto secundário    #A0A0A0  (cinza claro — descrições)
  Texto fraco         #666666  (cinza médio — tags, legendas)
  Bordas              #333333  (cinza escuro — bordas dos cards)

A combinação verde + laranja sobre preto remete diretamente à estética
de Velozes e Furiosos, onde carros com neon cortam a noite.


================================================================================
                        DADOS E FONTES DE PESQUISA
================================================================================

Os dados apresentados no site são baseados em fontes oficiais:

  - Censo Agropecuário 2017 — IBGE
    (agricultura familiar: 70% dos alimentos consumidos no Brasil,
     77% dos empregos rurais, 23% do PIB agrícola,
     aproximadamente 4 milhões de estabelecimentos)

  - Dados do MST
    (fundado em 1984, atuação em 24 estados,
     cerca de 750 assentamentos, ~1,5 milhão de pessoas)

  - Linha do tempo construída a partir de marcos históricos do
    movimento e de políticas públicas de agricultura sustentável

IMPORTANTE: Para o concurso, verifique se há atualizações desses
dados para 2025/2026 e ajuste os números se necessário.


================================================================================
                              CRÉDITOS
================================================================================

  Aluno:           Vitor Hugo
  Componente:      Educação Digital
  Série:           1º Ano do Ensino Médio
  Escola:          [Nome da Escola Aqui]
  Município:       [Sua Cidade — PR]
  Professor(a):    [Nome do(a) Professor(a)]
  Concurso:        Agrinho 2026 — Secretaria da Agricultura do Paraná

  Tecnologias:     HTML5, CSS3, JavaScript (vanilla)
  Fontes:          Google Fonts (Oswald, Source Sans 3)
  Imagens:         Nenhuma — site construído inteiramente com código


================================================================================
                              LICENÇA
================================================================================

Este projeto foi criado exclusivamente para fins educacionais e de
participação no concurso Agrinho 2026. O código pode ser usado e
modificado livremente para fins estudantis.

================================================================================