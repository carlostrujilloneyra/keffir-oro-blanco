/*
  Preparación de assets de KefirComoTomar (con caché: si la salida es más nueva que su fuente, se salta).
  Uso: node scripts/preparar-como-tomar-kefir.mjs [--forzar]
  1) Imágenes IA como-* y natural-bowl (1536x2720) → public/img/como-tomar-kefir/*.webp; primera-vez (recorte transparente) se copia.
  2) Capas 2.5D: el primer plano de cada imagen (Vision, scripts/swift/recortar-fondo.swift; en estas imágenes solo toma la
     botella, salvo en el gancho, que toma también el vaso), a tamaño completo, y un fondo limpio sin él: cada fila del hueco
     se rellena entre sus dos bordes y se difumina. Así la capa puede moverse o girar sin que se vea su copia en el fondo.
  3) Música: musica-kefir.mp3 hasta el final del video, con fundido de salida.
*/
import {spawnSync} from 'child_process';
import {copyFileSync, existsSync, mkdirSync, statSync} from 'fs';
import {createRequire} from 'module';
import path from 'path';

const raiz = path.resolve(import.meta.dirname, '..');
const A = path.resolve(raiz, '../assets');
const IMG = path.join(raiz, 'public/img/como-tomar-kefir');
const TMP = path.join(raiz, 'out/preparar-como-tomar-kefir');
const sharp = createRequire(path.join(raiz, '../node_modules/'))('sharp');
const forzar = process.argv.includes('--forzar');
mkdirSync(IMG, {recursive: true});
mkdirSync(TMP, {recursive: true});

const vigente = (salida, ...fuentes) => !forzar && existsSync(salida) && fuentes.every((f) => statSync(f).mtimeMs <= statSync(salida).mtimeMs);
const correr = (cmd, args) => {
  const r = spawnSync(cmd, args, {stdio: ['ignore', 'inherit', 'inherit']});
  if (r.status !== 0) throw new Error(`${cmd} falló`);
};

const rgba = async (archivo) => {
  const {data, info} = await sharp(archivo).ensureAlpha().raw().toBuffer({resolveWithObject: true});
  return {data, w: info.width, h: info.height};
};

// 1) Imágenes a webp, a su tamaño (los zooms llegan a ×1.8 sobre 1080 de ancho)
const IA = ['gancho-vaso-lleno', 'shot-30ml', 'manana', 'noche', 'combinar', 'refri', 'presentaciones', 'cierre'];
const fuenteIA = (n) => path.join(A, n === 'bowl' ? 'kefir/ia/natural-bowl.png' : `kefir/ia/como-${n}.png`);
for (const n of [...IA, 'bowl']) {
  const salida = path.join(IMG, `${n}.webp`);
  if (!vigente(salida, fuenteIA(n))) await sharp(fuenteIA(n)).webp({quality: 90}).toFile(salida);
}
// primera-vez (recorte transparente 1122x1402): el borde recto de la mesa se difumina hacia arriba (40 px) en los tramos que
// quedan a la vista, a los lados de la botella (u 0.553–0.575 y 0.93–1); el resto de su silueta no se toca
{
  const fuente = path.join(A, 'kefir/primera-vez.webp'), salida = path.join(IMG, 'primera-vez.webp');
  if (!vigente(salida, fuente)) {
    const {data, w, h} = await rgba(fuente);
    const [v0, v1] = [Math.round(0.79 * h), Math.round(0.87 * h)];
    for (const [u0, u1] of [[0.553, 0.575], [0.93, 1]]) {
      for (let x = Math.round(u0 * w); x < Math.min(w, Math.round(u1 * w)); x++) {
        let y0 = v0;
        while (y0 < v1 && data[(y0 * w + x) * 4 + 3] < 128) y0++;
        if (y0 === v0 || y0 === v1) continue; // sin borde de mesa en esta columna (la botella o el vaso la cubren)
        for (let y = y0; y < y0 + 40; y++) data[(y * w + x) * 4 + 3] *= (y - y0) / 40;
      }
    }
    await sharp(data, {raw: {width: w, height: h, channels: 4}}).webp({quality: 92, alphaQuality: 100}).toFile(salida);
  }
}

