# Video "Cómo tomar kéfir" · TRIALFERI (guion + recursos + prompts)

> Estado (14 dic 2026): **video base terminado** (rama `feature/video-como-tomar-kefir`, 54.7 s); decisiones y lecciones en `HISTORIAL.md`. Pendientes: las 2 variantes de tienda (EcoCultivo y VerdeRaíz, §7).
> Ruta en el repo: `video/videos/como-tomar-kefir/GUION.md` (copia de trabajo en Contextos para CLAUDE). Leer junto con: `PATRON-VIDEOS-TRIALFERI.md`, `HOOKS-TRIALFERI.md`, `PROMPTS-TRIALFERI.md` (sección 6) y `TEXTOS-REDES-TRIALFERI.md`.

## 1. Concepto
- **Ángulo:** tutorial práctico para quien nunca ha tomado kéfir. Distinto al video "vaca vs cabra" (que habla de tapas y diferencias): aquí solo **cómo tomarlo, paso a paso**.
- **Producto en cámara:** kéfir natural de vaca (tapa negra, 1 L) como protagonista. Se puede nombrar la cabra al pasar, sin protagonismo.
- **Duración objetivo:** 42–48 s · 1080×1920 · 30 fps.
- **Hook recomendado (patrón giro + pregunta):** **"¿PRIMERA VEZ CON KÉFIR?"** (resaltar **KÉFIR**) + voz: "No empieces con un vaso entero."
- Hooks alternativos: "TU PRIMER KÉFIR, EN 3 PASOS" · "¿CÓMO SE TOMA EL **KÉFIR**?" · "NO LO TOMES COMO **YOGURT**".
- Contenido: solo frases de la etiqueta y modo de consumo de la etiqueta (shot de 30 ml en ayunas y otro en la noche, aumentar poco a poco, con frutas, cereales o frutos secos; agitar despacio; frío, cerrado y lejos de la luz). Sin precios ni envíos. Urgencia real: "por lotes".

## 2. Voz (ElevenLabs · Renata v4 · estab. 50 % · simil. 75 % · style 10 % · speed 0.95 · speaker boost) → `assets/sfx/voz-como-tomar-kefir.mp3`
> v2 (13 dic 2026): frases tomadas de la etiqueta real (Modo de consumo + Recomendaciones). Sin "cucharas soperas" ni "licuado" (no están en la etiqueta).
```
[intrigada] ¿Primera vez con kéfir? [seria] No empieces con un vaso entero.

[cálida] Hazlo en tres pasos.

[cálida] Uno: mueve o agita la botella despacio, de un lado a otro... si ves burbujas, es señal de que está vivo. Y sirve un shot de treinta mililitros.

[entusiasmada] Dos: tómalo en la mañana, en ayunas... y otro en la noche.

[cálida] Tres: aumenta poco a poco... según tu tolerancia.

[sonriendo] ¿Quieres variar? Combínalo con frutas, cereales o frutos secos.

[cálida] Y guárdalo frío... bien cerrado y lejos de la luz. Es rico en probióticos vivos... y bajo en lactosa.

[entusiasmada] Lo tienes en dos tamaños: un litro... y cuatrocientos setenta y cinco mililitros.

[cálida] Como lo hacemos por lotes, separa el tuyo hoy. [sonriendo] ¿Dudas o pedidos? Escríbenos al nueve cuatro uno... cuatro seis dos... cuatro nueve dos.

[cálida, sonriendo] Trialferi... cuida tu salud con nosotros.
```
La frase "Como lo hacemos por lotes, separa el tuyo hoy." es el punto de corte para las variantes de tienda (ver sección 7).

