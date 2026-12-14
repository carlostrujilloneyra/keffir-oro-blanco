# Estado · KefirComoTomar (cómo tomar kéfir, natural de vaca 1 L) · terminado

Video vertical 1080x1920, 30 fps, **54.7 s**, "¿Primera vez con kéfir?": tutorial en 3 pasos (agitar y servir 30 ML · mañana y noche ·
aumentar poco a poco), variar, cuidado, dos tamaños y cierre. Secuenciador **`VideoEscenas`**; las 10 escenas se eligen en
`src/datos/productos/como-tomar-kefir.ts`. Guion: `../videos/como-tomar-kefir/GUION.md`; método y lecciones: `../videos/como-tomar-kefir/HISTORIAL.md`.
Solo imágenes IA `como-*.png` (más `natural-bowl.png` y `primera-vez.webp`), en capas 2.5D por código.

## Escenas (cortes en golpes, 108 BPM; cada elemento entra cuando la voz lo dice)
| Tiempo | Escena (tipo) | Imagen |
|---|---|---|
| 0–3.9 | Gancho: "¿PRIMERA VEZ CON KÉFIR?" → "NO EMPIECES CON UN VASO ENTERO", rebalse del vaso (`TitularFoto`) | `como-gancho-vaso-lleno` |
| 3.9–6.7 | Promesa: "3 PASOS", cuenta 1·2·3 al golpe (`ConteoPasos`) | `como-cierre` |
| 6.7–16.1 | Paso 1: número 1 detrás de la botella, vaivén, burbujas, "ESTÁ VIVO", zoom al vaso, contador 0→30 ML (`VaivenShot`) | `como-shot-30ml` |
| 16.1–20.6 | Paso 2: mañana → noche, sol→luna, luz cálida→fría (`DiaNocheFotos`) | `como-manana`, `como-noche` |
| 20.6–23.9 | Paso 3: "poco a poco", escalones sin cifras, mano anclada a la esquina (`BarraGradual`) | `primera-vez.webp` |
| 23.9–28.9 | Variar: fichas FRUTAS · CEREALES · FRUTOS SECOS, frutos cayendo (`FotoTarjetas` + `TitularFoto`) | `natural-bowl`, `como-combinar` |
| 28.9–36.1 | Cuidado: GUÁRDALO FRÍO, datos, sello "sin conservantes", luz de refri, vaho, beneficios grandes (`TitularFoto`) | `como-refri` |
| 36.1–44.5 | Dos tamaños (rótulos "1 L" y "475 ML" con línea) → "HECHO POR LOTES" → "SEPARA EL TUYO HOY" (`TitularFoto`) | `como-presentaciones` |
| 44.5–54.7 | Cierre: logo, "¿DUDAS O PEDIDOS?", WhatsApp, número tecleado (`CierreLogo`) | `como-cierre` |

## Recursos y decisiones
- Voz: `../assets/sfx/voz-como-tomar-kefir.mp3` → `public/audio/voz-como-tomar-kefir-espaciada.mp3` (`node scripts/espaciar-voz.mjs como-tomar-kefir`): 3 pausas de 2 golpes (1.111 s) antes de "Uno", "Y guárdalo" y "¿Dudas o pedidos?"; ninguna otra (la voz trae sus emociones y pausas).
- Música: `musica-kefir.mp3` hasta 54.7 s (`scripts/preparar-como-tomar-kefir.mjs`: repite los 2 golpes del corte al cierre, 44.47); golpes en `src/datos/golpes-como-tomar-kefir.json`. El último golpe (53.9) cae 1 s después de "…con nosotros".
- Imágenes: `preparar-como-tomar-kefir.mjs` las pasa a webp y arma, con Vision, la capa recortada del producto y el **fondo limpio** sin él (`<imagen>-capa.png`, `<imagen>-fondo.webp`). `primera-vez.webp` suaviza el borde de su mesa.
- Logo: el de la botella chica de `como-presentaciones` salía con errores: `ParcheLogo` pega el logo real encima (coordenadas en los datos); los PNG no se tocaron.
- **Toda foto cubre 1080×1920 siempre**: `CapasFoto` calcula en cada fotograma la escala mínima del fondo y sube el zoom si no alcanza (con `dy` > 0 el borde superior lo funde `fundeArriba`).
- Olas de kéfir (28.9 s y 20.6 s) con `ola: 'corta'`: 2 fotogramas al 100 % (4 al 90 %); el gancho→promesa usa `whipIzq` (sin cobertura).
- Subtítulos `#8AD2FF`, ocultos en el gancho y el cierre. Mezcla: voz −14, música −24 / −16. Sin versión sin música (`--solo-musica`).
- Portada: `out/como-tomar-kefir-portada.png` ("¿PRIMERA VEZ CON KÉFIR?", segundo 1.6, sin subtítulos).

