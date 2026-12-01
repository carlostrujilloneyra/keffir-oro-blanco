# Guion de producción · Kéfir Frutos del bosque (vaca · tapa negra · 475 ml)

> Fuente de verdad para Claude Code. Concepto: **"Lee la etiqueta conmigo"**. La botella al centro y una **ficha que se arma** dato por dato. Si algo no está aquí, ver `VIDEO-FRUTOS-BOSQUE.md` y `CONTEXTO-VIDEOS-TRIALFERI.md`.
> Rama: `feature/video-frutos-bosque` · Proyecto: `video/remotion-kefir/` · Canales: TikTok y estados de WhatsApp.

## 0. Estructura final (render aprobado)
Composición `KefirFrutosBosque` en `remotion-kefir/` · **46.1 s** · salidas `out/kefir-frutos-bosque.mp4`, `out/kefir-frutos-bosque-sin-musica.mp4` y `out/frutos-bosque-ficha.png`. Detalle técnico, recursos y comandos en `remotion-kefir/ESTADO.md`. Las secciones siguientes son el guion de partida; donde difieren, manda esta.

| Tiempo | Voz | Imagen |
|---|---|---|
| 0–4.0 | ¿Cuatro frutos en una sola botella? | Cuenta 4·3·2·1 (número detrás de cada fruta, halo, golpe) → 4 juntas + "4 FRUTOS · 1 BOTELLA" |
| 4.0–9.0 | Mira la etiqueta de nuestro kéfir más pedido. Casi nadie la lee. | Botella heroica en parallax, zoom ×1.8 a "Alto en probióticos" con fundido al PDF, sello "EL MÁS PEDIDO", vuelta con "CASI NADIE LA LEE" + cinta "Lee la etiqueta" |
| 9.0–14.0 | Primero: es 100 % kéfir natural, no yogurt estilo kéfir. | Textura del vertido + "NO ES YOGURT" + tarjeta del PDF con marcador rosa |
| 14.0–20.0 | Segundo: el color es de la fruta: fresa, frambuesa, arándano y zarzamora. | 4 juntas + "EL COLOR ES DE LA FRUTA"; corte con fundido a cada fruta IA al nombrarla |
| 20.0–24.0 | Tercero: alto en probióticos vivos y bajo en lactosa. | Foto real de la espalda, zoom ×2.2 a los íconos y 3 tarjetas (probióticos en SVG propio) |
| 24.0–31.0 | Y sí, es dulce, pero con stevia y sin conservantes añadidos. | "CON STEVIA" + tarjeta del PDF y hojas → "SIN CONSERVANTES AÑADIDOS" + tarjeta del sello → ficha completa (27.5): botella al centro, "4 FRUTOS EN 1" y 4 datos con línea punteada (still) |
| 31.0–36.0 | Lo hacemos a mano, por lotes. Separa el tuyo. | Clip real del servido + "HECHO A MANO" / "Por lotes" → foto con el shot en "…el tuyo" |
| 36.0–46.1 | ¿Dudas o pedidos? Escríbenos al 941 462 492. Trialferi. Cuida tu salud con nosotros. | Cierre del frutado: logo, "¿DUDAS O PEDIDOS?", "Escríbenos por WhatsApp", número tecleándose; destello del logo en "TRIALFERI" y golpe final de la música |

- Voz `voz-frutos-bosque-v2` espaciada por frases; música extendida por compases hasta su golpe final; cortes en golpes; splash de kéfir (19 frames) en gancho → E2, E4 → E5 y ficha → E7.
- Subtítulos del frutado salvo en el gancho y la ficha completa. Sin flashes blancos fuera del gancho.
- Recursos nuevos: `ia/fb-botella-sola.png`, `fb-textura-vertido.png`, `fb-stevia.png`, `fb-ficha.png`, `fb-cierre.png`. Los clips de frente y espalda no se usaron (se veían opacos junto a las escenas IA).

