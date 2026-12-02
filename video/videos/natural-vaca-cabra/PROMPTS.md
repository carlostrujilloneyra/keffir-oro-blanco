# Prompts ElevenLabs · Kéfir natural vaca vs cabra 1 L ("¿Tapa negra o tapa dorada?")

> Método de frutos del bosque (`PROMPTS-TRIALFERI.md` §6). Todo es nuevo: no se reusa ninguna imagen del video natural anterior.
> Guardar imágenes en `assets/kefir/ia/`, audio en `assets/sfx/`. Doc valida cada imagen antes de usarla.

## 0. Referencias para adjuntar
- **@image 1 = VACA 1 L** foto real de frente (tapa negra). Si no tienes una nueva: `remotion-kefir/public/img/vaca-1l.png`.
- **@image 2 = CABRA 1 L** foto real de frente (tapa dorada). Si no tienes una nueva: `remotion-kefir/public/img/cabra-1l.png`.
- **@image 3 = `Logo.png`**.
- Seedream 5.5 · 9:16 · 2K · 2 generaciones. Si el logo o los textos salen mal → prompt de edición (§3).

> **Actualización (1 dic):** desde la imagen 5, las referencias de botella son las imágenes ya aprobadas `assets/kefir/ia/nv-franja-vaca.png` (@image 1) y `nv-franja-cabra.png` (@image 2) + `Logo.png` (@image 3), porque sus etiquetas salieron perfectas. Los textos de etiqueta incluyen "SABOR" / "Natural" (ver `ETIQUETAS-TRIALFERI.md`). Los prompts 5–12 completos se entregaron en el chat con estos cambios. Superficie: piedra en 5 (heroica); **mesa de acero inoxidable** en 6 (tabla), 8 (hecho a mano) y 9 (cierre), porque el kéfir se elabora en mesas de acero.

## 1. Bloque de etiqueta (pegar donde dice [ETIQUETAS])
> Revisar contra el PDF de Canva antes de generar; si algo difiere, manda el PDF.
```
TEXTOS DE LA ETIQUETA (exactos, letra por letra, no inventes ni cambies palabras):
Botella de VACA (tapa NEGRA, @image 1), de arriba hacia abajo:
"KÉFIR" / "de leche de vaca" / [logo de @image 3] / "Alto en probióticos" / "(100% kéfir natural, no es yogurt estilo kéfir)" / "100% ARTESANAL" / "SIN CONSERVANTES AÑADIDOS" / "Ingredientes: Leche de vaca de establo pasteurizada en ollas de acero quirúrgico" / "0% azúcar añadida" / "Conservar refrigerado en todo momento" / "| Cont. 1 Litro |"
Botella de CABRA (tapa DORADA, @image 2), de arriba hacia abajo:
"KÉFIR" / "de leche de cabra" / [logo de @image 3] / "Alto en probióticos" / "(100% kéfir natural, no es yogurt estilo kéfir)" / "100% ARTESANAL" / "SIN CONSERVANTES AÑADIDOS" / "Ingredientes: Leche de cabra de libre pastoreo tratada en ollas de acero quirúrgico" / "0% azúcar añadida" / "Conservar refrigerado en todo momento" / "| Cont. 1 Litro |"
El logo de cada etiqueta es una copia EXACTA y nítida de @image 3: arriba "TRIALFERI", abajo "CUIDA TU SALUD CON NOSOTROS", con los dos personajes al centro.
Cada etiqueta va impresa y pegada sobre el vidrio, adaptada a la curva de la botella, con la luz de la escena. No mezcles las etiquetas: la de vaca SOLO en la botella de tapa negra, la de cabra SOLO en la de tapa dorada. Tipografía nítida, alta definición.
```

## 2. Imágenes
### Base (inicio de todos los prompts con botella)
```
Fotografía publicitaria premium para un video vertical de TikTok. Formato vertical 9:16, alta resolución.
REFERENCIAS: @image 1 = botella real de kéfir de leche de VACA, 1 litro, TAPA NEGRA. @image 2 = botella real de kéfir de leche de CABRA, 1 litro, TAPA DORADA. @image 3 = logo. Copia EXACTAMENTE cada botella, su tapa, su etiqueta, colores, distribución y proporciones.
[ETIQUETAS]
```
Con una sola botella, adjuntar solo esa referencia y el logo, y borrar la otra del texto.