## Comandos (Node 22, desde esta carpeta)
```bash
npm run preparar:como-tomar-kefir   # imágenes, capas, fondos y música (con caché; --forzar para rehacer)
node scripts/tira.mjs como-tomar-kefir 7.0 21.9 43.5   # fotogramas sueltos → out/tira-como-tomar-kefir.jpg
npm run prueba:como-tomar-kefir     # 720p
npm run render:como-tomar-kefir     # out/kefir-como-tomar-kefir.mp4 + out/como-tomar-kefir-portada.png (sin versión sin música)
```

---

# Estado · KefirNaturalVacaCabra (kéfir natural 1 L, vaca vs cabra) · terminado

Video vertical 1080x1920, 30 fps, **65.9 s**, "¿Tapa negra o tapa dorada?". Primer video del secuenciador **`VideoEscenas`**
(`src/VideoEscenas.tsx`): las 12 escenas se eligen de la biblioteca `src/escenas/biblioteca/` en
`src/datos/productos/natural-vaca-cabra.ts` (tiempos `T`, props de cada escena, efectos y mezcla). Guion:
`../videos/natural-vaca-cabra/GUION.md`. Cómo hacer otro: `../PATRON-VIDEOS-TRIALFERI.md` §6b.

## Escenas (cortes en golpes, 112 BPM; cada elemento entra cuando la voz lo dice)
| Tiempo | Escena (tipo) | Imagen |
|---|---|---|
| 0–4.6 | Gancho: "NEGRA" rebota, "DORADA?" en snap, franjas + "¿CUÁL ES EL TUYO?" (`GanchoDuelo`) | `nv-tapa-negra`, `nv-tapa-dorada`, `nv-franja-*` |
| 4.6–8.9 | "KÉFIR" detrás de las botellas, zoom ×1.8, tarjetas de etiqueta, "CASI NADIE LA LEE" (`PalabraDetras`) | `nv-botellas-juntas` (+ capa recortada) |
| 8.9–13.2 | Tapa negra = vaca, ingredientes con marcador, selector (`SelectorTapa`) | `nv-vaca-leche` |
| 13.2–20.7 | Tapa dorada = cabra, todo pasa a dorado, sticker "SE DIGIERE MÁS FÁCIL" (`SelectorTapa`) | `nv-cabra-pastoreo` |
| 20.7–28.2 | "LOS DOS" · 100 % kéfir natural · probióticos vivos, grilla + órbita (`GrillaOrbita`) | recortes `vaca-1l`, `cabra-1l` |
| 28.2–31.9 | Bajo en lactosa: medidor que baja + burbujas (`MedidorEscena`) | `nv-textura-burbujas` |
| 31.9–39.4 | "DEL CAMPO A TU VASO": línea de luz, chips, olla, botella + LISTO (`LineaProceso`) | código |
| 39.4–42.1 | Tabla comparativa (portada, sin voz) (`TablaComparativa`) | recortes `vaca-1l`, `cabra-1l` |
| 42.1–47.4 | ¿Primera vez? servido de la cabra ×1.3, 30 ML, día → noche (`ServidoDiaNoche`) | código + `cabra-1l` |
| 47.4–52.3 | Tu desayuno favorito: tarjetas de vidrio por palabra (`FotoTarjetas`) | `nv-desayuno` |
| 52.3–55.5 | Hecho a mano · por lotes: sello + barrido de luz (`SelloHeroe`) | `nv-hecho-a-mano` |
| 55.5–65.9 | Cierre: ¿negra o dorada? comenta, número, rebalse del vaso en "TRIALFERI" (`CierreDuelo`) | `nv-franja-*` → `nv-cierre` |