## 3. Escenas (tiempos aproximados, se ajustan a la voz con Whisper)
| s | Bloque | Qué se ve | Recurso |
|---|---|---|---|
| 0–3 | Gancho | Vaso grande rebalsando + "¿PRIMERA VEZ CON **KÉFIR**?" a pantalla completa, golpe al beat; "No empieces con un vaso entero" entra antes del s 3. Sin subtítulos | `como-gancho-vaso-lleno.png` |
| 3–6 | Promesa | "3 PASOS" con golpes 1 · 2 · 3 sobre la botella heroica | `como-cierre.png` (botella + shot + derrame) |
| 6–16 | Paso 1 | Botella en vaivén (agitar) + burbujas animadas + "SEÑAL DE QUE ESTÁ **VIVO**" → shot con contador 0→30 ML | `como-shot-30ml.png` + sfx agitar-botella, burbujas, vaso-shot |
| 16–23 | Paso 2 | Transición sol→luna: "EN LA MAÑANA, **EN AYUNAS**" y "**Y OTRO** EN LA NOCHE" | `como-manana.png`, `como-noche.png` + ambientes |
| 23–28 | Paso 3 | "AUMENTA **POCO A POCO**" + "SEGÚN TU TOLERANCIA": barra que crece, sin cifras | `primera-vez.webp` |
| 28–34 | Variar | Chips "FRUTAS · CEREALES · FRUTOS SECOS" con dos imágenes | `natural-bowl.png` + `como-combinar.png` |
| 34–40 | Cuidado | "GUÁRDALO **FRÍO**" + "ENTRE 0 °C Y 4 °C" + "CERRADO Y LEJOS DE LA LUZ" + cintas negras "RICO EN PROBIÓTICOS VIVOS" y "BAJO EN LACTOSA" | `como-refri.png` |
| 40–43 | Presentaciones | Botella de 1 L y de 475 ml juntas + texto "1 L · 475 ML" (entra cuando la voz dice "dos tamaños") | `como-presentaciones.png` |
| 43–fin | Cierre | Logo grande, "¿DUDAS O PEDIDOS?", número 941 462 492 tecleándose (sfx teclado-rapido); voz "Trialferi… cuida tu salud con nosotros" | `como-cierre.png` |

### 3b. Números grandes y textos que venden (obligatorio)
- **Números gigantes 1 · 2 · 3:** en la promesa, "3 PASOS" con la cuenta 1 · 2 · 3 al beat (sfx `cuenta-golpe`). Luego, al iniciar cada paso, su número entra GIGANTE (Anton, ~600 px, color de acento) con golpe y rebote cuando la voz dice "Uno", "Dos", "Tres", y en ~0.6 s se encoge a una insignia fija en la esquina superior izquierda mientras dura el paso. Mismo componente para los 3 (reutilizable).
- **Textos en pantalla (máx. 7 palabras, una palabra clave resaltada), siempre en sincronía con la voz:**
  - Gancho: "¿PRIMERA VEZ CON **KÉFIR**?" → golpe seco: "NO EMPIECES CON UN **VASO ENTERO**" (giro, patrón HOOKS).
  - Promesa: "**3** PASOS" (cuenta 1 · 2 · 3).
  - Paso 1: "MUEVE O AGITA **DESPACIO**" → curiosidad: "¿BURBUJAS? ESTÁ **VIVO**" → "1 SHOT · **30 ML**" (contador 0→30).
  - Paso 2: "EN LA MAÑANA, **EN AYUNAS**" → "Y OTRO **EN LA NOCHE**".
  - Paso 3: "AUMENTA **POCO A POCO**" → "SEGÚN TU **TOLERANCIA**".
  - Variar: "FRUTAS · CEREALES · **FRUTOS SECOS**".
  - Cuidado: "GUÁRDALO **FRÍO**" + "ENTRE 0 °C Y 4 °C" + cintas "RICO EN PROBIÓTICOS VIVOS" / "BAJO EN LACTOSA".
  - Dos tamaños: "**1 L** · **475 ML**".
  - Urgencia real: "HECHO **POR LOTES**" → "SEPARA **EL TUYO** HOY".
  - Cierre: "¿DUDAS O PEDIDOS?" + 941 462 492 tecleándose.
- Prohibido inventar cifras o escasez; solo frases de la etiqueta y de la voz.

