# Historial · Cómo tomar kéfir (13–14 dic 2026)

> Cómo se hizo, para repetir el método. Resultado: 54.7 s, 10 escenas, fotos IA en capas 2.5D por código; aprobado tras 1 storyboard, 3 tiras de revisión y 4 pruebas 720p.

## Línea de tiempo
1. **Guion y recursos** (chat con Doc): `GUION.md` v2 (frases de la etiqueta real), 8 imágenes `como-*.png`, voz con emociones, SFX nuevos (`agitar-botella`, `ambiente-manana`, `ambiente-noche`), música `musica-kefir.mp3`.
2. **Claude Code (Opus)**: plan → OK → `preparar-como-tomar-kefir.mjs`, golpes, Whisper, datos, componentes nuevos → tira de 8 fotogramas (gancho, paso 1, dos tamaños, cierre) → **cuatro rondas de ajustes** sobre tiras y pruebas 720p → render final.
3. Cada ronda: pedir los ajustes en una lista numerada, aplicarlos, comprobar solo los fotogramas que cambian (`tira.mjs`) y entregar ruta, duración y LUFS.

## Decisiones de diseño
- **Fotos en capas 2.5D por código** (`CapasFoto`): con Vision se recorta el producto y se rellena el fondo sin él (`preparar-como-tomar-kefir.mjs`); así la botella se mece, sale de cuadro o se mueve con parallax sin copia en el fondo. Vision en estas imágenes solo toma la botella (y el vaso del gancho); lo demás vive en el fondo.
- **Número de paso gigante detrás de la botella** (`NumeroGigante`, dentro del plano de fondo) que se encoge a una insignia delante (`InsigniaPaso`).
- **Logo real encima** (`ParcheLogo`) donde la IA lo dibujó con errores; se midió su centro y diámetro con rejilla fina (el primer parche estaba 19 px arriba y 13 px chico: doble anillo).
- **Pausas de voz mínimas**: solo 3 de 2 golpes (antes de "Uno", "Y guárdalo" y "¿Dudas o pedidos?"). La última se pasó de 1 a 2 golpes porque con 1 "SEPARA EL TUYO HOY" se leía 1.29 s (< 1.5 s). La música repite esos 2 golpes en el corte al cierre para que el golpe final siga 1 s después de la voz.
- **Cierre con la forma de los videos anteriores** (logo a la izquierda, titular a la derecha, línea de luz, WhatsApp, número en una línea): se había probado un logo arriba a la derecha, pero se prefirió la consistencia. Compacto, con la foto bajada 316 px (se corta solo la base de la botella).
- **Olas de kéfir cortas** (`ola: 'corta'`): 2 fotogramas al 100 %; el gancho→promesa usa `whipIzq` porque la ola dejaba la pantalla casi blanca.
- **Sello "SIN CONSERVANTES AÑADIDOS"** (`SelloCircular`, estilo de la etiqueta) junto a la botella cuando entra "GUÁRDALO FRÍO".

## Lecciones (varias ya son reglas en PATRON §2)
- **La foto debe cubrir 1080×1920 en cada fotograma**: un paneo para centrar un objeto del borde abre una franja. Se resolvió con el `foco` en el objeto y sacando solo la capa del producto (`xc`); `CapasFoto` ahora calcula la escala mínima por fotograma.
- **Textos y tapas**: ni títulos ni cifras tocan tapas ni cuellos; se baja la foto entera (`dy`) o se limita el ancho de la frase. Para ubicar algo en una foto: medir (rejilla, bordes del recorte), no estimar a ojo.
- **Un latido que agranda palabras las pega**: el espacio entre palabras debe absorber la escala (0.24 em para 6 %). Y una máscara que revela texto lo "corta" a mitad de la animación: `FraseClave` sube y se enfoca, sin máscara.
- **Dos textos que se turnan** no deben coincidir en tiempo ni en lugar; el primero sale antes de que entre el segundo, y cada uno ≥ 1.5 s.
- **Texto que la voz no dice** ("Entre 0 °C y 4 °C", "Rico en…") entra con la palabra más cercana y dura lo necesario; los que sí dice (guion §3b) entran con su palabra.
- **Un cambio de componente compartido va opt-in** (`ajuste` en las fichas, `ola: 'corta'`, `--solo-musica`, `captions.mjs` con entrada propia) y se comprueba que los otros videos no cambian (captions y silencios idénticos).
- **Storyboard y tiras**: `tira.mjs` con los segundos exactos de cada momento sirve mejor que la hoja completa para revisar un ajuste; un `.mjs` de medición dentro del proyecto (con `renderStill` + análisis de píxeles) da las posiciones reales.
- Los archivos nuevos de `video/` los ignora `.git/info/exclude`: se versionan con `git add -f`, solo los del video y los compartidos que se tocaron (nunca `out/`).

## Resultado
- `remotion-kefir/out/kefir-como-tomar-kefir.mp4` (sin versión sin música, `--solo-musica`), portada `out/como-tomar-kefir-portada.png`.
- Textos para redes: `GUION.md` §8 y `TEXTOS-REDES-TRIALFERI.md`.
- Pendiente: variantes EcoCultivo y VerdeRaíz (`GUION.md` §7; mismo video hasta "…separa el tuyo hoy." + `MapaTienda` y `CierreTienda`).