### 2.1 `nv-tapa-negra.png` · gancho (adjuntar vaca + logo)
```
[BASE con solo la botella de VACA]
ESCENA: Primer plano macro de la TAPA NEGRA y el cuello de la botella, ligeramente desde abajo, la tapa ocupa el centro del cuadro. Gotas de condensación frías sobre el vidrio y la tapa. Unas gotas de kéfir blanco cremoso congeladas en el aire alrededor. Se ve el borde superior de la etiqueta.
LUZ: Luz de estudio lateral fría, borde de luz azul detrás que dibuja el contorno de la tapa.
FONDO: Azul tinta casi negro (#0B1626), liso, con un halo suave. Sin texto adicional, sin otros logos.
```
### 2.2 `nv-tapa-dorada.png` · gancho (adjuntar cabra + logo)
```
[BASE con solo la botella de CABRA]
ESCENA: Primer plano macro de la TAPA DORADA y el cuello de la botella, mismo ángulo y encuadre que una toma de producto clásica: la tapa al centro del cuadro, brillo metálico dorado intenso. Gotas de condensación sobre el vidrio y la tapa. Unas gotas de kéfir blanco cremoso congeladas en el aire alrededor. Se ve el borde superior de la etiqueta.
LUZ: Luz de estudio lateral cálida, borde de luz dorada detrás que hace brillar la tapa.
FONDO: Marrón dorado muy oscuro, casi negro (#2A1E0A), liso, con un halo dorado suave. Sin texto adicional, sin otros logos.
```
### 2.3 `nv-franja-vaca.png` y 2.4 `nv-franja-cabra.png` · franjas del gancho y cierre (una botella cada una, MISMO prompt)
```
[BASE con una sola botella: VACA (tapa negra) o CABRA (tapa dorada)]
ESCENA: La botella sola, de pie, perfectamente de frente y centrada, con la etiqueta mirando a la cámara y legible. Encuadre fijo: la tapa a la altura del 35 % del cuadro y la base apoyada al 88 %, sobre una superficie de piedra oscura pulida con un reflejo suave. Una ola de kéfir blanco cremoso gira alrededor de la base con gotas congeladas en el aire. Gotas de condensación en el vidrio.
LUZ: Luz de estudio lateral, con borde de luz detrás.
FONDO: [VACA: azul tinta #0B1626 · CABRA: marrón dorado oscuro #2A1E0A], liso, con un halo suave detrás de la botella. El TERCIO SUPERIOR vacío y oscuro. Sin texto adicional, sin otros logos.
```
### 2.5 `nv-botellas-juntas.png` · "KÉFIR" gigante detrás (adjuntar las 3)
```
[BASE completa]
ESCENA: Las dos botellas GRANDES y heroicas, vistas ligeramente desde abajo, de pie sobre una losa de piedra oscura: la de VACA (tapa negra) a la izquierda y la de CABRA (tapa dorada) a la derecha, separadas por un pequeño espacio, con las etiquetas mirando a la cámara y legibles. Las tapas llegan a la altura del 28 % del cuadro. En la base, un splash de kéfir blanco cremoso en forma de corona con gotas congeladas en el aire.
LUZ: Luz de estudio lateral; borde de luz fría en la botella de vaca y borde de luz dorada en la de cabra.
FONDO: Azul tinta #0B1626 que pasa a marrón dorado oscuro #2A1E0A hacia la derecha, liso y limpio (detrás de las botellas irá una palabra gigante). El tercio superior vacío. Sin texto adicional, sin otros logos.
```
### 2.6 `nv-tabla.png` · tabla comparativa / portada (adjuntar las 3)
```
[BASE completa]
ESCENA: Las dos botellas juntas, de frente y centradas, en la MITAD SUPERIOR del cuadro (tapas al 12 %, bases al 50 %): vaca (tapa negra) a la izquierda, cabra (tapa dorada) a la derecha, etiquetas legibles. Apoyadas en una repisa de piedra oscura con reflejo suave. La MITAD INFERIOR completamente vacía, oscura y lisa (ahí irá una tabla).
LUZ: Luz de estudio frontal suave con borde de luz detrás.
FONDO: Azul tinta #0B1626, liso, halo suave detrás de las botellas. Sin texto adicional, sin otros logos.
```
### 2.7 `nv-desayuno.png` · desayuno (adjuntar las 3)
```
[BASE completa]
ESCENA: En los dos tercios inferiores, un bowl de cerámica oscura con kéfir blanco cremoso, granola dorada, rodajas de plátano, fresas y arándanos; una cuchara sirviendo un hilo de kéfir que cae al bowl. Detrás, ligeramente desenfocadas pero reconocibles, las dos botellas: vaca (tapa negra) a la izquierda y cabra (tapa dorada) a la derecha. Algunos copos de granola y gotas de kéfir congelados en el aire.
LUZ: Luz cálida de mañana, lateral, con borde de luz.
FONDO: Azul tinta #0B1626, liso. El TERCIO SUPERIOR vacío para texto. Sin texto adicional, sin otros logos.
```
### 2.8 `nv-hecho-a-mano.png` · "Lo hacemos a mano, por lotes" (adjuntar las 3)
```
[BASE completa]
ESCENA: Las dos botellas de pie en primer plano sobre una mesa de acero inoxidable limpia (vaca tapa negra a la izquierda, cabra tapa dorada a la derecha), etiquetas legibles. Detrás, desenfocadas, ollas grandes de acero quirúrgico brillante con un poco de vapor suave. Ambiente de cocina artesanal limpia.
LUZ: Luz cálida lateral, reflejos suaves en el acero.
FONDO: Oscuro y cálido, el TERCIO SUPERIOR vacío para texto. Sin personas, sin texto adicional, sin otros logos.
```
### 2.9 `nv-cierre.png` · cierre (adjuntar las 3)
```
[BASE completa]
ESCENA: Las dos botellas juntas en la MITAD INFERIOR del cuadro (vaca tapa negra a la izquierda, cabra tapa dorada a la derecha), de frente, etiquetas legibles, con un vaso de shot de vidrio grueso lleno de kéfir blanco entre ambas. Una ola suave de kéfir en la base.
LUZ: Luz de estudio lateral con borde de luz.
FONDO: Azul tinta #0B1626 liso. La MITAD SUPERIOR completamente vacía y oscura (ahí irá el logo y el número). Sin texto adicional, sin otros logos.
```
### Sin botella (no adjuntar nada)
**2.10 `nv-vaca-leche.png` · escena "tapa negra = vaca"**
```
Fotografía publicitaria premium de producto, formato vertical 9:16, alta resolución.
ESCENA: Un chorro de leche fresca blanca cae dentro de un balde de acero inoxidable y forma una corona de salpicadura congelada en el aire, con gotas nítidas. Unas briznas de heno dorado flotan alrededor, separadas de la leche. Enfoque muy nítido, profundidad de campo suave.
LUZ: Luz de estudio lateral fría, borde de luz azul detrás.
FONDO: Azul tinta casi negro (#0B1626), liso, sin objetos. El TERCIO SUPERIOR vacío. Sin texto, sin letras, sin logos.
```
**2.11 `nv-cabra-pastoreo.png` · escena "tapa dorada = cabra"**
```
Fotografía publicitaria cinematográfica, formato vertical 9:16, alta resolución.
ESCENA: Cerros andinos verdes con pasto alto al atardecer; en la mitad inferior, dos o tres cabras pastando libres en primer plano medio, nítidas, con anatomía real. Polvo y polen suspendidos en el aire iluminados por el sol bajo.
LUZ: Hora dorada, contraluz cálido que dibuja el contorno de las cabras.
COLOR: Tonos dorados y ámbar, sombras marrón oscuro (#2A1E0A). El TERCIO SUPERIOR con cielo oscuro y limpio para texto. Sin personas, sin texto, sin letras, sin logos.
```
**2.12 `nv-textura-burbujas.png` · escena de lactosa / fermentación**
```
Fotografía macro publicitaria, formato vertical 9:16, alta resolución.
ESCENA: Macro de kéfir blanco cremoso y espeso girando en remolino dentro de un vaso de vidrio, con pequeñas burbujas finas de fermentación subiendo y brillando. Textura sedosa, gotas en el borde del vaso. Enfoque muy nítido, profundidad de campo suave.
LUZ: Luz de estudio lateral con borde de luz azul fría.
FONDO: Azul tinta casi negro (#0B1626), liso. El TERCIO SUPERIOR vacío. Sin texto, sin letras, sin logos.
```

