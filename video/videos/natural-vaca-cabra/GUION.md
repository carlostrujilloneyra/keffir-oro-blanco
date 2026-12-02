# Guion de producción · Kéfir natural vaca vs cabra ("¿Tapa negra o tapa dorada?")

> Borrador v2 (1 dic 2026) · Plantilla `VideoProducto` + escenas nuevas de motion · Rama: `feature/video-natural-vaca-cabra` desde `videos/base`.
> Concepto: **"Parecen iguales… la tapa te dice cuál es"**. Duelo amistoso vaca vs cabra que termina en tabla comparativa y en "comenta cuál eliges".
> Producto: kéfir natural **1 L** (vaca = tapa negra, cabra = tapa dorada). ~60 s. Canales: TikTok, Reels, estados de WhatsApp.
> Claims de salud permitidos (decisión de Carlos). Sin precios ni cifras inventadas.

## 1. Hooks
| # | Texto en pantalla | Voz (s 0) |
|---|---|---|
| ⭐ A | ¿TAPA **NEGRA** O TAPA **DORADA**? | "¿Tapa negra... o tapa dorada?" |
| B | ¿VACA O **CABRA**? | "¿Vaca... o cabra? ¿Cuál es el tuyo?" |
| C | PARECEN IGUALES… **NO LO SON** | "Parecen iguales... pero no lo son." |
| D | ¿NUNCA PROBASTE **KÉFIR DE CABRA**? | "Si nunca probaste kéfir de cabra, mira esto." |
Recomendado **A** (+ C como segunda frase).

## 2. Voz (Renata v4 · speed 0.95 · pausas extra con `espaciar-voz.mjs`)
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
Comenta: ¿negra o dorada? Y pídelo al 941 462 492.
Trialferi... cuida tu salud con nosotros.
```
~140 palabras → ≈ 58–62 s.

## 3. Escenas y motion (cada una con una animación distinta)
| # | Tiempo | Voz | Imagen y animación | Referencia |
|---|---|---|---|---|
| 1 Gancho | 0–3.5 | ¿Tapa negra… o tapa dorada? | Golpe 1: tapa negra IA a pantalla completa + "NEGRA" cae y **rebota** (Anton). Golpe 2: tapa dorada IA + "DORADA" entra con **snap** y barrido de brillo dorado. Golpe 3–4: **2 franjas verticales** (negra y dorada) con su botella cada una, como las del frutado + "¿CUÁL ES EL TUYO?" | Kinetic type "BOUNCE/SNAP" (ref. motionlovee) + `Franjas` |
| 2 Curiosidad | 3.5–9 | Parecen iguales… no lo son. Mira la etiqueta… | Palabra gigante "**KÉFIR**" detrás de las dos botellas; las botellas tapan parte de las letras (profundidad), push-in lento → zoom ×1.8 a "de leche de vaca / de cabra", match cut al PDF + "CASI NADIE LA LEE" | "ULTRA" detrás del reloj (ref. madebyeveren) |
| 3 Vaca | 9–14 | La tapa negra es de leche de vaca, de establo. | La franja negra se **expande** a pantalla completa (wipe). IA establo. Selector de 2 muestras de color abajo (negra activa). "TAPA NEGRA = **VACA**" + tarjeta PDF (marcador en "de establo") | Muestras "One loop. Three terrains" |
| 4 Cabra | 14–21 | La tapa dorada es de cabra, de libre pastoreo… se digiere más fácil. | El selector salta a la **dorada** y todo el color pasa a dorado. IA pastoreo (luz de tarde). "TAPA DORADA = **CABRA**" → sticker "SE DIGIERE **MÁS FÁCIL**" | Mismo selector |
| 5 Probióticos | 21–28 | Los dos: 100 % kéfir natural, vivo, alto en probióticos… microbiota. | **Grilla de puntos** sobre fondo tinta; los "probióticos" (racimos SVG propios) se mueven y encienden los puntos a su paso dejando estela; luego se ordenan en **órbita** alrededor de la botella. "PROBIÓTICOS **VIVOS**" + "Fortalecen tu microbiota" | Grilla con estela + círculo de órbita (ref. motionlovee) |
| 6 Lactosa | 28–32 | Bajos en lactosa… la fermentación hace el trabajo. | Medidor circular (anillo) que **baja** mientras burbujas de fermentación suben; "BAJO EN **LACTOSA**". Sin cifras | Anillos del reloj (ref. madebyeveren) |
| 7 Proceso | 32–37 | Sin azúcar añadida, sin conservantes… ollas de acero quirúrgico. | **Línea de luz** que viaja: ícono establo + ícono cabra → olla de acero → botella → check verde "LISTO". Chips "0 % AZÚCAR AÑADIDA" y "SIN CONSERVANTES" se encienden al paso | Línea amarilla "Tu paquete está en camino" (ref. itskeo5) |
| 8 Tabla (still) | 37–41 | (sigue la frase) | **Tabla comparativa** vaca vs cabra, filas que entran una a una: Leche (establo / libre pastoreo) · Tapa (negra / dorada) · Probióticos vivos ✓✓ · Bajo en lactosa ✓✓ · 0 % azúcar añadida ✓✓ · Digestión (– / **más fácil**). Botellas arriba. Es la portada y el estado de WhatsApp | "Pick your limit" (ref. madebyeveren) |
| 9 Primera vez | 41–47 | ¿Primera vez? Un shot de 30 ml en ayunas… y otro en la noche. | **Servido animado** (como el natural anterior, `Servido.tsx`, sin video real): la botella se destapa, sirve el shot, contador **0 → 30 ML**. El fondo pasa de **día a noche** (sol → luna, reloj que avanza) en "en la noche" | Día → noche (ref. dlcourier) |
| 10 Desayuno | 47–51 | Con granola, cereales o frutas… | IA bowl/vasos + 3 **tarjetas de vidrio en 3D** apiladas que se despliegan: Granola · Cereales · Frutas | Tarjetas de vidrio 3D (ref. wave_sneakers) |
| 11 Hecho a mano | 51–54 | Lo hacemos a mano, por lotes… separa el tuyo hoy. | Botellas heroicas + sello giratorio "HECHO A MANO · POR LOTES" + barrido de luz | Sello del frutado |
| 12 Cierre | 54–fin | Comenta: ¿negra o dorada? Pídelo al 941 462 492. Trialferi… | Fondo tinta arriba + **franjas negra y dorada** abajo con las botellas (como el cierre del frutado). "¿NEGRA O DORADA? **COMENTA**" + número tecleándose en Anton; destello del logo en "Trialferi" | Cierre del frutado |

Transiciones: splash de leche en gancho → 2 y tabla → 9; wipe de franja en 2 → 3; cambio de color en 3 → 4; whip en 7 → 8. Cortes en golpes de la música.

## 4. Sistema visual
- Fondo tinta `#0B1626` / tono `noche`. Vaca: negro tapa `#121212` con acento azul `#8AD2FF`. Cabra: tono nuevo **`dorado`** (luz `#E8C377`, base `#B98A2F`, sombra `#4A3510`, acento `#FFE3A3`).
- Anton (títulos y cifras), Poppins 600/700 (datos y subtítulos). Subtítulos natural `#8AD2FF`; en las escenas de cabra, palabra clave en dorado.
- Resto según `PATRON-VIDEOS-TRIALFERI.md`.