## 1. Especificaciones
- 1080×1920, 30 fps, H.264 (crf 17, `-preset veryfast` en pruebas), AAC 192 kbps. Duración ≈ voz (35.7 s) + 2 s de cierre ≈ **38 s**.
- Composición nueva: **`KefirFrutosBosque`**. No tocar las composiciones existentes (natural, frutado, ecocultivo).
- Salidas: `out/kefir-frutos-bosque-720p.mp4` (prueba), `out/kefir-frutos-bosque.mp4` y `out/kefir-frutos-bosque-sin-musica.mp4` (finales) + still `out/frutos-bosque-ficha.png` (fotograma de la ficha completa, sirve de portada y para el estado de WhatsApp).
- Scripts npm nuevos: `prueba:frutos-bosque` y `render:frutos-bosque` (siguiendo el patrón de `scripts/render.mjs`).

## 2. Sistema visual
- **Fondo gráfico:** vino casi negro `#22101A` con un halo radial suave `#4A1830` detrás de la botella. Grano muy sutil (≤ 3 %), o ninguno si ensucia el color.
- **Acentos:** rosa kéfir `#F2A7C3`, fucsia etiqueta `#C2185B`, azul etiqueta `#7FA7BA`, blanco hueso `#FFF7F2`. Cada fruta en el gancho tiene su color a pantalla completa: zarzamora `#2B1030`, arándano `#1F2A55`, frambuesa `#B0123F`, fresa `#D7263D`.
- **Tipografías (ya en `public/fuentes`):** Anton para títulos y cifras gigantes; Poppins 600/700 para datos y subtítulos. Mayúsculas solo en el gancho y en las cifras.
- **Zona segura (solo texto):** 220 px arriba, 420 px abajo, 160 px a la derecha. El producto sí puede invadirla. Textos ≥ 34 px.
- **Subtítulos:** reutilizar `componentes/Subtitulos.tsx` con el estilo courier: palabra clave resaltada en caja rosa `#F2A7C3` con texto vino. Una línea, máx. 4–5 palabras por bloque, sobre la zona segura inferior.
- **Datos de la ficha:** chip de vidrio (fondo blanco 12 %, blur, borde 1 px blanco 25 %, radio 14 px) + línea punteada fina hacia la parte de la botella correspondiente + punto final. Entran con `sticker-pop`.
- **Escenas reales:** mismo ajuste de color en todos los clips y fotos: autocontraste 1 %, saturación +12 %, nitidez +30 %, temperatura levemente cálida. Viñeta vino `#22101A` al 35 % en los bordes, para que se vean parte del mismo mundo que las escenas gráficas.
- **Movimiento:** easing `EASE_SUAVE` / springs de `anim.ts`. Push-ins lentos (1.00 → 1.08 en 3 s); los zooms a la etiqueta son rápidos (0.35 s) con un `zoom-in`, y el pull-back dura 0.5 s. Nada de cortes secos sin sonido.

## 3. Recursos
| Recurso | Ruta | Uso |
|---|---|---|
| Etiqueta vector | `assets/kefir/etiqueta/etiqueta-frutos-bosque-vaca.pdf` | Zooms profundos (rasterizar a 600–900 dpi por zona) |
| Etiqueta PNG | `assets/kefir/etiqueta/etiqueta-frutos-bosque-vaca-600dpi.png` (3769×2875) | Recortes por zona |
| Íconos | `etiqueta/icono-bajo-lactosa.png`, `etiqueta/icono-superfrutos.png` | Stickers de beneficios |
| Ícono probióticos | Dibujar en **SVG propio** (racimo de círculos unidos, estilo metaball, gris `#222`) | El original trae marca de agua de Adobe Stock: **no usarlo** |
| Frutas IA | `assets/kefir/ia/fruta-4-zarzamora.png`, `fruta-3-arandano.png`, `fruta-2-frambuesa.png`, `fruta-1-fresa.png`, `frutas-4-juntas.png` (fondo `#22101A`) | Gancho y escena 4 (recortar cada fruta como capa) |
| Hero IA | `assets/kefir/ia/frutos-bosque-hero.png` | Respaldo de la escena 3 |
| Fotos reales | `assets/kefir/fotos-frutos-bosque/7820-frente.jpg` (o `7828-frente-cerca.jpg`), `7823-espalda-nitida.jpg`, `7838-frente-shot.jpg` | Botella recortada sin fondo (frente y espalda) y cierre. **No usar** 7836, 7834, 7821, 7817 |
| Clip frente | `assets/kefir/clips/clip-frente-acercamiento.mov` (32 s, 4K vertical) | Escena 2 |
| Clip espalda | `assets/kefir/clips/clip-espalda-acercamiento.mov` (43 s) | Escena 5 |
| Clip servido | `assets/kefir/clips/clip-sirviendo-shot.mov` (70 s, velocidad normal) | Escena 7: tomar el chorro cayendo al vaso, al 50 % con interpolación de cuadros |
| Logo | `remotion-kefir/public/img/trialferi-logo.png` | Cierre en esquina |
| Voz | `assets/sfx/voz-frutos-bosque.mp3` (35.7 s) | |
| Música | `assets/sfx/musica-frutos-bosque.mp3` (45 s; trae una pausa después del primer golpe) | |
| SFX nuevos | `assets/sfx/cuenta-golpe.mp3`, `zoom-in.mp3`, `sticker-pop.mp3`, `vaso-shot.mp3`, `teclado-rapido.mp3` | |
| SFX existentes | `splash`, `whip`, `pop`, `brillo-luz`, `vertido`, `impacto` | |

