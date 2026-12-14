/*
  Espacia una voz: la parte en sus frases por los silencios reales (ffmpeg silencedetect, como silencios.mjs) y agrega una
  pausa entre frases. Cada corte cae en el centro del silencio, así ninguna sílaba ni respiración queda cortada (los
  silencios miden ≥ 0.19 s: hay más de 40 ms de margen a cada lado).
  Si existe la transcripción de la voz original (transcripts/<voz>.whisper.json), escribe también la de la voz espaciada
  con cada palabra corrida lo que la movió el espaciado (Whisper sobre la voz espaciada se atrasa al final).
  Uso: node scripts/espaciar-voz.mjs [producto] → public/audio/<voz>-espaciada.mp3 (+ transcripts/<voz>-espaciada.whisper.json)
  Sin producto, frutos-bosque. Para otro producto: agregar su voz y sus frases a VOCES.
  Variantes con otro final (biotiendas): `final` corta la voz en el silencio de `tras` y pega ahí otra voz (con sus propias
  frases y pausas, segundos de esa voz); la salida se llama `salida` y su transcripción junta las dos.
*/
import {spawnSync} from 'child_process';
import {existsSync, readFileSync, writeFileSync} from 'fs';
import path from 'path';

// [palabra con que empieza la frase siguiente, segundo aprox. del silencio que la precede en la voz original, pausa extra]
const VOCES = {
  'frutos-bosque': {voz: 'voz-frutos-bosque-v2', frases: [
    ['Mira', 2.9, 1.1], // 0.3 + 0.8: que "4 FRUTOS · 1 BOTELLA" se lea completo 1.5 s
    ['Primero', 7.4, 0.5],
    ['Segundo', 12.1, 0.5],
    ['Tercero', 17.6, 0.5],
    ['Y sí, es dulce', 21.5, 0.5],
    ['Lo hacemos a mano', 26.0, 1.7], // 0.5 + 0.5 (sello ≥ 2 s) + 0.7 (ficha completa ≥ 2.2 s)
    ['Separa el tuyo', 27.96, 1.2], // después de "…por lotes.": el servido dura ≈4 s
    ['¿Dudas o pedidos?', 29.0, 1.1], // 0.5 + 0.6
    ['Trialferi', 34.3, 0.6], // 0.3 + 0.3: "nosotros" termina 1.2 s antes del golpe final de la música (44.0)
  ]},
  // la voz ya trae sus pausas (con emociones): se alarga la de "¿Primera vez?" (6 golpes + 0.9 s), para que "LISTO" se vea
  // 1.5 s al cerrar "…acero quirúrgico" y la tabla dure ≥ 2.5 s, y la de "Con granola" (2 golpes), para que "Y en la noche"
  // se lea 1.5 s antes del corte al desayuno
  'natural-vaca-cabra': {voz: 'voz-natural-vaca-cabra', frases: [['¿Primera vez?', 37.99, 4.114], ['Con granola', 42.35, 1.071]]},
  // variante EcoCultivo: la misma voz hasta "…separa el tuyo hoy." y el final nuevo de la tienda ("escríbenos"; el archivo se
  // recortó de "…conarranque", que empieza con la frase de arranque, justo antes de "¿Y dónde los encuentras?"). Las pausas
  // del final suman 1.864 s para que el golpe de la música (77.433) caiga 0.31 s después de "…te cuida": 0.2 s antes de "Aquí
  // mismo" (el corte al mapa, en el golpe 57.082, queda 0.19 s antes de la palabra), 0.696 s antes de "Comenta" (el corte al
  // cierre, en el golpe 67.258, queda 0.2 s antes) y 0.968 s antes del último "Bio Tienda EcoCultivo"
  // la voz trae sus pausas (con emociones): solo dos de 2 golpes (1.111 s a 108 BPM) para que ninguna escena dure < 2.5 s:
  // antes de "Uno" (la promesa "3 PASOS"), antes de "Y guárdalo" (la segunda imagen de "variar") y antes de "¿Dudas o pedidos?"
  // ("SEPARA EL TUYO HOY" se lee 1.84 s antes del corte al cierre, que cae en golpe)
  'como-tomar-kefir': {voz: 'voz-como-tomar-kefir', frases: [['Uno', 5.51, 1.111], ['Y guárdalo', 26.97, 1.111], ['¿Dudas o pedidos?', 41.25, 1.111]]},
  'natural-vaca-cabra-ecocultivo': {voz: 'voz-natural-vaca-cabra', salida: 'voz-natural-vaca-cabra-ecocultivo', frases: [['¿Primera vez?', 37.99, 4.114], ['Con granola', 42.35, 1.071]],
    final: {voz: 'voz-natural-vaca-cabra-final-ecocultivo', tras: ['¿Y dónde los encuentras?', 50.2], frases: [['Aquí mismo', 1.55, 0.2], ['Comenta', 11.0, 0.696], ['Bio Tienda EcoCultivo', 17.6, 0.968]]}},
};
const producto = process.argv[2] ?? 'frutos-bosque';
if (!VOCES[producto]) throw new Error(`Uso: node scripts/espaciar-voz.mjs <${Object.keys(VOCES).join('|')}>`);
const {voz: VOZ, frases: FRASES, salida: SALIDA = VOZ, final: FINAL} = VOCES[producto]; // VOZ en ../assets/sfx/
const raiz = path.resolve(import.meta.dirname, '..');
const fuente = path.resolve(raiz, `../assets/sfx/${VOZ}.mp3`);
const salida = path.join(raiz, `public/audio/${SALIDA}-espaciada.mp3`);

