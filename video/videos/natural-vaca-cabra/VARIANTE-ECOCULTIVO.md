# Variante EcoCultivo · natural vaca vs cabra (dic 2026)

Mismo video; desde "…separa el tuyo hoy." cambia el final: mapa "cómo llegar" + cierre de tienda. El cierre **promociona a la tienda, no a la marca**: la voz ya no dice "Trialferi" y el protagonista es el logo de EcoCultivo.
Tienda: Bio Tienda EcoCultivo · Mercado San Felipe, Surquillo · Ca. El Carmen 1159, Tienda 577 · 950 172 732 (confirmado por Carlos, 2 dic 2026).
Composición `KefirNaturalVacaCabraEcocultivo` (78.8 s), datos en `remotion-kefir/src/datos/productos/natural-vaca-cabra-ecocultivo.ts`, tienda en `remotion-kefir/src/datos/tiendas/ecocultivo.ts`. Escenas de biblioteca `MapaTienda` y `CierreTienda` (sirven para cualquier biotienda: solo cambia el archivo de la tienda).

## Voz del final · `assets/sfx/voz-natural-vaca-cabra-final-ecocultivo.mp3` (20.8 s)
Renata v4 · estabilidad 50 % · similitud 75 % · style 10 % · speed 0.95 · speaker boost ON (mismos ajustes que la voz principal).
```
[intrigada] ¿Y dónde los encuentras?
[entusiasmada] Aquí mismo, en la Bio Tienda EcoCultivo...
[segura] Mercado San Felipe, en Surquillo... calle El Carmen, número once cincuenta y nueve... tienda quinientos setenta y siete.
[animada] Comenta: ¿negra o dorada? [segura] Y escríbeles al nueve cinco cero... uno siete dos... siete tres dos.
[cálida, sonriendo] Bio Tienda EcoCultivo... te cuida.
```
**Truco para que suene continuo:** se generó con la frase anterior delante ("…separa el tuyo hoy.") para que la entonación siga a la voz principal, y luego se recortó esa frase: el mp3 empieza en "¿Y dónde…".
**Cómo se pega:** `node scripts/espaciar-voz.mjs natural-vaca-cabra-ecocultivo` corta la voz original en el silencio tras "hoy." (55.39 s en la voz espaciada) y pega el final, con 1 golpe de pausa antes de "Comenta" y 0.6 s antes de "Bio Tienda EcoCultivo"; también une las transcripciones. Música: 5 compases más del tramo B (`preparar-natural-vaca-cabra.mjs`): el golpe final cae en 77.44 s, 0.31 s después de "…te cuida". Sin SFX ni música nuevos.

## Cómo se ve (aprobado en storyboard, dic 2026)
- **Mapa (57.08 s):** igual al de natural-ecocultivo (plano claro inclinado, edificios crema, árboles, ruta azul con punto, carteles verde bosque). Entra con "Aquí mismo"; baja a Surquillo con "Bio Tienda EcoCultivo"; cartel "Av. San Felipe" con "San Felipe" y "Ca. El Carmen" con "calle El Carmen"; el pin cae con "número".
- **Cierre de tienda (67.26 s):** logo de EcoCultivo a la izquierda y "ENCUÉNTRALOS EN ECOCULTIVO", dirección, WhatsApp y número 950 172 732 gigante con cada grupo encendido por la voz; abajo las 2 franjas `nv-franja-vaca` / `nv-franja-cabra`; acento **dorado**. Subtítulos visibles, el tramo del cierre en dorado.

## Decisiones del storyboard
- **Tarjeta antes que el pin:** la voz dice "Mercado San Felipe" antes que "calle El Carmen", así que la tarjeta se abre con "Mercado San Felipe" y la ruta sigue dibujándose debajo; las filas entran con la voz ("Ca. El Carmen 1159" con "número", "Tienda 577" con "tienda") y el pin cae al final. Con 4 filas la tarjeta sube 60 px para dejar ≈ 65 px libres sobre la cabeza del pin.
- **Logo en la tarjeta:** el logo de EcoCultivo va pequeño a la izquierda de las filas y entra con la tarjeta; la tarjeta se ensancha a la zona segura para que el texto siga a 38–52 px (`logoTarjeta` en los props de `MapaTienda`).
- **Logo más tiempo en el cierre:** "Comenta" y "¿Negra o dorada?" primero (la pregunta entra al terminar "Comenta:", para leerse 1.5 s); con "Y escríbeles" la pregunta sale corta y entran el logo, "ENCUÉNTRALOS EN ECOCULTIVO", la dirección y el número. El último "Bio Tienda EcoCultivo… te cuida" es el remate: pulso de brillo en el logo (`remate`) y la línea de luz.
