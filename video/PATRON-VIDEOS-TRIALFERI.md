# Patrón de videos TRIALFERI (plantilla aprobada · dic 2026)

> Molde para todos los videos de producto. Nace del video de **Kéfir Frutos del bosque** (`KefirFrutosBosque`, rama `feature/video-frutos-bosque`), el más pulido. Se usa junto con `CONTEXTO-VIDEOS-TRIALFERI.md`, `HOOKS-TRIALFERI.md`, `PROMPTS-TRIALFERI.md` y `TEXTOS-REDES-TRIALFERI.md`.

## 1. Estructura fija (~42–46 s, 9:16, 1080×1920, 30 fps)
| # | Bloque | Duración | Qué va |
|---|---|---|---|
| 1 | **Gancho** | 0–3 s | Pregunta o cifra gigante (Anton) + imágenes IA a pantalla completa con su color, golpes al beat (cuenta 4·3·2·1, "¿Cuál eliges?"…). Sin subtítulos |
| 2 | **Curiosidad** | ~3–8 s | Botella heroica IA + **zoom suave a la etiqueta** (×1 → ×1.8 en 0.9 s, match cut al PDF) + título "CASI NADIE LA LEE" o similar |
| 3 | **Primero / Segundo / Tercero** | ~8–25 s | Un dato de la etiqueta por bloque: título Anton + tarjeta limpia del PDF sobre una imagen IA **distinta** en cada bloque (textura, frutas, bowl, foto real de espalda con íconos) |
| 4 | **Objeción** | ~25–29 s | "Y sí, es dulce… pero con stevia" / similar, con imagen IA temática (stevia, cacao…) |
| 5 | **Ficha infografía** | ~29–32 s | Imagen IA de frente y centrada (`fb-ficha`), título arriba y **4 datos alrededor** con línea punteada a su zona de la etiqueta. Es el **banner/still** |
| 6 | **Prueba real** | ~32–36 s | Clip real (servido con guantes, cámara lenta, editado en el iPhone) + foto real con el shot |
| 7 | **Cierre** | ~36 s–fin | Imagen IA con la mitad superior vacía: logo grande a la izquierda, "¿DUDAS O PEDIDOS?" a la derecha, número 941 462 492 gigante en Anton rosa tecleándose. Voz: "Trialferi. Cuida tu salud con nosotros." |

## 2. Reglas aprendidas (no repetir errores)
- **Sincronía con la voz:** cada elemento que nombra la voz (chip, ícono, fila, tarjeta) entra cuando la voz dice esa palabra, anclado al tiempo de la palabra en la transcripción; nunca en una secuencia de tiempo fijo que se adelante a la voz.
- **Productos completos:** las botellas nunca se ven cortadas con un fundido a media etiqueta; o se ven enteras, o las corta el borde del cuadro (más grandes y bajas).
- **Ritmo:** voz con pausas ("...") a velocidad 0.95–1.0 y pausas extra entre frases con `silencios.mjs`. Ninguna escena < 2.5 s; textos completos visibles ≥ 1.5 s; la ficha ≥ 2.2 s; el clip real ≥ 4 s.
- **Transiciones:** splash de kéfir de 18–20 frames con easing suave; fundidos 10–12 frames; **sin flashes blancos** salvo en el gancho; nada < 8 frames.
- **Zooms:** suaves (máx. ×1.8, 0.9 s, ease-in-out); los textos de la etiqueta siempre desde el **PDF** (nítidos), nunca de la IA.
- **Imágenes:** una imagen IA distinta por escena; el hero principal **no se repite** más de una vez. Toda imagen cubre 1080×1920 (cover), sin bordes ni zonas borrosas.
- **Fotos reales:** completas (no recortadas), grade natural, degradado vino arriba/abajo. La botella recortada de fotos de celular **no funciona** junto a la IA.
- **Subtítulos:** pastilla del frutado, misma altura; ocultos en el gancho y la ficha; ninguno sobre la escena siguiente.
- **Paleta por producto:** fondo oscuro del color del sabor (vino `#22101A` en frutos del bosque) + rosa/blanco en títulos.
- **Silencios:** toda variante nueva debe registrarse en `src/datos/silencios.json` (correr `node scripts/silencios.mjs`) antes de mezclar; sin su entrada, `mezcla.mjs` falla con "silencios is not iterable" (necesita agregarla a `scripts/variantes.mjs` antes).
- **Toda foto cubre 1080×1920 siempre (cover):** con `CapasFoto` (fotos IA en capas 2.5D) la escala mínima se calcula en cada fotograma según zoom, paneo, `foco` y `dy`. Un paneo al lado de la foto se resuelve con el `foco` en el objeto o sacando solo la capa del producto (`xc`), nunca dejando una franja.
- **Titulares y tapas:** el texto nunca toca tapas ni cuellos de botella; se baja la foto entera (`dy`) o se limita el ancho de la frase (`ancho`). Un texto que se va y otro que entra en el mismo lugar no coinciden en el tiempo.
- **Olas de kéfir:** cubren la pantalla al 100 % ≤ 4 fotogramas (`ola: 'corta'`); sin flashes blancos fuera del gancho.
- **Contenido:** sin precios ni envíos. Los beneficios de salud están permitidos (decisión de Carlos, dic 2026), además de las frases de la etiqueta.