// corte en el centro del silencio real más cercano a cada `aprox`
const cortesDe = (archivo, frases) => {
  const {stderr} = spawnSync('ffmpeg', ['-hide_banner', '-i', archivo, '-af', 'silencedetect=noise=-32dB:d=0.14', '-f', 'null', '-'], {encoding: 'utf8'});
  const ini = [...stderr.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]);
  const fin = [...stderr.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  const silencios = ini.map((a, i) => [a, fin[i]]);
  return frases.map(([frase, aprox, pausa]) => {
    const s = silencios.find(([a, b]) => aprox >= a - 0.15 && aprox <= b + 0.15);
    if (!s || s[1] - s[0] < 0.08 + 0.02) throw new Error(`Sin silencio útil antes de "${frase}" (≈${aprox} s)`);
    return {frase, t: (s[0] + s[1]) / 2, pausa};
  });
};
const cortes = cortesDe(fuente, FRASES);
if (FINAL) {
  espaciarConFinal();
  process.exit(0);
}

// segmentos de voz (cada uno de una copia de la entrada) + el silencio de la pausa entre ellos, concatenados
const n = cortes.length + 1, filtros = [`[0:a]aformat=sample_rates=44100:channel_layouts=stereo,asplit=${n}${Array.from({length: n}, (_, i) => `[x${i}]`).join('')}`], piezas = [];
cortes.forEach((c, i) => {
  const desde = i ? cortes[i - 1].t : 0;
  filtros.push(`[x${i}]atrim=${desde.toFixed(3)}:${c.t.toFixed(3)},asetpts=PTS-STARTPTS[v${i}]`, `anullsrc=r=44100:cl=stereo,atrim=0:${c.pausa}[p${i}]`);
  piezas.push(`[v${i}]`, `[p${i}]`);
});
filtros.push(`[x${cortes.length}]atrim=${cortes[cortes.length - 1].t.toFixed(3)},asetpts=PTS-STARTPTS[vf]`, `${[...piezas, '[vf]'].join('')}concat=n=${piezas.length + 1}:v=0:a=1[a]`);
const r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-i', fuente, '-filter_complex', filtros.join(';'), '-map', '[a]', '-c:a', 'libmp3lame', '-b:a', '256k', salida], {stdio: 'inherit'});
if (r.status !== 0) process.exit(1);
let corrimiento = 0;
for (const c of cortes) console.log(`"${c.frase}": corte en ${c.t.toFixed(3)} s · +${c.pausa} s · se corre ${(corrimiento += c.pausa).toFixed(2)} s`);
console.log(path.relative(raiz, salida));

// transcripción de la voz espaciada: cada palabra se corre la suma de las pausas de los cortes que quedan antes de su inicio
const original = path.join(raiz, `transcripts/${VOZ}.whisper.json`);
if (existsSync(original)) {
  const corre = (t) => cortes.filter((c) => t >= c.t).reduce((s, c) => s + c.pausa, 0);
  const r = (x) => Math.round(x * 1000) / 1000;
  const palabras = JSON.parse(readFileSync(original, 'utf8')).map((w) => ({...w, start: r(w.start + corre(w.start)), end: r(w.end + corre(w.start))}));
  const destino = path.join(raiz, `transcripts/${VOZ}-espaciada.whisper.json`);
  writeFileSync(destino, JSON.stringify(palabras));
  console.log(path.relative(raiz, destino));
}

