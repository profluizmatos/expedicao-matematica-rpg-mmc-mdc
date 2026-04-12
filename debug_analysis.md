# Análise do Problema

O click no canvas registra: clickX=29.5, clickY=12.5
A estação 1 está em: x=42, y=18

O problema é claro: as coordenadas do click (29.5, 12.5) NÃO estão perto da estação (42, 18).
A distância é sqrt((42-29.5)^2 + (18-12.5)^2) = sqrt(156.25 + 30.25) = sqrt(186.5) = 13.66

Isso é maior que o raio de detecção de 8 pixels. O personagem está se movendo para (29.5, 12.5) em vez de para a estação.

O canvas tem dimensões internas de 1280x1100, mas o rect.width e rect.height são usados para calcular a escala.
O canvas ocupa a tela inteira, mas o HUD overlay está por cima, então o click pode estar sendo interceptado pelo HUD.

Mas o click foi registrado no canvas, então o HUD não está bloqueando.

O problema real: o canvas tem width=1280 e height=1100, mas a posição visual no viewport é 893x768.
A escala é 100/rect.width = 100/1280 = 0.078125
Click em clientX=377 -> (377-0)*0.078125 = 29.45... que bate com o debug.

MAS a estação visualmente está em 42% do canvas. No viewport de 893px, 42% = 375px.
Porém o rect.width é 1280 (o canvas interno), não 893 (o viewport visual).

O PROBLEMA: O canvas tem width=1280 mas é renderizado em 893px de largura via CSS (w-full).
getBoundingClientRect() deveria retornar 893, não 1280.

Preciso verificar se getBoundingClientRect está retornando o tamanho CSS ou o tamanho do canvas.
