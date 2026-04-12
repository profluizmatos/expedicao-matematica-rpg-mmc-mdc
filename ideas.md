# Brainstorm de Design - Expedição Matemática RPG

## Contexto
RPG 2D educativo sobre MMC e MDC para o 7º Ano. O aluno controla um personagem em um mapa top-down, caminha até 8 estações de desafio e resolve problemas matemáticos. Precisa ser visualmente impressionante, com cara de jogo profissional.

---

<response>
<text>

## Ideia 1: "Steampunk Academy" - Estilo Pixel Art Retrô

**Design Movement:** Neo-Retro Pixel Art inspirado em clássicos como *Stardew Valley* e *Undertale*.

**Core Principles:**
1. Pixel art com paleta limitada mas vibrante (32 cores)
2. Animações frame-by-frame para o personagem (idle, walk 4 direções)
3. Tiles de 32x32 para construir o mapa modularmente
4. HUD minimalista com barra de progresso estilo RPG

**Color Philosophy:** Tons terrosos quentes (marrom, verde musgo, dourado) com acentos em azul elétrico para elementos interativos. A paleta evoca aventura e descoberta.

**Layout Paradigm:** Mapa tile-based com câmera que segue o jogador. Viewport fixa de 960x640. Estações são "prédios" no mapa que o jogador entra.

**Signature Elements:**
- Engrenagens steampunk girando nos cantos da UI
- Partículas de "energia matemática" saindo das estações resolvidas
- Mini-mapa no canto superior direito

**Interaction Philosophy:** Teclado WASD/Setas para mover, Espaço/E para interagir. Feedback tátil com screen shake sutil ao acertar/errar.

**Animation:** Sprite sheets de 4 frames por direção. Transições de tela com fade circular (como Pokémon). Estações pulsam com glow quando disponíveis.

**Typography System:** Press Start 2P (pixel font) para títulos, VT323 para corpo de texto em diálogos.

</text>
<probability>0.08</probability>
</response>

---

<response>
<text>

## Ideia 2: "Laboratório Científico" - Estilo Vetorial Limpo com Canvas 2D

**Design Movement:** Flat Design Ilustrativo com influência de jogos educativos modernos (como *Prodigy Math*).

**Core Principles:**
1. Gráficos vetoriais renderizados em Canvas 2D com anti-aliasing
2. Personagem com proporções "chibi" (cabeça grande, corpo pequeno) para ser simpático
3. Mapa isométrico-leve (top-down com leve perspectiva)
4. Interface limpa com cards flutuantes para os desafios

**Color Philosophy:** Fundo em tons de verde-menta e azul-céu (ambiente de laboratório/natureza). Estações em cores distintas (vermelho, laranja, amarelo, verde, azul, índigo, violeta, dourado) para criar identidade visual por fase. Contraste alto para legibilidade.

**Layout Paradigm:** Canvas fullscreen com mapa scrollável. O personagem fica sempre centralizado. Ao interagir com uma estação, um modal elegante com glassmorphism abre por cima do mapa com o desafio.

**Signature Elements:**
- Bolhas de "fórmulas matemáticas" flutuando pelo ambiente
- Trilha de pegadas luminosas guiando o jogador para a próxima estação
- Efeito de "confetti" ao completar cada desafio

**Interaction Philosophy:** Controle por teclado (WASD/Setas) E por clique do mouse (click-to-move). Tecla E ou clique na estação para abrir desafio. Responsivo para funcionar em tablets também.

**Animation:** Personagem com animação suave de caminhada (interpolação entre keyframes). Árvores balançam com o "vento". Água tem reflexo animado. Estações têm ícones flutuantes (bounce).

**Typography System:** Fredoka One para títulos (amigável, arredondada), Nunito para corpo (legível, moderna).

</text>
<probability>0.06</probability>
</response>

---

<response>
<text>

## Ideia 3: "Expedição na Floresta Encantada" - Estilo Hand-Painted com Canvas

**Design Movement:** Storybook Illustration - visual de livro infantil ilustrado à mão, com texturas de aquarela e lápis.

**Core Principles:**
1. Backgrounds pintados à mão (gerados por IA) com camadas de parallax
2. Personagem em estilo cartoon com expressões faciais dinâmicas
3. Mapa como um "tabuleiro de aventura" com caminhos conectando as estações
4. Narrativa integrada - cada estação tem um NPC que conta uma história

**Color Philosophy:** Paleta de aquarela com verdes profundos, marrons quentes e toques de dourado mágico. Estações brilham com cores sobrenaturais (cyan, magenta, âmbar) contra o fundo natural.

**Layout Paradigm:** Mapa estilo "tabuleiro" onde o personagem se move por caminhos pré-definidos (como um board game). Clique na próxima estação e o personagem caminha automaticamente pela trilha.

**Signature Elements:**
- Folhas caindo e vagalumes flutuando pelo cenário
- Pergaminhos antigos como moldura dos desafios
- Cristais mágicos que se iluminam conforme o progresso

**Interaction Philosophy:** Point-and-click para mover entre estações. Clique para interagir. Foco em acessibilidade - funciona bem com mouse apenas.

**Animation:** Parallax scrolling no fundo. Personagem com animação de "pulo" ao chegar na estação. Efeitos de partículas mágicas. Transições com "virar página" de livro.

**Typography System:** Amatic SC para títulos (manuscrita), Patrick Hand para diálogos (casual), Quicksand para UI (limpa).

</text>
<probability>0.04</probability>
</response>

---

## Decisão

**Escolha: Ideia 2 - "Laboratório Científico" com Canvas 2D**

Razões:
1. O estilo vetorial com Canvas 2D oferece a melhor performance nos computadores da escola (sem dependência de sprites pesados)
2. O personagem chibi é cativante para alunos do 7º ano
3. O sistema de click-to-move + teclado garante acessibilidade máxima
4. O visual moderno e limpo se alinha com jogos educativos que os alunos já conhecem
5. O modal com glassmorphism para os desafios cria uma separação clara entre exploração e resolução
6. As cores distintas por estação facilitam a orientação no mapa