/*
  Voz + final de otra voz: los tramos de la voz (con sus pausas) hasta el corte `tras`, y a continuación los tramos del final
  (con las suyas). La transcripción junta las dos: la de la voz original hasta el corte y la del final corrida a su sitio.
*/
function espaciarConFinal() {
  const fuenteFinal = path.resolve(raiz, `../assets/sfx/${FINAL.voz}.mp3`);
  const [{t: tras}] = cortesDe(fuente, [[FINAL.tras[0], FINAL.tras[1], 0]]);
  const cortesFinal = cortesDe(fuenteFinal, FINAL.frases);
  // tramos [entrada, desde, hasta, pausa después]
  const tramos = [];
  cortes.forEach((c, i) => tramos.push([0, i ? cortes[i - 1].t : 0, c.t, c.pausa]));
  tramos.push([0, cortes.at(-1)?.t ?? 0, tras, 0]);
  cortesFinal.forEach((c, i) => tramos.push([1, i ? cortesFinal[i - 1].t : 0, c.t, c.pausa]));
  tramos.push([1, cortesFinal.at(-1)?.t ?? 0, null, 0]);
  const cuenta = [tramos.filter((x) => !x[0]).length, tramos.filter((x) => x[0]).length], usados = [0, 0];
  const f = [0, 1].map((k) => `[${k}:a]aformat=sample_rates=44100:channel_layouts=stereo,asplit=${cuenta[k]}${Array.from({length: cuenta[k]}, (_, i) => `[x${k}_${i}]`).join('')}`);
  const piezas = [];
  tramos.forEach(([k, a, b, pausa], i) => {
    f.push(`[x${k}_${usados[k]++}]atrim=${a.toFixed(3)}${b === null ? '' : `:${b.toFixed(3)}`},asetpts=PTS-STARTPTS[v${i}]`);
    piezas.push(`[v${i}]`);
    if (pausa) {
      f.push(`anullsrc=r=44100:cl=stereo,atrim=0:${pausa}[p${i}]`);
      piezas.push(`[p${i}]`);
    }
  });
  f.push(`${piezas.join('')}concat=n=${piezas.length}:v=0:a=1[a]`);
  const r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-i', fuente, '-i', fuenteFinal, '-filter_complex', f.join(';'), '-map', '[a]', '-c:a', 'libmp3lame', '-b:a', '256k', salida], {stdio: 'inherit'});
  if (r.status !== 0) process.exit(1);
  // dónde queda en la salida un segundo de cada voz
  const enVoz = (t) => t + cortes.filter((c) => t >= c.t).reduce((s, c) => s + c.pausa, 0);
  const inicioFinal = enVoz(tras);
  const enFinal = (t) => inicioFinal + t + cortesFinal.filter((c) => t >= c.t).reduce((s, c) => s + c.pausa, 0);
  console.log(`Final pegado en ${inicioFinal.toFixed(3)} s (corte de la voz en ${tras.toFixed(3)} s)`);
  for (const c of cortesFinal) console.log(`"${c.frase}": +${c.pausa} s · queda en ${enFinal(c.t).toFixed(3)} s`);
  console.log(path.relative(raiz, salida));
  const red = (x) => Math.round(x * 1000) / 1000;
  const leer = (v) => JSON.parse(readFileSync(path.join(raiz, `transcripts/${v}.whisper.json`), 'utf8'));
  const palabras = [
    ...leer(VOZ).filter((w) => w.start < tras).map((w) => ({...w, start: red(enVoz(w.start)), end: red(w.end + enVoz(w.start) - w.start)})),
    ...leer(FINAL.voz).map((w) => ({...w, id: `f${w.id}`, start: red(enFinal(w.start)), end: red(w.end + enFinal(w.start) - w.start)})),
  ];
  const destino = path.join(raiz, `transcripts/${SALIDA}-espaciada.whisper.json`);
  writeFileSync(destino, JSON.stringify(palabras));
  console.log(path.relative(raiz, destino));
}
