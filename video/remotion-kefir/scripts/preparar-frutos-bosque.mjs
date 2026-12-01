/*
  Preparación de assets de KefirFrutosBosque (una sola vez, con caché: si la salida existe y es más nueva que su fuente, se salta).
  Uso: node scripts/preparar-frutos-bosque.mjs [--forzar]
  - Clip del servido: proxy 1080x1920 H.264 en public/clips/, los últimos 4 s del chorro a velocidad real, rotación aplicada y grade suave.
  - Fotos reales completas (espalda y frente con el shot) con el mismo grade. Las botellas recortadas se dejaron de usar (se veían planas).
  - Frutas IA como capas (solo la instancia mayor: la fruta, sin gotas sueltas).
  - Etiqueta: el PDF rasterizado a 1200 dpi (scripts/swift/rasterizar-pdf.swift), recorte del frente para los zooms.
  - Música: pista editada (desde el relleno de 4 golpes y con un compás repetido) para que el golpe final caiga tras la voz.
  Color: ver "Grade natural" más abajo.
*/
import {execFileSync, spawnSync} from 'child_process';
import {copyFileSync, existsSync, mkdirSync, statSync} from 'fs';
import {createRequire} from 'module';
import path from 'path';

const raiz = path.resolve(import.meta.dirname, '..');
const A = path.resolve(raiz, '../assets');
const P = path.join(raiz, 'public');
const IMG = path.join(P, 'img/frutos-bosque');
const TMP = path.join(raiz, 'out/_frutos-bosque');
const SWIFT = path.join(raiz, 'scripts/swift');
const sharp = createRequire(path.join(raiz, '../node_modules/'))('sharp');
const forzar = process.argv.includes('--forzar');
for (const d of [IMG, path.join(P, 'clips'), TMP]) mkdirSync(d, {recursive: true});

const vigente = (salida, ...fuentes) => !forzar && existsSync(salida) && fuentes.every((f) => statSync(f).mtimeMs <= statSync(salida).mtimeMs);
const correr = (cmd, args) => {
  const r = spawnSync(cmd, args, {stdio: ['ignore', 'inherit', 'inherit']});
  if (r.status !== 0) throw new Error(`${cmd} falló`);
};

/*
  Reiluminación (v3): balance de blancos medido sobre algo que debe ser blanco (la pared del servido, el blanco de la etiqueta
  en las botellas), exposición para llevar ese blanco a ~0.96, curva en S (negros profundos, blancos limpios sin quemar) y,
  solo en el servido, el kéfir llevado de lila a rosa (selectivecolor en rojos/magentas/azules) y un glow en las altas luces.
*/
// blanco de la etiqueta: promedio del 3 % más claro entre los píxeles casi neutros (sin el azul ni el rosa de la etiqueta)
const blancoNeutro = (buf, ancho, [x0, y0, x1, y1]) => {
  const alto = buf.length / 3 / ancho, px = [];
  for (let y = Math.round(y0 * alto); y < Math.round(y1 * alto); y++)
    for (let x = Math.round(x0 * ancho); x < Math.round(x1 * ancho); x++) {
      const i = (y * ancho + x) * 3, c = [buf[i], buf[i + 1], buf[i + 2]];
      if (Math.max(...c) - Math.min(...c) < 28) px.push(c);
    }
  px.sort((a, b) => b[0] + b[1] + b[2] - (a[0] + a[1] + a[2]));
  const top = px.slice(0, Math.max(1, Math.floor(px.length * 0.03)));
  return [0, 1, 2].map((c) => top.reduce((s, p) => s + p[c], 0) / top.length);
};
/*
  Grade natural (v4) para el clip y las fotos reales, igual en todos: balance de blancos neutro (medido sobre la pared o el
  blanco de la etiqueta), calidez leve, contraste suave y sombras teñidas a vino (split toning). Sin glow ni exposición extra.
  Los degradados vino y la viñeta van en Remotion. El clip del servido ya viene corregido del iPhone: solo lleva un grade suave.
*/
const GRADE = "curves=all='0/0.02 0.25/0.22 0.5/0.5 0.75/0.79 1/0.98',colorbalance=rs=0.05:gs=-0.03:bs=0.015:rm=0.02:bm=-0.02,eq=saturation=1.06";
const neutro = (blanco) => {
  const m = Math.max(...blanco);
  const [r, g, b] = blanco.map((v) => (m / v).toFixed(4));
  return `colorchannelmixer=rr=${r}:gg=${g}:bb=${b}`;
};

