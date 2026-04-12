# Bug Final

O canvas tem width=1280 e height=1100 (definido pelo parent.clientWidth/Height).
O parent é um div com w-full h-full, que está dentro de w-screen h-screen.
O viewport do browser é 1280x1100 (o browser tool mostra 893x768 mas o site real é 1280x1100).

Então o canvas está correto: 1280x1100.
O click em clientX=377 -> (377/1280)*100 = 29.45% -> que é o que o debug mostra.

A estação 1 está em x=42%, mas no viewport de 1280px, 42% = 537px.
Eu cliquei em 377px que é 29.5% - longe da estação.

O problema é que o browser tool reporta viewport de 893x768, mas o site real usa 1280x1100.
Quando eu clico em coordinate_x=377 com viewport_width=893, o browser tool converte para a posição real.

Solução: preciso clicar na posição correta considerando que o viewport real é 1280x1100.
42% de 1280 = 537px -> no viewport de 893, isso seria 537*(893/1280) = 374px. Hmm, quase igual.

ESPERA - o canvas não está sendo escalado! O canvas tem 1280x1100 e o viewport é 893x768.
O canvas transborda o viewport! O CSS diz w-full h-full mas o canvas.width é definido como parent.clientWidth que é 1280.

O problema é que o parent div tem w-full h-full dentro de w-screen h-screen, e o w-screen pode ser 1280 no ambiente do Manus.

Então o click em 377px está correto no viewport, mas o canvas é 1280px de largura.
O getBoundingClientRect retorna width=1280, então scaleX = 100/1280.
377 * (100/1280) = 29.45 - que é o que vemos.

Mas visualmente a estação 1 aparece em ~42% do viewport visual (893px), que seria ~375px.
No entanto, no canvas real de 1280px, 42% = 537px.

O browser tool está clicando em 377px do viewport de 893px, mas o canvas real tem 1280px.
O canvas não está sendo escalado pelo CSS - ele tem tamanho real de 1280x1100.

O viewport do browser é 1280x1100 na realidade, mas o screenshot mostra 893x768 porque é redimensionado.
Então quando eu especifico viewport_width=893, o browser tool converte 377 para a posição real no viewport de 1280.

Preciso usar as coordenadas reais: 42% de 1280 = 537, 18% de 1100 = 198.
No viewport_width=1280: coordinate_x=537, coordinate_y=198.
