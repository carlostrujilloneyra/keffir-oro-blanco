# Variante EcoCultivo · natural vaca vs cabra (dic 2026)

Mismo video; desde "…separa el tuyo hoy." cambia el final: mapa "cómo llegar" + cierre de tienda.
Tienda: Bio Tienda EcoCultivo · Mercado San Felipe, Surquillo · Ca. El Carmen 1159, Tienda 577 · 950 172 732 (confirmado por Carlos, 2 dic 2026).

## Cómo debe verse (aprobado por Carlos, referencia: video natural-ecocultivo anterior)
- **Mapa:** igual al de EcoCultivo (plano claro inclinado, edificios crema, árboles verdes, ruta azul con punto, carteles verde bosque "Av. San Felipe", etc.).
- **Cierre de tienda:** igual al anterior: logo de EcoCultivo grande a la izquierda, "ENCUÉNTRALOS EN ECOCULTIVO", "Ca. El Carmen 1159 · Surquillo", WhatsApp y el número 950 172 732 gigante tecleándose. Cambios: abajo las **2 franjas** de `nv-franja-vaca` / `nv-franja-cabra` (en vez de los 4 frutados) y el acento **dorado** (`dorado` de tema.ts) en lugar del rosado del frutado.

## Voz del final · `assets/sfx/voz-natural-vaca-cabra-final-ecocultivo.mp3`
Renata v4 · estabilidad 50 % · similitud 75 % · style 10 % · speed 0.95 · speaker boost ON (mismos ajustes que la voz principal).
```
[intrigada] ¿Y dónde los encuentras?
[entusiasmada] Aquí mismo, en la Bio Tienda EcoCultivo...
[segura] Mercado San Felipe, en Surquillo... calle El Carmen, cuadra once, tienda quinientos setenta y siete.
[animada] Comenta: ¿negra o dorada? [segura] Y escríbenos al nueve cinco cero... uno siete dos... siete tres dos.
[cálida, sonriendo] Trialferi... cuida tu salud con nosotros.
```
Sin SFX ni música nuevos: el mapa usa los efectos existentes y la música se alarga repitiendo compases.

## Prompt Claude Code
```
Nueva variante: natural-vaca-cabra-ecocultivo, en una rama feature/video-natural-vaca-cabra-ecocultivo desde videos/base.

LEE SOLO: video/LEEME-VIDEOS-TRIALFERI.md → video/videos/natural-vaca-cabra/VARIANTE-ECOCULTIVO.md → CONTEXTO-VIDEOS-TRIALFERI.md, sección "Videos para biotiendas" → remotion-kefir/ESTADO.md. Reutiliza src/escenas/ecocultivo.tsx (mapa y cierreTienda) y src/datos/ecocultivo.ts (TIENDA).

1. Generaliza el mapa y el cierre de tienda como escenas de la biblioteca de VideoEscenas, parametrizadas por los datos de la tienda (distritos, ruta, pin, carteles, paleta, logo, dirección, WhatsApp). Las variantes EcoCultivo existentes (natural-ecocultivo, frutado-ecocultivo) deben verse igual: compruébalo con stills antes/después.
2. Variante = los mismos datos de natural-vaca-cabra hasta "…separa el tuyo hoy." + mapa + cierre de tienda, con la voz final nueva (assets/sfx/voz-natural-vaca-cabra-final-ecocultivo.mp3) pegada tras esa frase. Cada elemento entra cuando la voz lo dice (PATRON §2). Música: repite compases hasta que el golpe final caiga tras "…con nosotros". Sin SFX nuevos.
3. El cierre de tienda debe verse como el de natural-ecocultivo (logo, "ENCUÉNTRALOS EN ECOCULTIVO", dirección, WhatsApp, número gigante), pero con las 2 franjas nv-franja-vaca / nv-franja-cabra abajo y el acento dorado en vez del rosado.
4. tsc + storyboard de las escenas nuevas (desde "separa el tuyo hoy" hasta el final) y DETENTE para que lo revise. Muestra el progreso como checklist.
```