## 4b. Efectos por código (que no parezca "todo IA")
Las imágenes IA son solo el escenario; el movimiento y el líquido se hacen en Remotion para que se vea animado y real. Cada efecto, componente reutilizable (biblioteca de escenas).
| Efecto | Cómo | Dónde |
|---|---|---|
| **Splash de leche** (corona que se levanta y cae) | SVG con gotas con física simple (salto, gravedad, rebote) + blur de movimiento; color kéfir `#FBF6EA` con sombra `#D9CFBB` | Gancho (al caer "NEGRA"/"DORADA"), base de las botellas en escena 2 |
| **Rebalse** | Vaso que se llena con nivel ondulado (seno animado) y el kéfir rebalsa por el borde con chorritos que bajan | Servido (escena 9) y desayuno (10) |
| **Chorro / vertido** | El de `Servido.tsx` (bezier), más grueso y con brillo | Escena 9 |
| **Transición de leche** | Ola de kéfir que sube y cubre toda la pantalla (máscara con borde ondulado y gotas) y se retira mostrando la escena siguiente | 2 → 3, tabla → 9 |
| **Gotas sobre el texto** | Gotas que caen y se deslizan por los títulos Anton al entrar | Títulos "TAPA NEGRA = VACA" / "TAPA DORADA = CABRA" |
| **Burbujas de fermentación** | Partículas que suben, crecen y explotan (sin imagen IA) | Lactosa (6) y probióticos (5) |
| **Gotas en parallax** | 2–3 capas de gotas congeladas que flotan a distinta velocidad delante de las imágenes IA | Todas las escenas con botella |
| **Condensación viva** | Gota que resbala por el vidrio (máscara sobre la foto) | Ficha/tabla y cierre |
Regla: en cada escena con imagen IA debe haber al menos una capa animada por código encima (gotas, splash, burbujas o texto cinético). Las imágenes IA nunca quedan estáticas: push-in, parallax o cambio de color.

> Nota cierre: en `nv-cierre.png` las tapas llegan al ~30 % del alto; en código bajar/escalar la imagen y extender el fondo tinta arriba para que logo, "¿NEGRA O DORADA?" y el número tengan la mitad superior libre.

## 5. Recursos
- **Todo nuevo** (no se reusa nada del video natural anterior): 12 imágenes IA, voz, música 1:05 y 10 SFX nuevos. Prompts completos en `PROMPTS.md` (esta carpeta).
- Imágenes (`assets/kefir/ia/`): `nv-tapa-negra`, `nv-tapa-dorada` (1) · `nv-franja-vaca`, `nv-franja-cabra` (1, 12) · `nv-botellas-juntas` (2) · `nv-vaca-leche` (3) · `nv-cabra-pastoreo` (4) · `nv-textura-burbujas` (6) · `nv-tabla` (8) · `nv-desayuno` (10) · `nv-hecho-a-mano` (11) · `nv-cierre` (12). Probióticos (5), proceso (7) y servido (9) son animaciones por código.
- Del proyecto solo se reusan fuentes, paletas, componentes (`Franjas`, `Servido`, `Vidrio`, `Sello`, `Corte`, `Subtitulos`) y los recortes reales `vaca-1l.png` / `cabra-1l.png` para el servido animado.
- Por conseguir: **PDF de las 2 etiquetas naturales 1 L** → `assets/kefir/etiqueta/etiqueta-natural-vaca-1l.pdf` y `etiqueta-natural-cabra-1l.pdf`.

## 6. Pendientes
- [x] Hook A y 1 L.
- [x] 12 imágenes IA aprobadas (`nv-*`).
- [ ] Audio: voz, música 1:05 y 10 SFX (prompts en `PROMPTS.md` §4–6).
- [ ] PDFs de las etiquetas.
- [ ] Doc: prompts de ElevenLabs (imágenes, voz, música, SFX) y prompt de Claude Code.
