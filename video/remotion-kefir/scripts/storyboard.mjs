/*
  Storyboard: un PNG por escena, tomado en el segundo `foto` de cada escena (su frame más cargado).
  Uso: npm run storyboard            → los dos videos
       npm run storyboard natural    → solo una variante
       npm run storyboard natural 03 → solo las escenas cuyo id empieza por "03"
       npm run storyboard natural-vaca-cabra-ecocultivo 55.5:78.8 → secuenciador: solo ese tramo (desde:hasta[:paso], paso 1 s)
  Son fotos fijas (renderStill), no un render de video. --gl=angle es necesario por las escenas 3D.
  Composiciones sin `escenas` en sus props (KefirFrutosBosque): un fotograma cada PASO segundos con su tiempo,
  en una sola hoja → out/storyboard-<variante>.jpg (npm run storyboard frutos-bosque).
*/
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import {mkdirSync} from 'fs';
import {createRequire} from 'module';
import path from 'path';
import {VARIANTES} from './variantes.mjs';

const [soloVariante, soloEscena] = process.argv.slice(2);
const raiz = path.resolve(import.meta.dirname, '..');
const salida = path.join(raiz, 'storyboard');
mkdirSync(salida, {recursive: true});

const serveUrl = await bundle({entryPoint: path.join(raiz, 'src/index.ts'), publicDir: path.join(raiz, 'public')});
const chromiumOptions = {gl: 'angle'};

// Hoja de contacto: todas las escenas de un video en una sola imagen (sharp viene del proyecto de al lado).
async function hoja(archivos, destino) {
  const sharp = createRequire(path.join(raiz, '../node_modules/'))('sharp');
  const cols = Math.ceil(archivos.length / 2), W = 432, H = 768, g = 12;
  const piezas = await Promise.all(archivos.map(async (f, i) => ({input: await sharp(f).resize(W, H).toBuffer(), left: g + (i % cols) * (W + g), top: g + Math.floor(i / cols) * (H + g)})));
  await sharp({create: {width: g + cols * (W + g), height: g + 2 * (H + g), channels: 3, background: '#111111'}}).composite(piezas).jpeg({quality: 88}).toFile(destino);
  console.log(path.basename(destino));
}

// hoja por tiempo: un fotograma cada PASO s (centrado en cada tramo), con el segundo escrito encima
const PASO = 1.5;
async function hojaPorTiempo(variante, composition, tramo) {
  const sharp = createRequire(path.join(raiz, '../node_modules/'))('sharp');
  const dir = path.join(raiz, 'out/storyboard', variante);
  mkdirSync(dir, {recursive: true});
  const dur = composition.durationInFrames / composition.fps, piezas = [];
  const W = 270, H = 480, g = 8, cols = 9;
  const [desde, hasta, paso] = tramo ? [tramo[0], Math.min(tramo[1], dur), tramo[2] ?? 1] : [0, dur, PASO];
  const tiempos = Array.from({length: Math.ceil((hasta - desde) / paso)}, (_, i) => Math.min(dur - 0.05, desde + i * paso + paso / 2));
  for (const [i, seg] of tiempos.entries()) {
    const output = path.join(dir, `${seg.toFixed(2)}.jpg`);
    await renderStill({composition, serveUrl, output, frame: Math.round(seg * composition.fps), chromiumOptions, scale: 0.25, imageFormat: 'jpeg', jpegQuality: 85});
    const left = g + (i % cols) * (W + g), top = g + Math.floor(i / cols) * (H + g);
    piezas.push({input: output, left, top}, {input: Buffer.from(`<svg width="92" height="32"><rect width="92" height="32" fill="#000"/><text x="8" y="23" font-size="20" font-family="Helvetica" fill="#ff0">${seg.toFixed(2)}</text></svg>`), left, top});
  }
  const destino = path.join(raiz, `out/storyboard-${variante}${tramo ? `-${desde}-${hasta}` : ''}.jpg`);
  await sharp({create: {width: g + cols * (W + g), height: g + Math.ceil(tiempos.length / cols) * (H + g), channels: 3, background: '#111111'}}).composite(piezas).jpeg({quality: 86}).toFile(destino);
  console.log(path.relative(raiz, destino), `· ${tiempos.length} fotogramas`);
}

for (const [variante, {id}] of Object.entries(VARIANTES)) {
  if (soloVariante && soloVariante !== variante) continue;
  const hechas = [];
  const composition = await selectComposition({serveUrl, id, chromiumOptions});
  if (!composition.props.escenas) {
    await hojaPorTiempo(variante, composition, soloEscena?.includes(':') ? soloEscena.split(':').map(Number) : undefined);
    continue;
  }
  for (const e of composition.props.escenas) {
    if (soloEscena && !e.id.startsWith(soloEscena)) continue;
    for (const [i, seg] of e.foto.entries()) {
      const nombre = `${variante}-${e.id}${e.foto.length > 1 ? `-${i + 1}` : ''}.png`;
      await renderStill({composition, serveUrl, output: path.join(salida, nombre), frame: Math.min(composition.durationInFrames - 1, Math.round(seg * composition.fps)), chromiumOptions});
      console.log(nombre, `· ${seg.toFixed(2)} s`);
      hechas.push(path.join(salida, nombre));
    }
  }
  if (!soloEscena) await hoja(hechas, path.join(salida, `_hoja-${variante}.jpg`));
}