## 3. Checklist de recursos por video
1. PDF de la etiqueta (Canva, vector) → `assets/kefir/etiqueta/`.
2. Fotos reales: frente, espalda (para íconos), botella + shot. Clip sirviendo (editado en el iPhone, 5–6 s útiles).
3. Imágenes IA (ElevenLabs Seedream 5.5, 9:16, 2K, 2 generaciones, @image 1 = foto real de frente, @image 2 = Logo.png, texto completo de la etiqueta en el prompt): gancho (1–5), botella heroica, textura/uso, tema de la objeción, ficha de frente centrada, cierre con mitad superior vacía. Si el logo sale mal → prompt de **edición** con texto completo (funciona a la primera).
4. Voz Renata v4 (estab. 50 %, simil. 75 %, style 10 %, speed 0.95), música 0:45 (ElevenLabs Music), SFX reutilizables de `assets/sfx/`.

## 4. Flujo de trabajo (ahorra tokens) · método probado en `videos/natural-vaca-cabra/HISTORIAL.md`
0. Carpeta `videos/<producto>/` con `GUION.md`, `PROMPTS.md`, `PROMPT-CLAUDE-CODE.md` (copiar el del último video y cambiar rutas) y al final `HISTORIAL.md`.
1. Brief + guion con hooks (chat con Doc) → `GUION-<PRODUCTO>.md`.
2. Generar recursos en ElevenLabs y validarlos con Doc (Doc los guarda en la carpeta).
3. Claude Code: duplicar la composición plantilla con los datos del nuevo producto → **checkpoint** de 4–6 fotogramas → storyboard (sin analizarlo) + 720p → ajustes → render final + still + commit.
4. `ESTADO.md` actualizado → `/clear`.
5. Doc entrega los textos para redes (siempre, con hooks y hashtags).

## 5. Ramas
- `main` del repo = web. Videos en una **rama base de videos** con la plantilla; cada video nuevo en su propia rama (`feature/video-<producto>`) que sale de la base y se mergea al terminar.

## 6. Cómo crear un video nuevo (plantilla `VideoProducto`, rama `videos/base`)
La plantilla está en `remotion-kefir/src/VideoProducto.tsx` (escenas en `src/escenas/producto.tsx`). La estructura y las animaciones no se tocan: un video nuevo es **un archivo de datos** (`src/datos/productos/<producto>.ts`) + sus recursos. Ejemplo completo: `src/datos/productos/frutos-bosque.ts`. Todos los comandos, desde `video/remotion-kefir/` (Node 22).

1. **Rama:** `git checkout videos/base && git checkout -b feature/video-<producto>`.
2. **Recursos** en `video/assets/` (los mismos que la sección 3): `kefir/etiqueta/<etiqueta>.pdf` + íconos, `kefir/ia/` (gancho, botella heroica, textura, objeción, `…-ficha`, `…-cierre`), `kefir/fotos-<producto>/`, `kefir/clips/` (el `.mov` no se versiona), `sfx/voz-<producto>.mp3`, `sfx/musica-<producto>.mp3`.
3. **Preparación:** copiar `scripts/preparar-frutos-bosque.mjs` → `scripts/preparar-<producto>.mjs` y cambiar las rutas: tramo del clip (`-ss`/`-to`), fotos reales, imágenes IA y su carpeta en `public/img/<producto>/`, PDF y recorte del frente (`ZONAS`), y la música (inicio del groove y compases repetidos). Correr `node scripts/preparar-<producto>.mjs`.
4. **Música:** `node scripts/golpes.mjs public/audio/musica-<producto>.mp3 src/datos/golpes-<producto>.json --bpm=100:140` para ubicar los golpes; los cortes y la cuenta del gancho van en esos golpes.
5. **Voz:**
   - transcribir la voz original: `npx hyperframes transcribe ../assets/sfx/voz-<producto>.mp3 -e whisper -m medium -l es -d <carpeta temporal>` y copiar el `transcript.json` a `transcripts/voz-<producto>.whisper.json`;
   - en `scripts/espaciar-voz.mjs` cambiar `VOZ` y `FRASES` (palabra de cada frase, segundo aproximado de su silencio y pausa extra) y correrlo: deja `public/audio/voz-<producto>-espaciada.mp3` y `transcripts/voz-<producto>-espaciada.whisper.json`;
   - agregar el producto a `scripts/variantes.mjs` (`id` de la composición, `voz: 'voz-<producto>-espaciada'`, `still` con el segundo de la ficha) y sus correcciones a `scripts/captions.mjs` (palabras pegadas, el número de WhatsApp por grupos); correr `node scripts/captions.mjs` y `node scripts/silencios.mjs`.
