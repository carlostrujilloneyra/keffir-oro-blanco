# LÉEME PRIMERO · Videos y redes TRIALFERI

> Punto de entrada único. Cualquier chat (Claude en la app o Claude Code en la terminal) empieza leyendo este archivo y, según la tarea, solo los archivos que se indican abajo (para ahorrar tokens).
> Ubicación oficial: `~/Desktop/keffir-oro-blanco/video/` (fuente de verdad; la carpeta "Contextos para CLAUDE" del Escritorio es solo respaldo).

## Quién y cómo
Carlos ("Doc" = Claude), Perú, español neutro. TRIALFERI: kéfir artesanal de su mamá (vaca tapa negra, cabra tapa dorada; frutados con stevia). Respuestas ordenadas, cuidando tokens, prompts completos listos para copiar. Sin precios ni envíos. Claims de salud permitidos (decisión de Carlos, dic 2026).

## Qué leer según la tarea
| Tarea | Leer |
|---|---|
| Video nuevo | `PATRON-VIDEOS-TRIALFERI.md` (plantilla y sección 7 = cómo escalar) + `HOOKS-TRIALFERI.md` + `ETIQUETAS-TRIALFERI.md` |
| Continuar un video | Solo `videos/<producto>/GUION.md` y `videos/<producto>/PROMPTS.md` |
| Prompts de ElevenLabs (voz, música, efectos, imágenes con etiqueta + logo, edición) y Claude Code | `PROMPTS-TRIALFERI.md` (sección 6 = método vigente) |
| Video para una biotienda (mapa "cómo llegar", cierre con sus datos) | `CONTEXTO-VIDEOS-TRIALFERI.md` → "Videos para biotiendas" + `TEXTOS-REDES-TRIALFERI.md` → Biotiendas |
| Textos para TikTok, Instagram, WhatsApp, biotiendas | `TEXTOS-REDES-TRIALFERI.md` (entregarlos siempre al terminar una pieza) |
| Historia completa, recursos y estado | `CONTEXTO-VIDEOS-TRIALFERI.md` (sección final = último estado) |
| Detalle técnico de Remotion | `remotion-kefir/ESTADO.md` |

## Estado actual (dic 2026)
- Terminado: video Kéfir Frutos del bosque (`remotion-kefir/out/kefir-frutos-bosque.mp4`) + banner `out/banner-promocional-frutos-bosque.png` (sus archivos siguen en la raíz: `GUION-FRUTOS-BOSQUE.md`, `VIDEO-FRUTOS-BOSQUE.md`).
- Terminado y **mergeado a `videos/base`**: **kéfir natural vaca vs cabra** ("¿Tapa negra o tapa dorada?", 65.9 s): `remotion-kefir/out/kefir-natural-vaca-cabra.mp4` (+ `-sin-musica.mp4`) y portada `out/natural-vaca-cabra-tabla.png`. Primer video del secuenciador `VideoEscenas` (PATRON §6b). Historia y método: `videos/natural-vaca-cabra/HISTORIAL.md`. La rama `feature/video-natural-vaca-cabra` se conserva.
- Terminado en la rama `feature/video-como-tomar-kefir`: **cómo tomar kéfir** ("¿Primera vez con kéfir?", 54.7 s, 10 escenas con fotos IA en capas 2.5D): `remotion-kefir/out/kefir-como-tomar-kefir.mp4` (sin versión sin música) y portada `out/como-tomar-kefir-portada.png`. Historia y lecciones: `videos/como-tomar-kefir/HISTORIAL.md`. Pendiente: mergear a `videos/base` y las variantes de tienda (EcoCultivo, VerdeRaíz; GUION §7).
- **Próximo video:** rama `feature/video-<producto>` desde `videos/base`, con `VideoEscenas` (escenas de la biblioteca + un archivo de datos) y el método de `videos/natural-vaca-cabra/HISTORIAL.md` y `videos/como-tomar-kefir/HISTORIAL.md`.
- Pendiente: PDF de las etiquetas naturales 1 L (vaca y cabra). Hoy sus tarjetas se componen por código con el texto de `ETIQUETAS-TRIALFERI.md`; al llegar el PDF se agrega `pdf` a cada tarjeta en `src/datos/productos/natural-vaca-cabra.ts`.
- Ramas: cada video nuevo = rama `feature/video-<producto>` desde `videos/base`; al terminar se mergea a `videos/base` (sin fast-forward).
