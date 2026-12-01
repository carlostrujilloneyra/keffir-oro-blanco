# Video · Kéfir Frutos del bosque (vaca, tapa negra, 475 ml)

> Brief del video nuevo (30 nov 2026). Complementa `CONTEXTO-VIDEOS-TRIALFERI.md`, `HOOKS-TRIALFERI.md` y `PROMPTS-TRIALFERI.md`.
> Rama: `feature/video-frutos-bosque` (sale de `feature/videos-ecocultivo`).

## Estructura FINAL (~33 s, 9:16) — "Lee la etiqueta conmigo" + ficha que se arma
Estética: escenas gráficas sobre fondo vino oscuro (#22101A); escenas reales (cocina, mesa de acero) como "prueba real", con viñeta vino suave en los bordes para unir ambos mundos. Botella recortada sin fondo (de `7820-frente.jpg` (o `7828-frente-cerca.jpg`) y `7823-espalda-nitida.jpg`; aplicar a todas las fotos y clips el mismo ajuste de color (autocontraste 1 %, saturación +12 %, nitidez +30 %). NO usar: 7836, 7834, 7821, 7817 (opacas o suaves)) para la ficha. Zooms profundos a la etiqueta sobre el PDF/PNG 600 dpi (nunca sobre la foto).

| # | Tiempo | Voz | Imagen | Recurso |
|---|---|---|---|---|
| 1 | 0–2.5 s | ¿Cuatro frutos... en una sola botella? | Cuenta 4·3·2·1: zarzamora → arándano → frambuesa → fresa, un golpe por fruta con su color a pantalla completa, cierra en las 4 juntas con salpicadura | `ia/fruta-*.png`, `ia/frutas-4-juntas.png`, `cuenta-golpe` ×4 + `splash` |
| 2 | 2.5–5.5 s | Mira lo que dice la etiqueta... casi nadie la lee | Clip real acercándose al frente; texto "Casi nadie la lee 👀" | `clips/clip-frente-acercamiento.mov`, `zoom-in` |
| 3 | 5.5–9 s | Primero: 100 % kéfir natural. No es yogurt estilo kéfir | Zoom a "(100% kéfir natural, no es yogurt estilo kéfir)" → pull-back a la botella recortada al centro (fondo vino) → se fija dato 1 con línea punteada | PDF 600 dpi, recorte frente, `whip` |
| 4 | 9–14 s | Segundo: el color rosado es de la fruta... fresa, frambuesa, arándano y zarzamora | Las 4 frutas recortadas vuelan hacia la botella; zoom a "Fresas, Frambuesas, Arándanos y Zarzamoras"; se fija dato 2 | frutas IA recortadas, PDF, `pop` ×4 |
| 5 | 14–19 s | Tercero: alto en probióticos vivos... microbiota... bajo en lactosa | Clip real de la espalda acercándose a "Beneficios" → salen los 3 íconos como stickers; se fija dato 3 | `clips/clip-espalda-acercamiento.mov`, íconos, `sticker-pop` ×3 |
| 6 | 19–23 s | Y sí, es dulce... stevia... sin conservantes añadidos | Zoom a "Endulzado con Stevia" y al sello "Sin conservantes añadidos"; se fija dato 4 → **ficha completa** 1.5 s (portada) | PDF, `brillo-luz` |
| 7 | 23–27 s | Lo hacemos a mano, por lotes... separa el tuyo | Clip real sirviendo el shot con guantes (cámara lenta) | `clips/clip-sirviendo-shot.mov`, `vertido`, `vaso-shot` |
| 8 | 27–33 s | Comenta "bosque"... nueve cuatro uno... | Foto frente + shot; número de WhatsApp tecleándose; chip "Comenta BOSQUE" | `fotos-frutos-bosque/7838-frente-shot.jpg`, `teclado-rapido`, `impacto` final |

Ficha (datos fijados alrededor de la botella, máx. 6 palabras): **4** frutos en 1 (arriba, gigante) · `No es yogurt` · `El color es de la fruta` · `Alto en probióticos · bajo en lactosa` · `Dulce con stevia · sin conservantes añadidos`.
Subtítulos: estilo courier (palabra clave resaltada en caja), dentro de la zona segura.

## Reglas de contenido (solo lo que dice la etiqueta)
Permitido: Alto en probióticos · Rico en probióticos vivos · Fortalece tu microbiota · Contribuye a una digestión equilibrada · Bajo en lactosa · Antioxidantes (antocianinas y vitamina C) · Mezcla de superfrutos · 100% kéfir natural, no es yogurt estilo kéfir · 100% artesanal · Sin conservantes añadidos · Endulzado con stevia · Leche de vaca de establo pasteurizada en ollas de acero quirúrgico · Fresas, frambuesas, arándanos y zarzamoras.
Prohibido: claims de curar o tratar, beta-caseína A2 (es del de cabra), cifras de probióticos, precios, envíos.

## Recursos
- Etiqueta: `video/assets/kefir/etiqueta/etiqueta-frutos-bosque-vaca.pdf` (vector, Canva) y `...-600dpi.png` (3769×2875). Fotos e íconos internos en baja resolución: no pasar de zoom medio sobre ellos.
- Íconos sin fondo: `etiqueta/icono-bajo-lactosa.png`, `etiqueta/icono-superfrutos.png`.
- Ícono de probióticos: la imagen trae marca de agua de **Adobe Stock** → no usarla. Dibujar uno propio en SVG (racimo de círculos unidos, estilo metaball) en el mismo gris #222.
- Hero y bowl IA ya aprobados: `ia/frutos-bosque-hero.png`, `ia/frutado-bowl.png` (etiqueta correcta de vaca).
- Frutas IA ✅: `ia/fruta-4-zarzamora.png`, `fruta-3-arandano.png`, `fruta-2-frambuesa.png`, `fruta-1-fresa.png`, `frutas-4-juntas.png`.
- Fotos reales ✅: `assets/kefir/fotos-frutos-bosque/` (15 fotos; mejores: `7820-frente`, `7828-frente-cerca`, `7823-espalda-nitida`, `7838-frente-shot`).
- Clips reales: `assets/kefir/clips/clip-frente-acercamiento.mov` (IMG_7829), `clip-espalda-acercamiento.mov` (IMG_7832), `clip-sirviendo-shot.mov` (IMG_7835 o su versión en cámara lenta).
- Pendiente: voz, música, SFX nuevos.

---

## ElevenLabs

### 1. Imágenes de frutas (Seedream 5.5 · 9:16 · 2K · 2 generaciones · sin adjuntar botella)
Guardar en `video/assets/kefir/ia/`.

Plantilla (cambiar solo la línea FRUTA):
```
Fotografía publicitaria premium de producto, formato vertical 9:16, alta resolución.
FRUTA: una sola zarzamora fresca, grande, jugosa y brillante, con pequeñas gotas de agua.
ESCENA: La fruta flotando en el centro del cuadro, ligeramente girada, en caída congelada en el aire. Alrededor, unas pocas gotas de kéfir rosado cremoso suspendidas en el aire. Enfoque muy nítido en la fruta, profundidad de campo suave.
LUZ: Luz de estudio lateral suave que resalta la textura y el brillo de la fruta, con un borde de luz detrás.
FONDO: Vino muy oscuro, casi negro (#22101A), liso, sin textura, sin objetos. Sin texto, sin letras, sin logos.
```
| Archivo | Línea FRUTA |
|---|---|
| `fruta-4-zarzamora.png` | `una sola zarzamora fresca, grande, jugosa y brillante, con pequeñas gotas de agua.` |
| `fruta-3-arandano.png` | `un solo arándano fresco, grande, con su capa natural azulada y pequeñas gotas de agua.` |
| `fruta-2-frambuesa.png` | `una sola frambuesa fresca, grande, roja intensa, con pequeñas gotas de agua.` |
| `fruta-1-fresa.png` | `una sola fresa fresca, grande, roja brillante con sus hojas verdes y pequeñas gotas de agua.` |

`frutas-4-juntas.png`:
```
Fotografía publicitaria premium de producto, formato vertical 9:16, alta resolución.
FRUTAS: exactamente cuatro frutas frescas: una fresa, una frambuesa, un arándano y una zarzamora, grandes, jugosas y brillantes, con pequeñas gotas de agua.
ESCENA: Las cuatro frutas cayendo juntas en el aire en el centro del cuadro, en caída congelada, con una salpicadura de kéfir rosado cremoso debajo de ellas. Enfoque muy nítido.
LUZ: Luz de estudio lateral suave, borde de luz detrás.
FONDO: Vino muy oscuro, casi negro (#22101A), liso. El TERCIO SUPERIOR vacío y oscuro para poner texto. Sin texto, sin letras, sin logos.
```
Revisar: una sola fruta por imagen, sin texto inventado, mismo fondo.

Opcional (Crear vídeo sobre `frutas-4-juntas.png`, 5 s) → `frutas-4-loop.mp4`:
`Las cuatro frutas caen lentamente en cámara lenta y salpican el kéfir rosado; cámara fija, fondo oscuro sin cambios.`

### 2. Voz · `voz-frutos-bosque.mp3` (Renata, v4) — FINAL (≈39 s)
Estabilidad 50 % · similitud 75 % · style 10 % · speed 1.05 · speaker boost ON.
```
[entusiasmada] ¿Cuatro frutos en una sola botella?

[intrigada] Mira la etiqueta de nuestro kéfir más pedido. Casi nadie la lee.

[segura] Primero: es cien por ciento kéfir natural, no yogurt estilo kéfir.

[cálida] Segundo: el color es de la fruta: fresa, frambuesa, arándano y zarzamora.

[entusiasmada] Tercero: alto en probióticos vivos y bajo en lactosa.

[sonriendo] Y sí, es dulce, pero con stevia y sin conservantes añadidos.

[cálida] Lo hacemos a mano, por lotes. Separa el tuyo.

[cálida] ¿Dudas o pedidos? Escríbenos al nueve cuatro uno, cuatro seis dos, cuatro nueve dos.

[sonriendo] Trialferi. Cuida tu salud con nosotros.
```
Duración real ≈39 s → video ≈41 s (1.5 s de cierre con logo). Los tiempos de la tabla de estructura se reescalan a la voz transcrita con Whisper (cada escena empieza con su frase).
Ficha (texto en pantalla): **4** frutos en 1 · `No es yogurt` · `El color es de la fruta` · `Alto en probióticos · bajo en lactosa` · `Dulce con stevia · sin conservantes añadidos`. Stickers de beneficios: Rico en probióticos vivos · Mezcla de superfrutos · Bajo en lactosa (+ "Fortalece tu microbiota" escrito). Cierre: número tecleándose + logo TRIALFERI con destello e `impacto`.

### 3. Música · `musica-frutos-bosque.mp3` (duración 0:45)
```
Punchy modern pop instrumental for a premium fruit drink product video on TikTok. 120 BPM, bright and juicy, tight punchy kick, crisp claps, deep sub bass, plucky synth and marimba hooks, short percussive hits on every bar for fast kinetic typography cuts. Starts with four strong single hits for a countdown, then a fun groove that builds slightly. Clean, polished, energetic but sits low under a voice-over. No vocals, no lyrics, no big drops. Clean ending with a final hit. 45 seconds.
```
Si queda muy cargada: cambiar `Punchy` por `Light` y quitar `deep sub bass`.

### 4. Efectos nuevos (Sound Effects) → `video/assets/sfx/`
- `cuenta-golpe.mp3` (≈0.6 s): `Deep punchy countdown hit, short cinematic thump with a bright click on top, tight, no reverb tail`
- `sticker-pop.mp3` (≈0.4 s): `Playful soft sticker pop, quick bubbly UI pop with tiny sparkle, clean`
- `teclado-rapido.mp3` (≈2 s): `Fast soft smartphone keyboard typing, light taps, clean and close, no music`
- `zoom-in.mp3` (≈0.8 s): `Quick camera zoom-in swoosh, smooth air rush rising, modern and clean`
- `vaso-shot.mp3` (≈1 s): `Small glass shot cup set down gently on a wooden table, soft clink`

Ya existen y se reutilizan: `impacto`, `riser`, `whip`, `brillo-luz`, `pop`, `splash`, `vertido`, `destape`.