// 1) Clip del servido (E7): la versión editada en el iPhone ya viene clara y corregida. Los últimos 4 s del chorro cayendo hasta
//    llenar el vaso (25.0–29.35 s), a velocidad real; 4.35 s cubren la escena y la transición a la foto. Solo un grade suave.
{
  const fuente = path.join(A, 'kefir/clips/clip-sirviendo-shot.mov'), salida = path.join(P, 'clips/frutos-bosque-servido.mp4');
  if (!vigente(salida, fuente)) {
    correr('ffmpeg', ['-y', '-v', 'error', '-ss', '25.0', '-to', '29.35', '-i', fuente, '-an', '-vf',
      "scale=1080:1920:flags=lanczos,format=rgb24,curves=all='0/0.01 0.25/0.235 0.5/0.5 0.75/0.775 1/0.99',eq=saturation=1.04,format=yuv420p,unsharp=5:5:0.3:5:5:0",
      '-c:v', 'libx264', '-crf', '16', '-preset', 'slow', '-g', '15', '-movflags', '+faststart', salida]);
    console.log('clip servido');
  }
}

// 2) Fotos reales completas (con su fondo), con el mismo grade: espalda (E5) y frente con el shot (E7)
const FOTOS = path.join(A, 'kefir/fotos-frutos-bosque');
for (const [nombre, archivo] of [['foto-espalda', '7823-espalda-nitida.jpg'], ['foto-shot', '7838-frente-shot.jpg']]) {
  const fuente = path.join(FOTOS, archivo), salida = path.join(IMG, `${nombre}.jpg`);
  if (vigente(salida, fuente)) continue;
  const buf = await sharp(fuente).rotate().resize(360).removeAlpha().raw().toBuffer();
  const blanco = blancoNeutro(buf, 360, [0.05, 0.05, 0.95, 0.95]);
  correr('ffmpeg', ['-y', '-v', 'error', '-i', fuente, '-vf', `scale=1080:-2:flags=lanczos,format=rgb24,${neutro(blanco)},${GRADE},unsharp=5:5:0.4:5:5:0`, '-q:v', '2', salida]);
  console.log('foto', nombre, '· blanco', blanco.map((v) => v.toFixed(0)).join('/'));
}

// 3) Frutas IA como capas
for (const f of ['4-zarzamora', '3-arandano', '2-frambuesa', '1-fresa']) {
  const fuente = path.join(A, `kefir/ia/fruta-${f}.png`), salida = path.join(IMG, `fruta-${f.slice(2)}.png`);
  if (vigente(salida, fuente)) continue;
  const sin = path.join(TMP, `fruta-${f}.png`);
  correr('swift', [path.join(SWIFT, 'recortar-fondo.swift'), fuente, sin, '--mayor']);
  await sharp(sin).trim({threshold: 1}).resize({width: 900, height: 900, fit: 'inside'}).png({compressionLevel: 9}).toFile(salida);
  console.log('fruta', f);
}
// imágenes IA completas (con su fondo): las 4 juntas (cierre del gancho) y cada fruta a pantalla completa (E4); webp para que el bundle pese poco
for (const [f, nombre] of [['frutas-4-juntas', 'gancho-juntas'], ['fruta-1-fresa', 'ia-fresa'], ['fruta-2-frambuesa', 'ia-frambuesa'], ['fruta-3-arandano', 'ia-arandano'], ['fruta-4-zarzamora', 'ia-zarzamora']]) {
  const fuente = path.join(A, `kefir/ia/${f}.png`), salida = path.join(IMG, `${nombre}.webp`);
  if (!vigente(salida, fuente)) await sharp(fuente).resize({width: 1188}).webp({quality: 90}).toFile(salida);
}