### 3c. Movimiento y calidad (Remotion)
- Usar SIEMPRE las imágenes IA del 13 dic (como-*.png); `botella-vaca-1l.png` (foto real, fondo transparente) es solo respaldo si un recorte sale mal.
- 2.5D: recortar la botella de la propia imagen (Vision) para separar capas (fondo / botella / vaso) y dar parallax: el fondo se mueve más lento que la botella.
- Por escena: gancho push-in + Rebalse + golpe; promesa push-in a la botella; paso 1 vaivén de la botella recortada de como-shot-30ml (pivote en la base) + burbujas + paneo al shot con contador 0→30; paso 2 cruce mañana→noche con arco sol→luna y cambio de temperatura de luz; paso 3 barra por escalones sobre push-out lento; variar frutos secos y arándanos en parallax cayendo; cuidado parpadeo de luz de refri al "abrir" + vaho; dos tamaños slide lateral de 475 ml a 1 L + push-in; cierre zoom suave hacia abajo para dejar espacio al número.
- Transiciones: splash de kéfir 18–20 frames, barridos de luz (brillo-luz) y match cuts entre botellas; zooms máx. ×1.8 con ease-in-out; nada estático.

## 4. Imágenes nuevas (ElevenLabs · Seedream 5.5 · 9:16 · 2K · 2 generaciones)
Referencias: **@image 1** = foto real nítida de la botella natural de vaca 1 L (de frente, etiqueta final de ElevenLabs), **@image 2** = `Logo.png`. Guardar en `assets/kefir/ia/`. Cada prompt = BLOQUE BASE + ESCENA + FONDO (los prompts completos están en el chat del 13 dic; aquí van por partes).

