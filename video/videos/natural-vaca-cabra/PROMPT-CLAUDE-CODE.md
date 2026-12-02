# Prompt Claude Code · video natural vaca vs cabra (fase 1: hasta storyboard)

```
Rama: feature/video-natural-vaca-cabra (ya creada). Trabaja en video/remotion-kefir/.

LEE SOLO ESTO (no explores el repo): video/LEEME-VIDEOS-TRIALFERI.md → video/PATRON-VIDEOS-TRIALFERI.md (§2 reglas, §6 cómo crear un video, §7 cómo escalar) → video/videos/natural-vaca-cabra/GUION.md (fuente de verdad del video) → video/ETIQUETAS-TRIALFERI.md → video/remotion-kefir/ESTADO.md. Si algo no está ahí, pregúntame antes de inventar.

OBJETIVO: video KefirNaturalVacaCabra (1080×1920, 30 fps, ~60 s) siguiendo el GUION (12 escenas, §3 escenas y motion, §4 sistema visual, §4b efectos por código). Recursos listos: imágenes assets/kefir/ia/nv-*.png (12), voz assets/sfx/voz-natural-vaca-cabra.mp3 (59 s, con emociones: NO agregar pausas extra salvo que una escena quede < 2.5 s), música assets/sfx/musica-natural-vaca-cabra.mp3 (1:05; trae un golpe inicial y una parte suave: usar los golpes del inicio para el gancho, saltar al groove y repetir compases hasta el golpe final), SFX nuevos y reutilizables en assets/sfx/ (lista en GUION §5). Los PDF de etiquetas naturales aún NO existen: las tarjetas de etiqueta se componen por código con el texto exacto de ETIQUETAS-TRIALFERI.md (Anton/Poppins); deja el punto preparado para cambiarlas por recortes del PDF cuando lleguen.

REGLAS:
- Reutiliza antes de crear: plantilla VideoProducto, Franjas, Servido (servido del shot animado, con cabra-1l/vaca-1l), Vidrio, Sello, Corte, Subtitulos, Iconos, anim.ts, tema.ts, scripts (preparar, golpes, espaciar-voz, captions, silencios, tira, storyboard, render, mezcla). No toques las composiciones existentes.
- Lo que no existe (catálogo PATRON §7 "en construcción") se crea como componente reutilizable y parametrizable (props de color, texto, imágenes) y se registra para elegirlo desde src/datos/productos/natural-vaca-cabra.ts. Un video = archivo de datos + recursos.
- Efectos por código (GUION §4b): ninguna imagen IA queda estática; cada escena lleva al menos una capa animada (splash, gotas, burbujas, texto cinético). Tono nuevo `dorado` en tema.ts.
- Buenas prácticas: TypeScript estricto, componentes pequeños, nombres en español como el resto del proyecto, sin código muerto, comentarios solo si aportan. Nada de dependencias nuevas.
- Muestra tu progreso como checklist y márcalo conforme avances.

FLUJO:
1. Plan breve (lista de archivos a crear/modificar y componentes nuevos) y espera mi OK.
2. Implementa: preparar-natural-vaca-cabra.mjs → golpes de la música → transcripción de la voz → datos (T anclado a voz y golpes) → componentes nuevos → composición y scripts npm (prueba:/render:natural-vaca-cabra).
3. npx tsc --noEmit -p . y luego `npm run storyboard natural-vaca-cabra`. DETENTE y muéstrame la ruta del storyboard (no lo analices tú). No renderices video hasta que lo apruebe.
```

# Fase 2 (después de aprobar el storyboard)
```
Storyboard aprobado [+ ajustes: …]. Aplica los ajustes, corre `npm run prueba:natural-vaca-cabra` (720p) y detente para que lo revise.
```

# Fase 3 (después de aprobar la prueba)
```
Prueba aprobada [+ ajustes: …]. Render final con y sin música + still de la tabla comparativa (escena 8), actualiza ESTADO.md, el catálogo de escenas de PATRON §7 y el LEEME, y haz commit en la rama.
```