## Recursos y decisiones
- Voz: `../assets/sfx/voz-natural-vaca-cabra.mp3` → `public/audio/voz-natural-vaca-cabra-espaciada.mp3` (`node scripts/espaciar-voz.mjs natural-vaca-cabra`): +4.114 s antes de "¿Primera vez?" (LISTO 1.5 s y tabla 2.7 s) y +1.071 s antes de "Con granola" ("Y en la noche" 1.5 s); ambas pausas son golpes enteros, así los cortes siguen en golpe.
- Música: `../assets/sfx/musica-natural-vaca-cabra.mp3` → `public/audio/musica-natural-vaca-cabra-edit.wav` (`TRAMOS` en `scripts/preparar-natural-vaca-cabra.mjs`): golpe inicial → groove en 1.385 → A+B+A+B[6] → compás final (último golpe 64.58). Golpes en `src/datos/golpes-natural-vaca-cabra.json`.
- Imágenes: `../assets/kefir/ia/nv-*.png` → `public/img/natural-vaca-cabra/*.webp`. Etiquetas sin PDF todavía: `TarjetaDeEtiqueta` compone el texto exacto de `../ETIQUETAS-TRIALFERI.md`; al llegar el PDF, agregar `pdf` a cada tarjeta.
- Subtítulos natural `#8AD2FF`, dorados en la escena de cabra; ocultos en gancho, tabla y cierre. Mezcla con `niveles` (voz -14, música -24 / -16).
- Todas las partículas usan `random(semilla)`: storyboard, tiras y render coinciden.

## Comandos (Node 22, desde esta carpeta)
```bash
npm run preparar:natural-vaca-cabra   # assets derivados, con caché
npm run storyboard natural-vaca-cabra # out/storyboard-natural-vaca-cabra.jpg
npm run prueba:natural-vaca-cabra     # 720p
npm run render:natural-vaca-cabra     # out/kefir-natural-vaca-cabra.mp4, -sin-musica.mp4 y out/natural-vaca-cabra-tabla.png
```

## Variante EcoCultivo · KefirNaturalVacaCabraEcocultivo (en revisión, dic 2026)
Mismas 11 escenas hasta "…separa el tuyo hoy." + `MapaTienda` (57.08) + `CierreTienda` (67.26), 78.8 s. Datos:
`src/datos/productos/natural-vaca-cabra-ecocultivo.ts`; tienda en `src/datos/tiendas/ecocultivo.ts` (plano, carteles, logo, WhatsApp).
Voz: `node scripts/espaciar-voz.mjs natural-vaca-cabra-ecocultivo` (pega `voz-natural-vaca-cabra-final-ecocultivo.mp3` tras "hoy.";
+1 golpe antes de "Comenta", +0.6 s antes de "Bio Tienda EcoCultivo"). Música: `musica-natural-vaca-cabra-ecocultivo-edit.wav`
(+5 compases de B), golpe final 77.44, 0.31 s tras "…te cuida". Storyboard del tramo nuevo:
`npm run storyboard natural-vaca-cabra-ecocultivo 57:78.8:0.75`. Pendiente: aprobación → prueba 720p → render.
Ajustes del storyboard: logo de EcoCultivo en la tarjeta (`logoTarjeta`), tarjeta 60 px más arriba con 4 filas (no tapa el pin),
logo y CTA del cierre entran con "Y escríbenos" (voz v2 del final, 20.06 s; v1 conservada) y el último "Bio Tienda EcoCultivo" es el remate (`remate`: brillo en el logo).
Decisiones y voz: `../videos/natural-vaca-cabra/VARIANTE-ECOCULTIVO.md`.

---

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