**BLOQUE BASE v3 (texto del frente real de la etiqueta final de ElevenLabs; verificado con la foto 13 dic):**
```
Fotografía publicitaria premium para un video vertical de TikTok. Formato vertical 9:16, alta resolución.

REFERENCIAS:
- @image 1: la botella real (kéfir de leche de vaca natural, 1 litro, tapa negra). Copia EXACTAMENTE la botella, la tapa negra, la etiqueta, sus colores (azul brillante, blanco y negro, con salpicaduras de leche blancas), su distribución y sus proporciones.
- @image 2: el logo circular. El logo de la etiqueta debe ser una copia EXACTA y nítida de @image 2: arriba "TRIALFERI", abajo "CUIDA TU SALUD CON NOSOTROS", con los dos personajes al centro. Sin deformar ninguna letra.

TEXTOS DE LA ETIQUETA FRONTAL, de arriba hacia abajo (exactos, letra por letra, no inventes ni cambies palabras):
"KÉFIR"
"de leche de vaca"
[logo de @image 2]
"Alto en probióticos" (cinta negra con letras blancas)
"(100% kéfir natural, no es yogurt estilo kéfir)"
[ícono de vaca] | "100% ARTESANAL" | [ícono de hoja] "SIN CONSERVANTES AÑADIDOS"
"SABOR" / "Natural"
En la franja negra inferior: "Ingredientes:" / "Leche de vaca de establo pasteurizada en ollas de acero quirúrgico 0% azúcar añadida" / "Conservar refrigerado en todo momento" / "| Cont. 1 Litro |"
La etiqueta va impresa y pegada sobre el vidrio, adaptada a la curva de la botella, con la luz de la escena. Tipografía nítida, alta definición. Sin texto adicional fuera de la etiqueta, sin otros logos.
```
**1 · `como-gancho-vaso-lleno.png`**
```
ESCENA: En los DOS TERCIOS INFERIORES, a la derecha la botella de pie con la etiqueta mirando a la cámara y legible. A su izquierda, un vaso alto de vidrio transparente, grande, lleno hasta el borde de kéfir blanco cremoso que REBALSA y cae en gruesas gotas cremosas. Gotas de condensación en el vidrio. Luz de estudio lateral.
FONDO: Azul noche muy oscuro (#0B1626), liso, con un halo suave. El TERCIO SUPERIOR completamente vacío y oscuro para poner texto.
```
**2 · `como-shot-30ml.png`**
```
ESCENA: En los DOS TERCIOS INFERIORES, la botella de pie a la derecha con la etiqueta legible. A su izquierda, un vasito de shot de vidrio grueso y pequeño (se ve MUY pequeño comparado con la botella), lleno de kéfir blanco cremoso hasta cerca del borde, con pequeñas burbujas finas en la superficie y una gota cremosa resbalando por un costado. Luz de estudio lateral cálida, gotas de condensación en la botella.
FONDO: Azul noche muy oscuro (#0B1626), liso, con un halo suave. TERCIO SUPERIOR vacío y oscuro para texto.
```
**3 · `como-manana.png`**
```
ESCENA: En los DOS TERCIOS INFERIORES, una cocina al amanecer vista de cerca: sobre una encimera de mármol oscuro, la botella de pie con la etiqueta legible y a su lado un vasito de shot con kéfir. Detrás, una ventana desenfocada con luz dorada de amanecer que entra de lado y hace brillar el vidrio. Atmósfera tranquila de mañana.
FONDO: Interior oscuro azul amanecer (#0B1626) con luz cálida lateral; la parte alta desenfocada y oscura. TERCIO SUPERIOR vacío y oscuro para texto.
```
**4 · `como-noche.png`**
```
ESCENA: En los DOS TERCIOS INFERIORES, una mesa de noche de madera oscura: la botella de pie con la etiqueta legible y un vasito de shot con kéfir. A un lado, una lámpara pequeña de luz cálida y tenue que ilumina el vidrio. Ambiente tranquilo de noche.
FONDO: Azul noche casi negro (#0B1626), liso, con un suave destello de luna borroso. TERCIO SUPERIOR vacío y oscuro para texto.
```
**5 · `como-combinar.png`** (reemplaza a como-licuado)
```
ESCENA: En los DOS TERCIOS INFERIORES, a la izquierda un vaso ancho de vidrio con kéfir blanco cremoso, coronado con fresas en rodajas, arándanos, almendras y nueces partidas. Alrededor, algunas almendras, nueces y arándanos caen en el aire, en caída congelada. A la derecha, la botella de pie con la etiqueta legible. Anatomía real de las frutas y los frutos secos, sin deformaciones. Luz cálida de mañana.
FONDO: Azul noche muy oscuro (#0B1626), liso. TERCIO SUPERIOR vacío y oscuro para texto.
```
**6 · `como-cierre.png`** (mitad superior vacía para logo y número)
```
ESCENA: En la MITAD INFERIOR, la botella de pie a la izquierda con la etiqueta legible y, a su derecha, un vasito de shot lleno de kéfir con una gota cremosa. Una ola baja de kéfir blanco gira alrededor de la base con gotas congeladas. Luz de estudio lateral con borde de luz detrás.
FONDO: Azul noche muy oscuro (#0B1626), liso, con un halo suave. La MITAD SUPERIOR completamente vacía y oscura, sin objetos ni salpicaduras.
```
**7 · `como-refri.png`** (recomendada para la escena Cuidado)
```
ESCENA: En los DOS TERCIOS INFERIORES, el interior de un refrigerador limpio con luz fría azulada: la botella de pie en un estante de vidrio, con la etiqueta legible y gotas de condensación. El resto del estante vacío y desenfocado. Un leve vaho frío alrededor de la botella.
FONDO: Interior oscuro azul frío (#0B1626) con la luz del refrigerador desde arriba. TERCIO SUPERIOR vacío y oscuro para texto.
```
**Si no existe `natural-bowl.png`:**
```
ESCENA: En los DOS TERCIOS INFERIORES, un bowl de cerámica crema con kéfir blanco cremoso, cubierto con cereales dorados y frutas frescas (fresas en rodajas, arándanos y plátano), visto en un ángulo de 45 grados. A su derecha, la botella de pie con la etiqueta legible. Algunos cereales y arándanos caen en el aire sobre el bowl. Luz cálida de mañana.
FONDO: Azul noche muy oscuro (#0B1626), liso. TERCIO SUPERIOR vacío y oscuro para texto.
```
**Ya existen (reutilizar):** `natural-vaca-hero.png`, `primera-vez.webp`, `leche-splash.webp`.
**Si la etiqueta sale distorsionada:** prompt de edición 6.2 de `PROMPTS-TRIALFERI.md` con el BLOQUE BASE v2 (@image 1 = imagen elegida, @image 2 = Logo.png).


> Lección (13 dic): cada edición IA vuelve a "tirar los dados" con los textos pequeños de la etiqueta (logo, SABOR, SIN CONSERVANTES, franja negra). Base aprobada para editar las demás: `como-shot-30ml.png`. Errores pequeños del logo se corrigen por código en Claude Code, no con más generaciones.