## 3. Edición para corregir logo o textos (2 generaciones)
@image 1 = imagen elegida, @image 2 = foto real de la botella que falla (vaca o cabra), @image 3 = `Logo.png`.
```
Edita @image 1. Mantén EXACTAMENTE todo igual: composición, encuadre, ángulo, las botellas, las tapas (negra = vaca, dorada = cabra), el kéfir, las gotas, la superficie, la luz y el fondo. No muevas, no agregues ni quites nada.
ÚNICO CAMBIO: corrige la etiqueta de la botella con tapa [NEGRA / DORADA] para que sea idéntica a @image 2 y se lea perfecta, letra por letra, impresa sobre la etiqueta, adaptada a la curva de la botella y con la misma luz de la escena.
LOGO: copia EXACTA y nítida de @image 3, mismo tamaño y posición.
[ETIQUETAS]
Alta definición, tipografía nítida, como una fotografía de producto real.
```

## 4. Voz · `voz-natural-vaca-cabra.mp3`
Renata v4 · estabilidad 50 % · similitud 75 % · style 10 % · speed 0.95 · speaker boost ON.
```
¿Tapa negra... o tapa dorada?
Parecen iguales... pero no lo son. Mira la etiqueta... casi nadie la lee.
Primero: la tapa negra es kéfir de leche de vaca... de establo.
Segundo: la tapa dorada es de leche de cabra... de libre pastoreo. Y el de cabra, además... se digiere más fácil.
Tercero: los dos son cien por ciento kéfir natural... vivo, alto en probióticos... que fortalecen tu microbiota.
Y son bajos en lactosa... porque la fermentación hace el trabajo.
Sin azúcar añadida, sin conservantes... pasteurizados por nosotros en ollas de acero quirúrgico.
¿Primera vez? Un shot de treinta mililitros en ayunas... y otro en la noche.
Con granola, cereales o frutas... se vuelve tu desayuno favorito.
Lo hacemos a mano, por lotes... separa el tuyo hoy.
Comenta: ¿negra o dorada? Y pídelo al nueve cuatro uno... cuatro seis dos... cuatro nueve dos.
Trialferi... cuida tu salud con nosotros.
```