6. **Datos:** copiar `src/datos/productos/frutos-bosque.ts` → `src/datos/productos/<producto>.ts` y cambiar, en este orden: `T` (tiempos anclados a la transcripción y a los golpes), `duracion` (voz + ~1.5 s hasta el golpe final), `voz`, `musica`, `captions` (el JSON del paso 5), `color`, `etiqueta`, los textos e imágenes de cada escena (`gancho` … `cierre`), las tarjetas del PDF (zonas `[u0, v0, u1, v1]`), la `ficha` (posiciones y `punto` de cada dato, medidos sobre la imagen) y `efectos`/`mezcla`. Registrarlo en `src/datos/productos/index.ts`.
7. **Composición:** en `src/Root.tsx`, copiar la línea de `KefirFrutosBosque` con el `id` nuevo y `propsDe('<producto>')`. En `package.json`, `prueba:<producto>` y `render:<producto>` (como los de frutos-bosque).
8. **Revisión:** `npx tsc --noEmit -p .` → checkpoint con `node scripts/tira.mjs <producto> <segundos…>` → `npm run storyboard <producto>` → `npm run prueba:<producto>` (720p) → ajustes → `npm run render:<producto>` (con y sin música + still de la ficha) → `ESTADO.md` → commit.

## 6b. Video con escenas propias (secuenciador `VideoEscenas`, desde natural vaca vs cabra)
Cuando el guion no sigue las 8 escenas de `VideoProducto`, el video se arma con **`remotion-kefir/src/VideoEscenas.tsx`**: un archivo de datos elige escenas de la biblioteca (`src/escenas/biblioteca/`, registro en `index.ts`) y les pasa sus props. Ejemplo completo: `src/datos/productos/natural-vaca-cabra.ts`. `VideoProducto` y sus videos no cambian.
1. **Rama y recursos:** como §6 pasos 1–2 (imágenes IA con prefijo del video en `assets/kefir/ia/`).
2. **Preparación:** copiar `scripts/preparar-natural-vaca-cabra.mjs` → `preparar-<video>.mjs`: imágenes IA a webp en `public/img/<video>/`, capas recortadas (Vision) si una escena las usa y la música editada (`TRAMOS`: golpe inicial, groove y compases repetidos hasta que el golpe final caiga tras la voz). `npm run preparar:<video>`.
3. **Música:** `node scripts/golpes.mjs public/audio/musica-<video>-edit.wav src/datos/golpes-<video>.json --bpm=100:125`; los cortes van en esos golpes, en la pausa antes de su frase.
4. **Voz:** transcribir (como §6 paso 5) a `transcripts/voz-<video>.whisper.json`; si alguna escena queda < 2.5 s, agregar su pausa en `VOCES` de `scripts/espaciar-voz.mjs` y correr `node scripts/espaciar-voz.mjs <video>`. Agregar el video a `scripts/variantes.mjs` (id, voz espaciada, `still`) y sus correcciones a `scripts/captions.mjs` (claves `texto@inicio` para corregir una sola aparición de una palabra repetida); `node scripts/captions.mjs` y `node scripts/silencios.mjs`.
5. **Datos:** `src/datos/productos/<video>.ts` con `T` (tiempos anclados a voz y golpes), `escenas` (`{id, tipo, inicio, transicion, color, props}`; transiciones de `Corte` o `leche` / `franja`), `sinSubtitulos`, `subtitulos` (color y tramos de color), `efectos` y `mezcla`. Registrarlo en `VIDEOS_ESCENAS` (`src/datos/productos/index.ts`).
6. **Composición y scripts:** en `src/Root.tsx`, una `<Composition>` con `component={VideoEscenas}` y `propsEscenas('<video>')`; en `package.json`, `preparar:`, `prueba:` y `render:<video>`.
7. **Opciones de la ola y del render:** `ola: 'corta'` (en la escena con `transicion: 'leche'`) limita la cobertura total a 2 fotogramas; `node scripts/render.mjs <video> --solo-musica` (`render:<video>`) omite la versión sin música.
8. **Escena que no existe:** componente parametrizable en `src/escenas/biblioteca/` (props de color, texto e imágenes; tiempo con `useT()`, tramo con `useTramo()`), registrado en `ESCENAS` y en el catálogo de §7. Toda partícula usa `random(semilla)` de Remotion (storyboard y render coinciden).
9. **Revisión:** igual que §6 paso 8 (`tira.mjs` → `npm run storyboard <video>` → prueba 720p → render).
- Tarjetas de etiqueta sin PDF: `TarjetaDeEtiqueta` compone el texto exacto de `ETIQUETAS-TRIALFERI.md`; cuando llegue el PDF, rasterizarlo en `preparar-<video>.mjs` y agregar `pdf: {tarjeta, etiqueta}` a la tarjeta en los datos (usa el recorte nítido con el mismo marcador).