## 5. Sonido (ElevenLabs · Sound Effects, influencia ~70 %, 4 opciones)
**Reutilizar de `assets/sfx/`:** `cuenta-golpe`, `zoom-in`, `sticker-pop`, `vaso-shot`, `woosh`, `brillo-luz`, `impacto`, `riser`, `burbujas`, `splash`, `vertido`, `teclado-rapido`.
**Nuevos:**
- `agitar-botella.mp3` (1 s): `A glass bottle with thick liquid inside being gently shaken twice, soft liquid sloshing, close microphone, quiet room, no voices, no background noise, no music`
- `ambiente-manana.mp3` (3 s): `Soft peaceful morning ambience, a few gentle birds chirping far away and a light warm kitchen air, calm, no voices, no music`
- `ambiente-noche.mp3` (3 s): `Calm night ambience, soft crickets and a quiet room tone, peaceful, no voices, no music`
**Música:** reutilizar `musica-kefir.mp3` recortada a ~49 s. Opcional nueva (ElevenLabs Music, 0:45):
```
Calm friendly acoustic pop instrumental for a how-to video of a natural food brand on social media. 100 BPM, light ukulele and acoustic guitar, soft claps, warm gentle bass, subtle marimba accents. Warm, clear and reassuring, with light accents on every bar for edit points. No vocals, no lyrics, no drops, sits low under a voice-over. Smooth intro and clean ending. 45 seconds.
```

## 6. Claude Code (Warp · `~/Desktop/keffir-oro-blanco`) · 3 fases (método de `videos/natural-vaca-cabra/PROMPT-CLAUDE-CODE.md`)
Antes de la fase 1: voz, imágenes y SFX guardados en `video/assets/...`, `git checkout -b feature/video-como-tomar-kefir videos/base`, `/clear`, `/model opus`, `/effort medium`. Entre fases: `/clear`. Desde la fase 2: `/model sonnet`.

### Fase 1 · Opus · hasta el storyboard
```
Rama: feature/video-como-tomar-kefir (ya creada desde videos/base). Trabaja en video/remotion-kefir/.

LEE SOLO ESTO (no explores el repo): video/LEEME-VIDEOS-TRIALFERI.md → video/PATRON-VIDEOS-TRIALFERI.md (§2 reglas, §6 cómo crear un video, §7 cómo escalar) → video/videos/como-tomar-kefir/GUION.md (fuente de verdad del video) → video/ETIQUETAS-TRIALFERI.md → video/remotion-kefir/ESTADO.md. Si algo no está ahí, pregúntame antes de inventar.

OBJETIVO: video KefirComoTomar (1080×1920, 30 fps, ≈49 s) siguiendo el GUION (§2 voz, §3 escenas, §3b números y textos). Recursos listos: imágenes assets/kefir/ia/como-*.png (8: gancho-vaso-lleno, shot-30ml, manana, noche, combinar, refri, presentaciones, cierre) más las existentes natural-vaca-hero.png, natural-bowl.png y assets/kefir/primera-vez.webp; voz assets/sfx/voz-como-tomar-kefir.mp3 (con emociones: NO agregar pausas extra salvo que una escena quede < 2.5 s); música assets/sfx/musica-kefir.mp3 recortada a ≈49 s; SFX existentes (burbujas, burbujas-vivas, vaso-shot, teclado-rapido, cuenta-golpe, zoom-in, sticker-pop, woosh, brillo-luz, impacto, riser, splash, vertido) y nuevos (agitar-botella, ambiente-manana, ambiente-noche). Las tarjetas de etiqueta, si hacen falta, se componen con el texto de ETIQUETAS-TRIALFERI.md.

REGLAS:
- Reutiliza antes de crear, con el secuenciador VideoEscenas y la biblioteca (PATRON §7). Evalúa: efecto Rebalse sobre el vaso de como-gancho-vaso-lleno (gancho), LineaProceso (los 3 pasos), ServidoDiaNoche (paso 2: mañana y noche), efecto Burbujas ("señal de que está vivo"), FotoTarjetas (frutas · cereales · frutos secos), CierreDuelo + NumeroTecleado (cierre). Si una no encaja sin cambiar su comportamiento, crea una nueva como componente reutilizable y parametrizable (props de color, texto, imágenes) y regístrala. No modifiques escenas ni composiciones de otros videos.
- Logo y textos pequeños de la etiqueta en las imágenes IA (como-*.png): si salen con errores (p. ej. "NOSOROS" en como-shot-30ml.png), NO regeneres; pega encima el logo real video/assets/trialferi-logo.png (círculo, misma posición y escala, con la luz de la escena) y, si hace falta, un recorte limpio de la etiqueta. Hazlo como capa reutilizable en el componente de imagen, no editando los PNG.
- Números y textos: sigue GUION §3b al pie de la letra. Los números 1 · 2 · 3 de cada paso entran GIGANTES (Anton, golpe + rebote, sfx cuenta-golpe) cuando la voz dice "Uno/Dos/Tres" y luego se encogen a insignia en la esquina; hazlo como componente reutilizable de la biblioteca. Textos máx. 7 palabras con una palabra clave resaltada.
- Escenas nuevas probables: contador de ML 0→30 y barra "poco a poco" (sin cifras).
- Un video = archivo de datos src/datos/productos/como-tomar-kefir.ts (modelo: natural-vaca-cabra.ts) con tiempos T anclados a la voz y a los golpes de la música.
- Reglas del PATRON: todo entra cuando la voz lo nombra, botellas sin fundido, texto ≥ 38 px, partículas deterministas con random(seed), al menos una capa animada por código por escena (ninguna imagen IA queda estática), ninguna escena < 2.5 s, subtítulos ocultos en el gancho. Sin precios ni envíos.
- Registra la variante en src/datos/silencios.json ANTES de mezclar (si no, mezcla.mjs falla).
- Buenas prácticas: TypeScript estricto, componentes pequeños, nombres en español como el resto del proyecto, sin código muerto, comentarios solo si aportan. Nada de dependencias nuevas.
- Muestra tu progreso como checklist y márcalo conforme avances.

FLUJO:
1. Plan breve (archivos a crear/modificar y componentes nuevos) y espera mi OK.
2. Implementa: preparar-como-tomar-kefir.mjs → golpes de la música → transcripción de la voz (Whisper, espaciar-voz, captions, silencios) → datos → componentes nuevos → composición y scripts npm (prueba:/render:como-tomar-kefir).
3. `npx tsc --noEmit -p .` y luego `npm run storyboard como-tomar-kefir` solo de gancho, paso 1 y cierre (6 fotogramas). DETENTE y muéstrame la ruta (no lo analices tú). No renderices video hasta que lo apruebe.
```

