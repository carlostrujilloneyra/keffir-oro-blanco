# Historial · Kéfir natural vaca vs cabra (1–2 dic 2026)

> Cómo se hizo, para repetir el método en el próximo video. Resultado: 65.9 s, 12 escenas, aprobado en 2 pruebas 720p (≈ 1 día).

## Línea de tiempo
1. **Guion con hooks** (chat con Doc): LEEME → PATRON + HOOKS → `GUION.md`. Hook "¿Tapa negra o tapa dorada?", 12 escenas, cada una con una animación distinta tomada de referencias de TikTok (kinetic type, palabra detrás del producto, tabla comparativa, grilla de partículas, línea de luz, día→noche, tarjetas de vidrio).
2. **Imágenes IA (ElevenLabs Seedream 5.5)**: 12 imágenes, 2 generaciones cada una; Doc elige y guarda en `assets/kefir/ia/nv-*.png`.
3. **Audio**: voz Renata con **etiquetas de emoción** ([intrigada], [segura], [sonriendo]…), música 1:05, 10 SFX nuevos (2 reescritos: tarjeta-vidrio sin "clink", vertido sin "glugging").
4. **Claude Code (Opus)**: plan → OK → código + storyboard (se detiene) → ajustes → prueba 720p → ajustes → render final → commit. Ajustes finos con Sonnet.

## Lo que funcionó (repetir)
- **Archivos como libreto**: el prompt a Claude Code solo dice qué MD leer (LEEME, PATRON, GUION, ETIQUETAS, ESTADO). Sin re-explicar.
- **Referencias de botella = imágenes IA ya aprobadas** (`nv-franja-vaca/cabra`) en vez de fotos reales: etiquetas casi perfectas en todas las escenas con 2 botellas.
- **Encuadre de referencia**: adjuntar la imagen aprobada de vaca como @image de composición para la de cabra → franjas alineadas.
- **Prompts completos en el chat**, con qué adjuntar en cada uno (@image 1/2/3) y "sin adjuntos" explícito.
- **Storyboard antes de renderizar** y revisión por capturas: se corrigen tamaños, textos tapados y vacíos antes de gastar en render.
- **Secuenciador `VideoEscenas` + registro de escenas**: el video es un archivo de datos; las 9 escenas nuevas quedan reutilizables.
- **Commits de checkpoint** antes de cada ronda de ajustes; recursos en un commit aparte del código.

## Errores que no se repiten (ya son reglas en PATRON §2)
- Imágenes con heno o partículas en la leche → se ven sucias. Leche siempre limpia.
- Botellas cortadas con fundido a media etiqueta → enteras o cortadas por el borde del cuadro.
- Animaciones en secuencia de tiempo fijo → todo entra cuando la voz lo dice (tiempo de la palabra en la transcripción).
- Texto chico en tablas/procesos → ≥ 38–42 px, a todo el ancho seguro.
- Vaso dibujado por código con "cortina" → efectos de líquido sutiles, semitransparentes, sobre el objeto real.
- Voz sin emociones → siempre etiquetas de emoción por frase.
- Revisar en cada imagen IA: etiqueta en su botella (dibujo vaca/cabra), textos sin errores, espacio libre para el título.

## Resultado
- `remotion-kefir/out/kefir-natural-vaca-cabra.mp4` (+ `-sin-musica`), still `natural-vaca-cabra-tabla.png`.
- Textos para redes y tiendas: `TEXTOS-REDES-TRIALFERI.md`.

## Variante EcoCultivo (dic 2026)
- Mismo video hasta "…separa el tuyo hoy." + `MapaTienda` y `CierreTienda` (biblioteca, datos de la tienda en `src/datos/tiendas/ecocultivo.ts`); voz final generada con la frase anterior y recortada, pegada con `espaciar-voz.mjs`.
- El cierre promociona a la tienda: logo de EcoCultivo con "Y escríbenos", remate de brillo en "Bio Tienda EcoCultivo… te cuida"; la tarjeta del mapa lleva el logo y se abre antes del pin.
- Detalle y decisiones: `VARIANTE-ECOCULTIVO.md`. Los videos EcoCultivo anteriores se verificaron idénticos con 68 stills antes/después.
- Pulso visual del golpe final (77.44 s): brillo de 0.3 s en el logo y el número (`remate` de `CierreTienda`, ahora una lista de pulsos). Render final 1080 en `remotion-kefir/out/kefir-natural-vaca-cabra-ecocultivo.mp4` (sin versión sin música).
- **Toda variante nueva debe registrarse en `silencios.json` (correr `silencios.mjs`) antes de mezclar**; se nos pasó en esta variante y `mezcla.mjs` falló con "silencios is not iterable".
- Variante con tienda: la voz habla como la tienda ("escríbenos", no "escríbeles"); el final se genera con la frase de arranque delante ("…separa el tuyo hoy.") y se recorta con ffmpeg justo antes de "¿Y dónde…" (corte 3.50 s, 0.05 s de silencio, sin clic). Se conservan `…-final-ecocultivo-v1.mp3` y el render `…-v1.mp4`.
- Si el final nuevo dura distinto, se ajustan las pausas de `espaciar-voz.mjs` (no la voz original) para que el golpe de la música caiga 0.3 s después de "…te cuida"; los compases de la música solo cambian si falta o sobra más de uno (2.14 s).
