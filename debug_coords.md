# Debug: Coordenadas

Canvas: 1280x1100 (rect: 1280x1100, left: 0, top: 0)
Viewport do browser: ~893x768

O problema é que o canvas tem 1280x1100 mas o viewport do browser é 893x768.
O click do browser tool usa coordenadas do viewport (893x768).
O canvas usa getBoundingClientRect() para converter, então deve funcionar.

Estação 1 está em (42%, 18%) do canvas = (537, 198) em pixels do canvas.
No viewport (893x768): (42% * 893, 18% * 768) = (375, 138) - que é onde estou clicando.

O personagem começa em (8%, 12%) = no canto superior esquerdo.
Parece que o personagem se move mas muito devagar para chegar na estação.
O click-to-move pode estar funcionando mas o personagem não chega a tempo antes do próximo screenshot.

Vou esperar mais tempo ou aumentar a velocidade significativamente.