### Fase 2 · Sonnet · después de aprobar el storyboard
```
Storyboard aprobado [+ ajustes: …]. Aplica los ajustes, corre `npm run prueba:como-tomar-kefir` (720p) y detente para que lo revise. Si ffmpeg se cuelga más de 3 min en la mezcla, detenlo, ejecútalo solo con límite de tiempo y convierte la voz a PCM 44.1 kHz. No analices fotogramas de más ni leas logs completos: solo dame ruta, duración y LUFS.
```

### Fase 3 · Sonnet · después de aprobar la prueba
```
Prueba aprobada [+ ajustes: …]. Render final con música (sin versión sin música) + still de portada ("¿PRIMERA VEZ CON KÉFIR?" con la botella grande), actualiza ESTADO.md, el catálogo de escenas de PATRON §7, el LEEME y videos/como-tomar-kefir/HISTORIAL.md, y haz commit en la rama. Los renders de out/ no se versionan. Solo dame rutas, duración y LUFS.
```

## 7. Variantes de tienda (se hacen después de aprobar el video base)
Mismo video hasta "…separa el tuyo hoy." + mapa "cómo llegar" + cierre de la tienda (método de `VARIANTE-ECOCULTIVO.md` en `videos/natural-vaca-cabra/`).
**Truco de voz:** pegar como primera línea "[cálida] Como lo hacemos por lotes, separa el tuyo hoy." al generar el final, y recortar esa frase (fade de 5 ms, margen de 0.05 s). Guardar la voz original intacta y la anterior con `-v1`.

**EcoCultivo** → `voz-como-tomar-kefir-final-ecocultivo.mp3` (datos en `src/datos/tiendas/ecocultivo.ts`, escenas `MapaTienda` + `CierreTienda`):
```
[cálida] Como lo hacemos por lotes, separa el tuyo hoy.

[intrigada] ¿Y dónde lo encuentras?
[entusiasmada] Aquí mismo, en la Bio Tienda EcoCultivo...
[segura] Mercado San Felipe, en Surquillo... calle El Carmen, número once cincuenta y nueve... tienda quinientos setenta y siete.
[animada] Cuéntanos: ¿cómo lo tomas tú? [segura] Y escríbenos al nueve cinco cero... uno siete dos... siete tres dos.
[cálida, sonriendo] Bio Tienda EcoCultivo... te cuida.
```
Datos: Bio Tienda EcoCultivo · Mercado San Felipe, Ca. El Carmen 1159, Tienda 577 – Surquillo · WhatsApp 950 172 732.

