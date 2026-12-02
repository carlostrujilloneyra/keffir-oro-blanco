/*
  Preparación de assets de KefirNaturalVacaCabra (una sola vez, con caché: si la salida existe y es más nueva que su fuente, se salta).
  Uso: node scripts/preparar-natural-vaca-cabra.mjs [--forzar]
  - Imágenes IA nv-* (1536x2720) → public/img/natural-vaca-cabra/*.webp; las franjas además a 1080x1913 (lo que espera Franjas).
  - Capa de primer plano de nv-botellas-juntas (botellas y splash sin el fondo): la palabra "KÉFIR" va entre las dos capas.
  - Música editada: golpe inicial → groove → compases repetidos → compás final (ver el bloque 3).
  Las etiquetas naturales aún no tienen PDF: sus tarjetas se componen por código (TarjetaEtiquetaTexto). Cuando lleguen
  los PDF, se rasterizan aquí como en preparar-frutos-bosque.mjs y cada tarjeta recibe su `pdf` en los datos.
*/
import {spawnSync} from 'child_process';
import {existsSync, mkdirSync, statSync} from 'fs';
import {createRequire} from 'module';
import path from 'path';

const raiz = path.resolve(import.meta.dirname, '..');
const A = path.resolve(raiz, '../assets');
const IMG = path.join(raiz, 'public/img/natural-vaca-cabra');
const sharp = createRequire(path.join(raiz, '../node_modules/'))('sharp');
const forzar = process.argv.includes('--forzar');
mkdirSync(IMG, {recursive: true});

const vigente = (salida, ...fuentes) => !forzar && existsSync(salida) && fuentes.every((f) => statSync(f).mtimeMs <= statSync(salida).mtimeMs);
const correr = (cmd, args) => {
  const r = spawnSync(cmd, args, {stdio: ['ignore', 'inherit', 'inherit']});
  if (r.status !== 0) throw new Error(`${cmd} falló`);
};

// 1) Imágenes IA a webp (mismo tamaño: los zooms llegan a ×1.8 sobre 1080 de ancho)
const IA = ['tapa-negra', 'tapa-dorada', 'franja-vaca', 'franja-cabra', 'botellas-juntas', 'vaca-leche', 'cabra-pastoreo', 'textura-burbujas', 'tabla', 'desayuno', 'hecho-a-mano', 'cierre'];
for (const f of IA) {
  const fuente = path.join(A, `kefir/ia/nv-${f}.png`), salida = path.join(IMG, `${f}.webp`);
  if (!vigente(salida, fuente)) await sharp(fuente).webp({quality: 90}).toFile(salida);
}
for (const f of ['franja-vaca', 'franja-cabra']) {
  const fuente = path.join(A, `kefir/ia/nv-${f}.png`), salida = path.join(IMG, `${f}-1080.webp`);
  if (!vigente(salida, fuente)) await sharp(fuente).resize(1080, 1913, {fit: 'fill'}).webp({quality: 90}).toFile(salida);
}

// 2) Capa de primer plano de las dos botellas (Vision, scripts/swift/recortar-fondo.swift), del mismo tamaño que la imagen
{
  const fuente = path.join(A, 'kefir/ia/nv-botellas-juntas.png'), salida = path.join(IMG, 'botellas-juntas-capa.png');
  if (!vigente(salida, fuente)) {
    correr('swift', [path.join(raiz, 'scripts/swift/recortar-fondo.swift'), fuente, salida]);
    console.log('capa botellas-juntas');
  }
}

/*
  3) Música (65 s, 112 BPM, compás de 2.1436 s): golpe inicial en 0, parte suave (6–23 s), groove desde 23.526 (A: 8 compases
  hasta 40.675 · B: 7 compases hasta 55.68) y compás final (55.68: tres golpes, el último en 56.75).
  Video: el golpe inicial abre el gancho ("¿Tapa negra"), el groove entra en 1.38 (el corte a la tapa dorada) y se arma
  A + B + A + B[6 compases] = 29 compases, así el compás final empieza en 63.51 y su último golpe cae en 64.58, justo
  después de "…con nosotros" (64.28 en la voz espaciada).
*/
const musica = path.join(A, 'sfx/musica-natural-vaca-cabra.mp3');
const editar = (salida, TRAMOS) => {
  if (vigente(salida, musica)) return;
  const f = TRAMOS.map(([a, b], i) => `[0:a]atrim=${a}:${b},asetpts=PTS-STARTPTS[t${i}]`);
  let previo = 't0';
  for (let i = 1; i < TRAMOS.length; i++) {
    f.push(`[${previo}][t${i}]acrossfade=d=0.01:c1=tri:c2=tri[m${i}]`);
    previo = `m${i}`;
  }
  correr('ffmpeg', ['-y', '-v', 'error', '-i', musica, '-filter_complex', f.join(';'), '-map', `[${previo}]`, '-ar', '48000', salida]);
  console.log('música editada', path.basename(salida));
};
editar(path.join(raiz, 'public/audio/musica-natural-vaca-cabra-edit.wav'), [[0, 1.38], [23.526, 55.68], [23.526, 40.675], [40.675, 53.536], [55.68, 65.04]]);
/*
  Variante EcoCultivo (final de la tienda, 12.9 s más): A + B + A + B + B[últimos 5 compases] = 35 compases; el B completo
  y su final siguen tal cual en la pista, así el compás final cae 6 compases (12.86 s) después que en el video base.
*/
editar(path.join(raiz, 'public/audio/musica-natural-vaca-cabra-ecocultivo-edit.wav'), [[0, 1.38], [23.526, 55.68], [23.526, 40.675], [40.675, 55.68], [44.962, 65.04]]);
console.log('Preparación lista.');
