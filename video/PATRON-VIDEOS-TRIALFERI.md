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
- **Ritmo:** voz con pausas ("...") a velocidad 0.95–1.0 y pausas extra entre frases con `silencios.mjs`. Ninguna escena < 2.5 s; textos completos visibles ≥ 1.5 s; la ficha ≥ 2.2 s; el clip real ≥ 4 s.
- **Transiciones:** splash de kéfir de 18–20 frames con easing suave; fundidos 10–12 frames; **sin flashes blancos** salvo en el gancho; nada < 8 frames.
- **Zooms:** suaves (máx. ×1.8, 0.9 s, ease-in-out); los textos de la etiqueta siempre desde el **PDF** (nítidos), nunca de la IA.
- **Imágenes:** una imagen IA distinta por escena; el hero principal **no se repite** más de una vez. Toda imagen cubre 1080×1920 (cover), sin bordes ni zonas borrosas.
- **Fotos reales:** completas (no recortadas), grade natural, degradado vino arriba/abajo. La botella recortada de fotos de celular **no funciona** junto a la IA.
- **Subtítulos:** pastilla del frutado, misma altura; ocultos en el gancho y la ficha; ninguno sobre la escena siguiente.
- **Paleta por producto:** fondo oscuro del color del sabor (vino `#22101A` en frutos del bosque) + rosa/blanco en títulos.
- **Contenido:** solo frases de la etiqueta; sin claims de salud, precios ni envíos.

## 3. Checklist de recursos por video
1. PDF de la etiqueta (Canva, vector) → `assets/kefir/etiqueta/`.
2. Fotos reales: frente, espalda (para íconos), botella + shot. Clip sirviendo (editado en el iPhone, 5–6 s útiles).
3. Imágenes IA (ElevenLabs Seedream 5.5, 9:16, 2K, 2 generaciones, @image 1 = foto real de frente, @image 2 = Logo.png, texto completo de la etiqueta en el prompt): gancho (1–5), botella heroica, textura/uso, tema de la objeción, ficha de frente centrada, cierre con mitad superior vacía. Si el logo sale mal → prompt de **edición** con texto completo (funciona a la primera).
4. Voz Renata v4 (estab. 50 %, simil. 75 %, style 10 %, speed 0.95), música 0:45 (ElevenLabs Music), SFX reutilizables de `assets/sfx/`.

## 4. Flujo de trabajo (ahorra tokens)
1. Brief + guion con hooks (chat con Doc) → `GUION-<PRODUCTO>.md`.
2. Generar recursos en ElevenLabs y validarlos con Doc (Doc los guarda en la carpeta).
3. Claude Code: duplicar la composición plantilla con los datos del nuevo producto → **checkpoint** de 4–6 fotogramas → storyboard (sin analizarlo) + 720p → ajustes → render final + still + commit.
4. `ESTADO.md` actualizado → `/clear`.
5. Doc entrega los textos para redes (siempre, con hooks y hashtags).

## 5. Ramas
- `main` del repo = web. Videos en una **rama base de videos** con la plantilla; cada video nuevo en su propia rama (`feature/video-<producto>`) que sale de la base y se mergea al terminar.