**VerdeRaíz** → `voz-como-tomar-kefir-final-verderaiz.mp3` (crear `src/datos/tiendas/verde-raiz.ts` y la ruta del mapa; pedir logo en alta; paleta verde `#183026`, menta `#8FD19E`, crema `#FBF4EC`, miel `#F2B705`; logos en `assets/stores/verde-raiz-*.png`):
```
[cálida] Como lo hacemos por lotes, separa el tuyo hoy.

[intrigada] ¿Y dónde lo encuentras?
[entusiasmada] Aquí mismo, en la Biotienda VerdeRaíz...
[segura] Centro comercial Unicachi, en Comas... tienda setenta y siete.
[animada] Cuéntanos: ¿cómo lo tomas tú? [segura] Y escríbenos al nueve cuatro dos... cuatro seis nueve... cuatro cinco tres.
[cálida, sonriendo] Biotienda VerdeRaíz... te cuida.
```
Datos: Biotienda VerdeRaíz · C.C. Unicachi, Tienda 77 – Comas · WhatsApp 942 469 453 · @bioverderaiz. **Pendiente:** confirmar la ruta/calles reales del mapa y cómo se pronuncia "Unicachi" antes de generar la voz.
Reglas de variantes: el video lo publica la tienda ("escríbenos"), cierra promocionando a la tienda (no a TRIALFERI), sin versión sin música. Para cambios solo de voz/texto: tomar 2–6 fotogramas, no comparar el video completo.

## 8. Textos para redes (borrador; confirmar al terminar el video)
**TikTok / Instagram**
```
¿Primera vez con kéfir? No empieces con un vaso entero 👀

Así se toma, en 3 pasos:
1️⃣ Mueve o agita despacio y sirve un shot de 30 ml
2️⃣ Tómalo en la mañana, en ayunas, y otro en la noche
3️⃣ Aumenta poco a poco, según tu tolerancia
✨ Para variar: con frutas, cereales o frutos secos

100% kéfir natural, no es yogurt estilo kéfir. Alto en probióticos vivos y bajo en lactosa.
Hecho a mano, por lotes, en Lima. Separa el tuyo 🙌
📲 ¿Dudas o pedidos? WhatsApp 941 462 492

👇 ¿Cómo lo tomas tú: en ayunas o en la noche?
```
- TikTok (máx. 5): `#comotomarkefir #kefirnatural #kefirperu #kefirlima #probioticos`
- Instagram: `#comotomarkefir #kefirnatural #kefirperu #kefirlima #kefirartesanal #kefirdeleche #probioticos #microbiotaintestinal #comidasaludable #desayunosaludable #productosnaturales #limaperu #hechoamano`
- Portada: "¿PRIMERA VEZ CON KÉFIR?" con la botella grande. Comentario fijado: "¿Ayunas o noche? Cuéntanos cómo lo tomas tú 👇 Pedidos: WhatsApp 941 462 492".
- Estado de WhatsApp: "👀 ¿Primera vez con kéfir? Empieza con un shot de 30 ml en ayunas y otro en la noche. Hecho a mano, por lotes. ¿Quieres probarlo? Escríbeme 👉 y separa el tuyo."
- Estados de tienda: usar la plantilla de `TEXTOS-REDES-TRIALFERI.md` → Biotiendas, con el hook del video.

## 9. Pendientes de este video
1. Generar voz, 7 imágenes nuevas (incluye como-refri) y 3 SFX en ElevenLabs; validar con Doc.
2. ✅ `natural-bowl.png` ya existe en el repo (rama `videos/base`). Verificado 13 dic.
3. Claude Code en 3 fases (sección 6): storyboard → 720p → final.
4. Variantes EcoCultivo y VerdeRaíz (sección 7).
5. Entregar textos de redes al terminar (sección 8, ajustados).