// 2) Capas
const CAPAS = ['gancho-vaso-lleno', 'shot-30ml', 'manana', 'noche', 'combinar', 'refri', 'presentaciones', 'cierre'];


// fondo sin el primer plano: cada fila del hueco (máscara dilatada) se interpola entre sus bordes y luego se difumina
const fondoLimpio = async (fuente, mascara, w, h, salida) => {
  const img = await rgba(fuente);
  const dil = await sharp(Buffer.from(mascara), {raw: {width: w, height: h, channels: 1}}).blur(10).extractChannel(0).raw().toBuffer();
  const hueco = (i) => dil[i] > 6;
  const lleno = Buffer.from(img.data);
  for (let y = 0; y < h; y++) {
    let x = 0;
    while (x < w) {
      if (!hueco(y * w + x)) { x++; continue; }
      const a = x;
      while (x < w && hueco(y * w + x)) x++;
      const izq = a > 0 ? a - 1 : x, der = x < w ? x : a - 1;
      for (let k = a; k < x; k++) {
        const f = x - a > 1 ? (k - a) / (x - a - 1) : 0;
        for (let c = 0; c < 3; c++) lleno[(y * w + k) * 4 + c] = img.data[(y * w + izq) * 4 + c] * (1 - f) + img.data[(y * w + der) * 4 + c] * f;
      }
    }
  }
  const borroso = await sharp(lleno, {raw: {width: w, height: h, channels: 4}}).blur(28).raw().toBuffer();
  const suave = await sharp(dil, {raw: {width: w, height: h, channels: 1}}).blur(6).extractChannel(0).raw().toBuffer();
  for (let i = 0; i < w * h; i++) {
    const m = Math.min(1, suave[i] / 120);
    for (let c = 0; c < 3; c++) lleno[i * 4 + c] = img.data[i * 4 + c] * (1 - m) + borroso[i * 4 + c] * m;
    lleno[i * 4 + 3] = 255;
  }
  await sharp(lleno, {raw: {width: w, height: h, channels: 4}}).webp({quality: 90}).toFile(salida);
};

for (const n of CAPAS) {
  const fuente = fuenteIA(n), todo = path.join(TMP, `${n}-todo.png`), capa = path.join(IMG, `${n}-capa.png`), fondo = path.join(IMG, `${n}-fondo.webp`);
  if (!vigente(todo, fuente)) correr('swift', [path.join(raiz, 'scripts/swift/recortar-fondo.swift'), fuente, todo]);
  if (vigente(fondo, todo) && vigente(capa, todo)) continue;
  copyFileSync(todo, capa);
  const {data, w, h} = await rgba(todo);
  const alfa = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) alfa[i] = data[i * 4 + 3];
  await fondoLimpio(fuente, alfa, w, h, fondo);
  console.log('capas', n);
}

/*
  3) Música (60 s, 108 BPM, golpe cada 0.5556 s): la pista entera hasta el final de su groove (golpe 52.81), con un fundido.
  Las tres pausas de la voz (espaciar-voz.mjs) suman 3.333 s; la última (2 golpes) cae antes del corte al cierre (golpe 44.472),
  así que ahí se repiten esos 2 golpes (43.361–44.472) y el resto de la pista llega 1.111 s después: el último golpe (53.92)
  cae 1.05 s tras "…con nosotros" (52.87). Se corta en DURACION con un fundido.
*/
const CORTE = 44.472, REPITE = 1.111, DURACION = 54.7;
const musica = path.join(A, 'sfx/musica-kefir.mp3'), salidaMusica = path.join(raiz, 'public/audio/musica-como-tomar-kefir-edit.wav');
if (!vigente(salidaMusica, musica)) {
  const f = [`[0:a]atrim=0:${CORTE},asetpts=PTS-STARTPTS[a]`, `[0:a]atrim=${CORTE - REPITE}:${DURACION},asetpts=PTS-STARTPTS[b]`,
    `[a][b]acrossfade=d=0.01:c1=tri:c2=tri,afade=t=out:st=${DURACION - 0.7}:d=0.7[m]`];
  correr('ffmpeg', ['-y', '-v', 'error', '-i', musica, '-filter_complex', f.join(';'), '-map', '[m]', '-ar', '48000', salidaMusica]);
  console.log('música editada', path.basename(salidaMusica));
}
console.log('Preparación lista.');
