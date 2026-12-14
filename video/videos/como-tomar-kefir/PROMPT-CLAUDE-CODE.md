# Prompts Claude Code · video Cómo tomar kéfir
Antes de la fase 1: voz, imágenes y SFX guardados en `video/assets/...`, rama `feature/video-como-tomar-kefir` (creada desde `feature/video-natural-vaca-cabra-ecocultivo`), `/clear`, `/model opus`, `/effort medium`. Entre fases: `/clear`. Desde la fase 2: `/model sonnet`.

### Fase 1 · Opus · hasta el storyboard
```
Rama: feature/video-como-tomar-kefir (ya creada desde feature/video-natural-vaca-cabra-ecocultivo, que incluye videos/base + MapaTienda/CierreTienda). Trabaja en video/remotion-kefir/.

LEE SOLO ESTO (no explores el repo): video/LEEME-VIDEOS-TRIALFERI.md → video/PATRON-VIDEOS-TRIALFERI.md (§2 reglas, §6 cómo crear un video, §7 cómo escalar) → video/videos/como-tomar-kefir/GUION.md (fuente de verdad del video) → video/ETIQUETAS-TRIALFERI.md → video/remotion-kefir/ESTADO.md. Si algo no está ahí, pregúntame antes de inventar.

OBJETIVO: video KefirComoTomar (1080×1920, 30 fps, ≈49 s) siguiendo el GUION (§2 voz, §3 escenas, §3b números y textos). Recursos listos: imágenes assets/kefir/ia/como-*.png (8: gancho-vaso-lleno, shot-30ml, manana, noche, combinar, refri, presentaciones, cierre) más las existentes natural-vaca-hero.png, natural-bowl.png y assets/kefir/primera-vez.webp; voz assets/sfx/voz-como-tomar-kefir.mp3 (con emociones: NO agregar pausas extra salvo que una escena quede < 2.5 s); música assets/sfx/musica-kefir.mp3 recortada a ≈49 s; SFX existentes (burbujas, burbujas-vivas, vaso-shot, teclado-rapido, cuenta-golpe, zoom-in, sticker-pop, woosh, brillo-luz, impacto, riser, splash, vertido) y nuevos (agitar-botella, ambiente-manana, ambiente-noche). Las tarjetas de etiqueta, si hacen falta, se componen con el texto de ETIQUETAS-TRIALFERI.md.

REGLAS:
- Reutiliza antes de crear, con el secuenciador VideoEscenas y la biblioteca (PATRON §7). Evalúa: efecto Rebalse sobre el vaso de como-gancho-vaso-lleno (gancho), LineaProceso (los 3 pasos), ServidoDiaNoche (paso 2: mañana y noche), efecto Burbujas ("señal de que está vivo"), FotoTarjetas (frutas · cereales · frutos secos), CierreDuelo + NumeroTecleado (cierre). Si una no encaja sin cambiar su comportamiento, crea una nueva como componente reutilizable y parametrizable (props de color, texto, imágenes) y regístrala. No modifiques escenas ni composiciones de otros videos.
- Logo y textos pequeños de la etiqueta en las imágenes IA (como-*.png): si salen con errores (p. ej. "NOSOROS" o "ANADIDOS" sin Ñ), NO regeneres; pega encima el logo real video/assets/trialferi-logo.png (círculo, misma posición y escala, con la luz de la escena) y, si hace falta, un recorte limpio de la etiqueta. Hazlo como capa reutilizable en el componente de imagen, no editando los PNG.
- En la escena "dos tamaños" (como-presentaciones.png), el texto en pantalla es "1 L · 475 ML" y entra cuando la voz dice "dos tamaños". En la promesa "3 pasos" usa como-cierre.png; en el cierre final (logo, "¿DUDAS O PEDIDOS?" y número) usa como-presentaciones.png con zoom suave o el espacio libre de arriba a la izquierda de como-cierre.png; propón la opción en el plan.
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
3. `npx tsc --noEmit -p .` y luego `npm run storyboard como-tomar-kefir` solo de gancho, paso 1, "dos tamaños" y cierre (6–8 fotogramas). DETENTE y muéstrame la ruta (no lo analices tú). No renderices video hasta que lo apruebe.
```

### Fase 2 · Sonnet · después de aprobar el storyboard
```
Storyboard aprobado [+ ajustes: …]. Aplica los ajustes, corre `npm run prueba:como-tomar-kefir` (720p) y detente para que lo revise. Si ffmpeg se cuelga más de 3 min en la mezcla, detenlo, ejecútalo solo con límite de tiempo y convierte la voz a PCM 44.1 kHz. No analices fotogramas de más ni leas logs completos: solo dame ruta, duración y LUFS.
```

### Fase 3 · Sonnet · después de aprobar la prueba
```
Prueba aprobada [+ ajustes: …]. Render final con música (sin versión sin música) + still de portada ("¿PRIMERA VEZ CON KÉFIR?" con la botella grande), actualiza ESTADO.md, el catálogo de escenas de PATRON §7, el LEEME y videos/como-tomar-kefir/HISTORIAL.md, y haz commit en la rama. Los renders de out/ no se versionan. Solo dame rutas, duración y LUFS.
```