**Preparación (una sola vez, con caché):**
1. Clips: generar proxies 1080×1920 H.264 en `public/clips/`: solo los tramos útiles, rotación aplicada y ajuste de color ya horneado.
2. Botella sin fondo (frente y espalda): `rembg` (o equivalente local) → PNG con borde limpio y sombra de contacto suave aparte.
3. Frutas IA como capas: separar cada fruta del fondo `#22101A`.
4. Zonas de etiqueta: recortes del PDF a alta resolución para cada zoom (frase "no es yogurt", ingredientes, stevia, sello sin conservantes, bloque beneficios).

## 4. Escenas
Los tiempos son una guía. **El tiempo real lo manda la voz:** transcribir con Whisper (`scripts/captions.mjs`) y anclar el inicio de cada escena a su frase. Alinear golpes y cortes a los beats de la música (`scripts/golpes.mjs`).

### E1 · Gancho: cuenta 4·3·2·1 (0 – ~2.6 s)
- **Voz:** "¿Cuatro frutos en una sola botella?"
- **Imagen:** el **4** gigante (Anton, 900 px) + zarzamora a pantalla completa sobre su color → corte con golpe → **3** + arándano → **2** + frambuesa → **1** + fresa. Cada cambio con micro-zoom (1.0 → 1.06) y un flash blanco de 2 frames. Termina en `frutas-4-juntas.png` con el texto **"4 FRUTOS · 1 BOTELLA"** arriba.
- **Sonido:** `cuenta-golpe` ×4 (uno por número) + `splash` al aparecer las 4 juntas. La música entra fuerte en las 4 juntas. Si la pausa inicial de la música no calza, recortar o desplazar la música para que su groove arranque justo ahí.

### E2 · Curiosidad (~2.6 – 6 s)
- **Voz:** "Mira la etiqueta de nuestro kéfir más pedido. Casi nadie la lee."
- **Imagen:** clip real acercándose al frente (push-in natural del clip + 4 % digital). Texto arriba: **"Casi nadie la lee 👀"**, con el sello "EL MÁS PEDIDO" pequeño.
- **Sonido:** `whip` de entrada y `zoom-in` al final.

### E3 · Primero (~6 – 9.5 s)
- **Voz:** "Primero: es cien por ciento kéfir natural, no yogurt estilo kéfir."
- **Imagen:** número **"1"** en esquina. Zoom rápido a la frase **"(100% kéfir natural, no es yogurt estilo kéfir)"** (recorte del PDF), con un subrayado rosa que la recorre. Luego pull-back a la **botella recortada al centro** sobre el fondo vino, y se fija el **dato 1: "No es yogurt"** a la izquierda, con línea punteada hacia esa franja de la etiqueta.
- **Sonido:** `zoom-in`, luego `sticker-pop` al fijar el dato.

### E4 · Segundo (~9.5 – 15 s)
- **Voz:** "Segundo: el color es de la fruta: fresa, frambuesa, arándano y zarzamora."
- **Imagen:** número **"2"**. Las 4 frutas (capas) vuelan desde fuera de cuadro hacia la botella, una por cada fruta nombrada, sincronizadas con la voz. Zoom a **"Fresas, Frambuesas, Arándanos y Zarzamoras"** y vuelta a la botella. Se fija el **dato 2: "El color es de la fruta"** a la derecha.
- **Sonido:** `pop` ×4 (uno por fruta) + `sticker-pop` al fijar.

