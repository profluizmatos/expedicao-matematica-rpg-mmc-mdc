# Debug Notes - Expedição Matemática RPG

## Status Atual
- Tela de título: OK (imagem de fundo + botão Jogar)
- Input de nome: OK (campo + botão Iniciar Expedição)
- Mapa: OK (renderiza com estações coloridas, cadeados, etc.)
- Personagem: Aparece no canto superior esquerdo (posição 8, 12)
- Estação 1: Posição (42, 18) - vermelha, pulsando
- Movimentação por click: Funciona (personagem se move ao clicar no mapa)
- Movimentação por teclado: Parece não funcionar no browser de teste (pode ser por causa do foco no canvas)
- Interação com estação: O personagem se move em direção à estação ao clicar nela, mas o modal não abre

## Problema Identificado
O click-to-move funciona, mas o personagem parece não estar chegando perto o suficiente da estação para disparar o auto-interact. O targetDist < 3 pode ser muito restritivo.

## Solução
- Aumentar targetDist para 5
- Aumentar INTERACT_DIST para 10
- Garantir que o auto-interact dispare corretamente