## 7. Cómo escalar (videos constantes, menos tokens)
- **Una carpeta por video:** `video/videos/<producto>/` con `GUION.md` (escenas, voz, hooks) y `PROMPTS.md` (ElevenLabs). Para continuar un video solo se leen esos 2 archivos + `LEEME`.
- **Fuentes únicas, nunca copiar:** textos de etiquetas en `ETIQUETAS-TRIALFERI.md`; hooks en `HOOKS-TRIALFERI.md`; voz/música/efectos base en `PROMPTS-TRIALFERI.md` §6; SFX ya generados en `assets/sfx/` (revisar antes de pedir uno nuevo).
- **Biblioteca de escenas:** toda escena nueva se programa como componente reutilizable y parametrizable (colores, textos, imágenes por props) en `remotion-kefir/src/escenas/` y se registra para elegirla desde el archivo de datos del producto. Un video nuevo = archivo de datos que **combina** escenas existentes + recursos; solo se programa lo que no existe.
- **Catálogo de escenas** (actualizar al crear una): gancho cuenta 4·3·2·1 · botella heroica + zoom a etiqueta · tarjeta del PDF · ficha infografía · franjas por botella · servido animado (SVG) · cierre con número tecleándose · mapa de biotienda.
  - Biblioteca `VideoEscenas` (`src/escenas/biblioteca/`), fotos IA en capas (`CapasFoto`): `TitularFoto` (foto + frases clave, datos, beneficios grandes, rótulos con línea, sellos, tarjetas y efectos: rebalse, vaho, parpadeo, frutos) · `ConteoPasos` (cifra gigante + cuenta 1·2·3) · `VaivenShot` (botella que se agita, burbujas, zoom al vaso y contador) · `DiaNocheFotos` (dos fotos con barrido, sol→luna) · `BarraGradual` (recorte anclado a la esquina + escalones sin cifras) · `CierreLogo` (logo a la izquierda, titular, línea de luz, WhatsApp y número en una línea). Antes: `GanchoDuelo` (2 opciones con letras en rebote/snap + franjas) · `PalabraDetras` (palabra gigante detrás del producto + zoom a la etiqueta) · `SelectorTapa` (selector de muestras de color sobre vidrio oscuro + titular en dos tiempos + tarjeta + sticker) · `GrillaOrbita` (encabezado fijo + grilla de probióticos con estela y órbita alrededor de las botellas) · `MedidorEscena` (medidor de anillo) · `LineaProceso` (línea de luz; cada paso entra con su palabra; final con producto + check "LISTO") · `TablaComparativa` (botellas reales en la cabecera, bloque centrado; es la portada) · `ServidoDiaNoche` (servido + día → noche) · `FotoTarjetas` (tarjetas de vidrio 3D que se encienden con su palabra, color e ícono animado) · `SelloHeroe` · `CierreDuelo` (franjas → imagen de cierre + número tecleado + rebalse del vaso real).
  - Efectos por código (`src/componentes/efectos/`): `SplashLeche` · `TransicionLeche` / `TransicionFranja` · `GotasParallax` · `GotasTexto` · `Condensacion` · `Burbujas` · `Rebalse` (sobre el vaso real de una imagen: domo, chorritos finos y charquito). Componentes: `TextoCinetico`, `SelectorMuestras`, `MedidorAnillo`, `DiaNoche`, `TarjetasVidrio3D` (`ajuste`: fichas del ancho de su contenido), `TarjetaDeEtiqueta`, `NumeroTecleado`. De cómo tomar kéfir: `CapasFoto` (fondo + capa, parallax, `xc`, `dy`, cobertura automática) · `ParcheLogo` (logo real sobre el de una imagen IA) · `FraseClave` (frase en Anton sin máscara, resalta y late) · `NumeroGigante` + `InsigniaPaso` (cifra detrás del producto que se encoge a insignia) · `ContadorMedida` (0→N con barra) · `Rotulo` (cifra con línea a su producto) · `BloqueBeneficio` (ícono animado + titular) · `SelloCircular` · efectos `CaidaFrutos` y `Vaho`.
- **Nombres de imágenes IA:** prefijo por video (`fb-` frutos del bosque, `nv-` natural vaca/cabra, `como-` cómo tomar kéfir) en `assets/kefir/ia/`.
- **Claude Code:** un prompt por fase (escenas nuevas → datos del video → checkpoint → render) y `/clear` entre fases; `ESTADO.md` al día.
