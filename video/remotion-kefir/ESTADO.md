# Estado · KefirFrutosBosque (kéfir Frutos del bosque, vaca, 475 ml)

Video vertical 1080x1920, 30 fps, **46.1 s**, "Lee la etiqueta conmigo": la voz lee la etiqueta y cada dato aparece con su
imagen, título Anton y tarjeta del PDF. Usa las piezas del frutado aprobado (`Linea`, `Cinta`, `Sello`, `Corte`,
`Subtitulos`, cierre con número gigante). Guion y estructura final: `../GUION-FRUTOS-BOSQUE.md`.

## Archivos (rama `videos/base`: plantilla `VideoProducto`)
- `src/VideoProducto.tsx`: la plantilla (8 escenas, cortes con `Corte` + splash de kéfir, subtítulos). La composición `KefirFrutosBosque` la usa con `propsDe('frutos-bosque')` (`src/Root.tsx`).
- `src/escenas/producto.tsx`: las escenas, leen el producto de `ProductoCtx`. `src/componentes/PiezasProducto.tsx`: tarjeta de etiqueta, ícono de probióticos (SVG propio), barrido de luz, sacudón.
- `src/datos/productos/frutos-bosque.ts`: **todo lo variable** de este video (tiempos `T`, textos, imágenes, colores, zonas del PDF, ficha, cierre, efectos y mezcla). Tipos en `tipos.ts`, registro en `index.ts`.
- Video nuevo: `../PATRON-VIDEOS-TRIALFERI.md`, sección 6. El refactor a plantilla se verificó con 27 fotogramas (uno o más por escena) idénticos píxel a píxel y la mezcla con el mismo md5.

## Escenas (cortes en golpes de la música, 120 BPM)
| Tiempo | Escena | Imagen |
|---|---|---|
| 0–4.0 | Gancho 4·3·2·1 + "4 FRUTOS · 1 BOTELLA" | `ia/fruta-*.png` (recortes) y `ia/frutas-4-juntas.png` |
| 4.0–9.0 | "Mira la etiqueta": parallax, zoom ×1.8 y fundido al PDF, "CASI NADIE LA LEE" + sello | `fb-botella-sola.png` (+ capa recortada) |
| 9.0–14.0 | "NO ES YOGURT" + tarjeta del PDF con marcador | `fb-textura-vertido.png` |
| 14.0–20.0 | "EL COLOR ES DE LA FRUTA" y un corte por fruta nombrada | `frutas-4-juntas.png`, `ia/fruta-*.png` |
| 20.0–24.0 | "PROBIÓTICOS VIVOS": zoom a los íconos y 3 tarjetas | foto real `7823-espalda-nitida.jpg` |
| 24.0–31.0 | "CON STEVIA" → "SIN CONSERVANTES AÑADIDOS" (tarjetas del PDF, hojas) → ficha completa (27.5) | `fb-stevia.png`, `fb-ficha.png` |
| 31.0–36.0 | "HECHO A MANO" (clip real, 3.5 s) → foto con el shot (34.5) | clip del servido, `7838-frente-shot.jpg` |
| 36.0–46.1 | Cierre: logo, "¿DUDAS O PEDIDOS?", número tecleándose, destello en "TRIALFERI" | `fb-cierre.png` |

## Recursos
- Voz: `../assets/sfx/voz-frutos-bosque-v2.mp3` → `public/audio/voz-frutos-bosque-v2-espaciada.mp3` (`scripts/espaciar-voz.mjs`).
- Música: `../assets/sfx/musica-frutos-bosque.mp3` → `public/audio/musica-frutos-bosque-edit.wav` (desde el relleno de 4 golpes, 6 compases repetidos, golpe final en 46.0).
- Etiqueta: `../assets/kefir/etiqueta/etiqueta-frutos-bosque-vaca.pdf` a 1200 dpi → `public/img/frutos-bosque/etiqueta-frente.png`. Íconos `icono-*.png` de la misma carpeta.
- IA: `../assets/kefir/ia/` (fruta-*, frutas-4-juntas, fb-*) → `public/img/` y `public/img/frutos-bosque/`.
- Real: `../assets/kefir/fotos-frutos-bosque/` y `../assets/kefir/clips/clip-sirviendo-shot.mov` → `public/clips/frutos-bosque-servido.mp4` (los `.mov` no se versionan: más de 100 MB).
- SFX: `../assets/sfx/` (cuenta-golpe, splash, zoom-in, sticker-pop, whip, woosh, pop, brillo-luz, vertido, vaso-shot, teclado-rapido, impacto).

## Decisiones
- Recortes (Vision de macOS) y PDF (PDFKit) con `scripts/swift/`, sin dependencias nuevas.
- Textos de etiqueta siempre desde el PDF (nítidos); "100% fruta" no se usó (no está en la etiqueta).
- Ficha completa: `fb-ficha.png` a pantalla completa con push-in desde 1.0; los 4 datos a los lados, a ≥ 40 px de la botella, con su línea punteada sobre la zona medida de la etiqueta (`ficha.datos[].punto`). La columna derecha llega a x 1032: dentro de la zona segura de TikTok (x ≤ 920) no cabe un dato al lado de la botella.
- Subtítulos del frutado, ocultos en el gancho y en la ficha completa. Una frase que termina antes de un corte sale 0.1 s antes de él (`cortes` en `Subtitulos`), así nunca queda sobre la escena siguiente. Sin flashes blancos fuera del gancho.
- Transcripción: la de la voz original corrida por frase (Whisper sobre la voz espaciada se atrasa al final).
- Mezcla (`scripts/mezcla.mjs` con `niveles`): voz -14 LUFS, música -24 LUFS bajo la voz y -16 en gancho y cierre.

## Comandos (Node 22, desde esta carpeta)
```bash
npm run preparar:frutos-bosque     # assets derivados, con caché (--forzar para rehacer)
node scripts/espaciar-voz.mjs      # voz con pausas (editar FRASES para cambiar una pausa)
npm run storyboard frutos-bosque   # out/storyboard-frutos-bosque.jpg
npm run prueba:frutos-bosque       # out/kefir-frutos-bosque-720p.mp4
npm run render:frutos-bosque       # out/kefir-frutos-bosque.mp4, -sin-musica.mp4 y out/frutos-bosque-ficha.png
```

## Ajustes rápidos
- **Mover algo en el tiempo:** editar `T` en `src/datos/productos/frutos-bosque.ts`; los efectos y subtítulos ocultos se derivan de `T`.
- **Cambiar una pausa de la voz:** `FRASES` en `scripts/espaciar-voz.mjs` → correr el script (también rehace la transcripción espaciada) y `node scripts/captions.mjs` (las correcciones con tiempos están en `captions.mjs`); ajustar `T`, la música (compases repetidos en `preparar-frutos-bosque.mjs`) y `duracion`.
- **Textos de la ficha:** `ficha.datos` (palabra, líneas, posición y punto de la etiqueta en fracciones de la imagen).
- **Volumen de un efecto:** `EFECTOS` (tercer valor); niveles de voz y música en `mezcla`.
- **Revisar sin renderizar:** `node scripts/tira.mjs frutos-bosque 27.5:31:0.5` → `out/tira-frutos-bosque.jpg`.