## 5. Música · `musica-natural-vaca-cabra.mp3` (duración 1:05)
```
Modern organic house instrumental for a premium natural dairy product video on TikTok. 112 BPM, warm and elegant, deep round kick, soft shaker and crisp finger snaps, warm sub bass, plucked nylon guitar and soft Rhodes piano hooks, short percussive hits at the start of every bar for kinetic typography cuts. Starts with two strong single hits with a short silence after each one, then a smooth confident groove that builds slightly in the second half. Polished and premium, sits low under a voice-over. No vocals, no lyrics, no big drops. Clean ending with a final hit. 65 seconds.
```

## 6. Efectos nuevos (influencia ~70 %, 4 opciones)
- `rebote` 0.8 s: `Single heavy rubbery bounce of a big bold word landing on a floor, one deep thump followed by two quick smaller bounces, playful modern motion graphics sound, dry, no reverb, no background noise, no music`
- `snap-brillo` 1 s: `Sharp finger snap instantly followed by a short bright golden metallic shimmer, elegant and premium, starts instantly, dry, no background noise, no music`
- `wipe-franja` 0.7 s: `Fast smooth vertical wipe whoosh, a panel sliding across the screen, airy and clean, modern UI transition, no reverb, no background noise, no music`
- `burbujas-vivas` 2.5 s: `Tiny soft fizzy bubbles rising and popping in a creamy drink, gentle lively fermentation sound, close and intimate, clean, no background noise, no music`
- `trazo-luz` 2 s: `Glowing light line drawing across the screen, smooth electric hum that rises in pitch with a soft sparkle trail, futuristic but warm, clean, no background noise, no music`
- `check` 0.6 s: `Single satisfying success confirmation chime, two quick bright ascending notes with a soft pop, clean modern app UI sound, dry, no background noise, no music`
- `tic-reloj` 2 s: `Fast mechanical clock ticking accelerating like a time-lapse, crisp small ticks, ending with one soft bell ding, clean, no background noise, no music`
- `tarjeta-vidrio` 0.6 s: `Soft glassy card sliding into place, smooth swish with a tiny crystal clink at the end, premium UI sound, dry, no background noise, no music`
- `destape-botella` 1 s: `Plastic screw cap twisted open on a cold glass bottle, quick soft twist and a light pop, close microphone, no voices, no background noise, no music`
- `vertido-kefir` 2 s: `Thick creamy kefir poured slowly from a glass bottle into a small shot glass, smooth glugging liquid sound, close, no voices, no background noise, no music`
Se reusan: `cuenta-golpe`, `zoom-in`, `sticker-pop`, `vaso-shot`, `teclado-rapido`, `splash`, `whip`, `brillo-luz`, `impacto`.