### E5 · Tercero (~15 – 20 s)
- **Voz:** "Tercero: alto en probióticos vivos y bajo en lactosa."
- **Imagen:** número **"3"**. Clip real de la espalda acercándose a **"Beneficios"**. Los 3 íconos **salen de la etiqueta como stickers**, uno debajo de otro, al beat: probióticos (SVG propio) · superfrutos · bajo en lactosa, cada uno con su texto. Luego vuelta a la botella recortada y se fija el **dato 3: "Alto en probióticos · bajo en lactosa"**.
- **Sonido:** `whip` de entrada, `sticker-pop` ×3, `sticker-pop` al fijar.

### E6 · Objeción + ficha completa (~20 – 25 s)
- **Voz:** "Y sí, es dulce, pero con stevia y sin conservantes añadidos."
- **Imagen:** zoom a **"Endulzado con Stevia"** y al sello **"Sin conservantes añadidos"**. Se fija el **dato 4: "Dulce con stevia · sin conservantes añadidos"**. Pull-back final: **ficha completa** durante 1.5 s, con la botella al centro, un **"4"** gigante arriba con "frutos en 1" y los 4 datos alrededor. Un barrido de luz recorre la botella.
- **Sonido:** `zoom-in`, `sticker-pop`, `brillo-luz` en la ficha completa.
- **Still:** exportar este fotograma como `out/frutos-bosque-ficha.png`.

### E7 · Hecho a mano (~25 – 29 s)
- **Voz:** "Lo hacemos a mano, por lotes. Separa el tuyo."
- **Imagen:** clip real sirviendo el shot con guantes. Usar el tramo del chorro cayendo al vaso, al 50 % de velocidad con interpolación de cuadros. Texto: **"Hecho a mano · por lotes"**.
- **Sonido:** `vertido` bajo el chorro y `vaso-shot` al apoyar el vaso.

### E8 · Cierre (~29 s – fin)
- **Voz:** "¿Dudas o pedidos? Escríbenos al nueve cuatro uno, cuatro seis dos, cuatro nueve dos. Trialferi. Cuida tu salud con nosotros."
- **Imagen:** foto `7838-frente-shot.jpg` con push-in lento y viñeta. Botón estilo WhatsApp en el que el número **941 462 492** se teclea dígito a dígito, sincronizado con la voz. En "Trialferi…" el **logo entra en la esquina superior izquierda** (dentro de la zona segura: x 64 px, y 240 px, ancho 200 px), con un destello. El logo queda fijo hasta el último fotograma. Mantener 1.5–2 s de cierre después de la voz.
- **Sonido:** `teclado-rapido` durante el número e `impacto` con el logo. La música termina en su golpe final.

## 5. Mezcla de audio
- Voz a -14 LUFS integrados, al frente y clara. Música a unos -24 dB bajo la voz (ducking con `scripts/mezcla.mjs`) y que suba a unos -16 dB en el gancho y en el cierre sin voz.
- SFX sin tapar palabras: si un efecto coincide con una sílaba clave, bajarlo 6 dB o moverlo ±2 frames.
- Recortar silencios iniciales de cada SFX.
- Versión **sin música** con la misma mezcla de voz y SFX.

## 6. Reglas de contenido (no negociables)
- Solo frases de la etiqueta. **Prohibido:** claims de curar o tratar, beta-caseína A2 (es del de cabra), cifras de probióticos, precios, envíos, "sin colorantes" (no confirmado).
- Los textos en pantalla salen del **PDF o del código**, nunca de una imagen de IA.

## 7. Control de calidad (antes del render final)
- [ ] Cada texto legible en 720p dentro de la zona segura.
- [ ] Ningún texto tapado por subtítulos ni por la interfaz de TikTok (derecha y abajo).
- [ ] Las 4 frutas, nunca 5. El ícono de probióticos es el SVG propio.
- [ ] Clips y fotos con el mismo color (sin escenas opacas al lado de otras brillantes).
- [ ] Cada escena empieza en su frase de la voz. Golpes al beat.
- [ ] Logo nítido en la esquina superior izquierda al final.
- [ ] Sin cortes secos sin sonido ni saltos de cuadro en el clip ralentizado.