// fondos IA por escena (1536x2720): botella sola (E2), textura del vertido (E3), stevia (E6) y cierre; se copian tal cual a public/img/
for (const f of ['fb-botella-sola', 'fb-textura-vertido', 'fb-stevia', 'fb-cierre']) {
  const fuente = path.join(A, `kefir/ia/${f}.png`), salida = path.join(P, `img/${f}.png`);
  if (!vigente(salida, fuente)) copyFileSync(fuente, salida);
}
// capa de primer plano de la botella heroica (botella, frutas y roca sin el fondo), del mismo tamaño que la imagen: parallax de E2
{
  const fuente = path.join(P, 'img/fb-botella-sola.png'), salida = path.join(IMG, 'fb-botella-sola-capa.png');
  if (!vigente(salida, fuente)) {
    correr('swift', [path.join(SWIFT, 'recortar-fondo.swift'), fuente, salida]);
    console.log('capa fb-botella-sola');
  }
}

/*
  4) Etiqueta desde el PDF a 1200 dpi. Los zooms (frase "no es yogurt", ingredientes, stevia, sello) son una cámara sobre
  un solo recorte del frente a resolución nativa, así se puede pasar de una zona a otra sin cortes; las zonas están en
  `TARJETAS`/`curiosidad` (src/datos/productos/frutos-bosque.ts). Coordenadas normalizadas sobre la página: [x0, y0, x1, y1].
*/
const pdf = path.join(A, 'kefir/etiqueta/etiqueta-frutos-bosque-vaca.pdf'), raster = path.join(TMP, 'etiqueta-1200dpi.png');
if (!vigente(raster, pdf)) correr('swift', [path.join(SWIFT, 'rasterizar-pdf.swift'), pdf, raster, '1200']);
const ZONAS = {'etiqueta-frente': [0.02, 0.02, 0.44, 0.81]};
const {width: RW, height: RH} = await sharp(raster).metadata();
for (const [nombre, [x0, y0, x1, y1]] of Object.entries(ZONAS)) {
  const salida = path.join(IMG, `${nombre}.png`);
  if (vigente(salida, raster)) continue;
  await sharp(raster).extract({left: Math.round(x0 * RW), top: Math.round(y0 * RH), width: Math.round((x1 - x0) * RW), height: Math.round((y1 - y0) * RH)})
    .png({compressionLevel: 9}).toFile(salida);
  console.log('zona', nombre);
}
for (const ic of ['icono-bajo-lactosa', 'icono-superfrutos']) {
  const fuente = path.join(A, `kefir/etiqueta/${ic}.png`), salida = path.join(IMG, `${ic}.png`);
  if (!vigente(salida, fuente)) await sharp(fuente).png().toFile(salida);
}

/*
  5) Música: la pista trae un golpe suelto, ~5.5 s de pausa, un relleno de 4 golpes (6.0–7.5 s) y el groove en 8.0 s.
  Se arranca en el relleno (sus 4 golpes son el 4·3·2·1 y el groove entra con las 4 frutas, en 2.0 s del video) y se repiten
  6 compases (12 s, 24–36 s) para que el golpe final (40 s de la pista) caiga en 46.0 s, después del final de la voz (44.61 s).
*/
const musica = path.join(A, 'sfx/musica-frutos-bosque.mp3'), musicaEdit = path.join(P, 'audio/musica-frutos-bosque-edit.wav');
if (!vigente(musicaEdit, musica)) {
  correr('ffmpeg', ['-y', '-v', 'error', '-i', musica, '-filter_complex',
    '[0:a]atrim=6.0:36.01,asetpts=PTS-STARTPTS[a];[0:a]atrim=24.0,asetpts=PTS-STARTPTS[b];[a][b]acrossfade=d=0.01:c1=tri:c2=tri[m]',
    '-map', '[m]', '-ar', '48000', musicaEdit]);
  console.log('música editada');
}
console.log('Preparación lista.');
