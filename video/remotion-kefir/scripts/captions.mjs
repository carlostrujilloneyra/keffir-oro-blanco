/*
  Convierte la transcripción de Whisper (transcripts/<voz>.whisper.json, hecha con
  `npx hyperframes transcribe <voz> -e whisper -m medium -l es`) al formato Caption de Remotion.
  Whisper pega palabras a los signos y oye mal algunas: aquí se corrigen a mano.
  Los cortes de palabras pegadas y los grupos del número de WhatsApp salen de los silencios reales (silencios.mjs), no de Whisper.
*/
import {readFileSync, writeFileSync} from 'fs';
import {VARIANTES} from './variantes.mjs';

const arreglos = {
  natural: {
    '100%': [['100 %']],
    'yogurt,': [['yogurt...']],
    'granolas,': [['granola,']],
    'fácil.¿Primera': [['fácil.', 33.83, 34.2], ['¿Primera', 34.51, 34.94]],
    '941-462-492.': [['941', 46.86, 47.5], ['462', 47.68, 48.6], ['492', 48.79, 49.73]],
  },
  frutado: {
    '¿Fresa,': [['Fresa,']],
    'chocolate?¿Cuál': [['chocolate...', 2.76, 3.62], ['¿cuál', 3.93, 4.11]],
    kefir: [['kéfir']],
    Cde: [['C', 14.29, 14.4], ['de', 14.4, 14.54]],
    Yel: [['Y', 19.18, 19.25], ['el', 19.25, 19.32]],
    'pedido,': [['pedido:']],
    'botella.¿Antojo': [['botella.', 23.3, 23.9], ['¿Antojo', 24.24, 24.52]],
    'quillabamba.': [['Quillabamba.']],
    estevia: [['stevia']],
    Solo: [['Solo,']],
    '941-462-492.': [['941', 37.46, 38.43], ['462', 38.6, 39.46], ['492', 39.64, 40.57]],
  },
  'natural-ecocultivo': {
    '100%': [['100 %']],
    Yel: [['Y', 25.82, 25.88], ['el', 25.88, 25.95]],
    'fácil.¿Dónde': [['fácil.', 29.78, 30.26], ['¿Dónde', 30.46, 30.78]],
    Biotienda: [['Bio Tienda']],
    'Ecocultivo.': [['EcoCultivo.']],
    '11,': [['once,']],
    '577.¿Cómo': [['577.', 39.13, 39.76], ['Como', 40.0, 40.3]],
    'lotes?': [['lotes...']],
    Pregunta: [['pregunta']],
    '950-172-732.': [['950', 44.19, 44.85], ['172', 45.03, 45.89], ['732', 46.07, 47.08]],
  },
  'frutado-ecocultivo': {
    'añadidos.¿Cuál': [['añadidos.', 2.34, 2.97], ['¿Cuál', 3.22, 3.51]],
    verdad: [['verdad,']],
    'verdad,': [['verdad:']],
    fondo: [['Fundo']],
    'Isidro.': [['Isidro...']],
    Las: [['las']],
    'eco-cultivo': [['EcoCultivo,']],
    Cde: [['C', 18.54, 18.6], ['de', 18.6, 18.65]],
    Ychocolate: [['Y', 25.91, 26.0], ['chocolate,', 26.0, 26.55]],
    'quillabamba.': [['Quillabamba.']],
    'stevia.¿Y': [['stevia.', 30.13, 30.66], ['¿Y', 30.92, 30.94]],
    Biotienda: [['Bio Tienda']],
    'Eco-Cultivo,': [['EcoCultivo:']],
    '11,': [['once,']],
    'pídelo.': [['pídelo...']],
    '950-172-732.': [['950', 45.15, 45.93], ['172', 46.12, 47.03], ['732', 47.15, 48.13]],
  },
  // voz-frutos-bosque-v2-espaciada (scripts/espaciar-voz.mjs). Su transcripción es la de la voz original
  // (transcripts/voz-frutos-bosque-v2.whisper.json) con cada frase corrida lo que la movió el espaciado: Whisper sobre la voz
  // espaciada se atrasaba hasta 0.6 s al final. Los grupos del número salen de la envolvente de la voz.
  'frutos-bosque': {
    kefir: [['kéfir']],
    'kefir.': [['kéfir.']],
    '100%': [['100 %']],
    yogurte: [['yogurt']],
    'Primero,': [['Primero:']],
    'Segundo,': [['Segundo:']],
    'Tercero,': [['Tercero:']],
    'fruta.': [['fruta:']],
    'Ysí,': [['Y', 24.72, 24.85], ['sí,', 24.85, 25.14]],
    'lotes.¿Separa': [['lotes.', 32.22, 32.65], ['Separa', 34.07, 34.45]],
    'tuyo?¿Dudas': [['tuyo.', 34.63, 34.84], ['¿Dudas', 36.2, 36.64]],
    '941-462-492.': [['941', 38.84, 39.65], ['462', 39.7, 40.18], ['492.', 40.36, 41.2]],
    'Trialferi.': [['TRIALFERI.']],
  },
  // voz-natural-vaca-cabra-espaciada (+4.114 s antes de "¿Primera vez?" y +1.071 s antes de "Con granola"). Las claves `texto@inicio` corrigen una sola aparición
  // de una palabra repetida ("negra" del cierre). Los grupos del número salen de los silencios de la voz espaciada.
  'natural-vaca-cabra': {
    'Primero,': [['Primero:']],
    'Segundo,': [['Segundo:']],
    'Tercero,': [['Tercero:']],
    Yel: [['Y', 17.62, 17.72], ['el', 17.72, 17.82]],
    '100%': [['100 %']],
    'quirúrgico.¿Primera': [['quirúrgico.', 37.09, 37.86], ['¿Primera', 42.234, 42.674]],
    'granolas,': [['granola,']],
    'lotes.¿Separa': [['lotes.', 53.575, 54.015], ['Separa', 54.225, 54.625]],
    'hoy?': [['hoy.']],
    'Comenta,': [['Comenta:']],
    'negra@56.235': [['¿negra']],
    'dorada,': [['dorada?']],
    '941-462-492.': [['941', 58.715, 59.285], ['462', 59.415, 60.285], ['492.', 60.465, 61.395]],
    'Trialferi,': [['TRIALFERI...', 61.625, 62.235]],
  },
  // voz-natural-vaca-cabra-ecocultivo-espaciada: la de arriba hasta "hoy." y el final de la tienda, con "escríbenos" (scripts/espaciar-voz.mjs).
  // Los cortes de palabras pegadas, los grupos del número y el fin de "cuida" salen de los silencios de la voz final.
  'natural-vaca-cabra-ecocultivo': {
    'Primero,': [['Primero:']],
    'Segundo,': [['Segundo:']],
    'Tercero,': [['Tercero:']],
    Yel: [['Y', 17.62, 17.72], ['el', 17.72, 17.82]],
    '100%': [['100 %']],
    'quirúrgico.¿Primera': [['quirúrgico.', 37.09, 37.86], ['¿Primera', 42.234, 42.674]],
    'granolas,': [['granola,']],
    'lotes.¿Separa': [['lotes.', 53.575, 54.015], ['Separa', 54.225, 54.625]],
    'hoy?': [['hoy.']],
    Biotienda: [['Bio Tienda']],
    'Ecocultivo.': [['EcoCultivo...']],
    'Surquillo.': [['Surquillo...']],
    Cayel: [['calle', 61.97, 62.15], ['El', 62.15, 62.31]],
    '1159,': [['1159...']],
    tienda: [['Tienda']],
    '577.': [['577.', 65.31, 66.43]],
    'Comenta,¿negra': [['Comenta:', 67.476, 67.95], ['¿negra', 68.124, 68.626]],
    Yescríbenos: [['Y', 69.546, 69.67], ['escríbenos', 69.67, 70.636]],
    '950-172-732.': [['950', 70.846, 71.533], ['172', 71.728, 72.581], ['732.', 72.732, 73.773]],
    Te: [['te']],
    'cuida.': [['cuida.', 76.894, 77.12]],
  },
  // voz-como-tomar-kefir-espaciada (+1.111 s antes de "Uno", de "Y guárdalo" y de "¿Dudas"). Los cortes de palabras pegadas y los
  // grupos del número salen de los silencios de la voz espaciada.
  'como-tomar-kefir': {
    'Uno,': [['Uno:']],
    'Dos,': [['Dos:']],
    'Tres,': [['Tres:']],
    Ysirve: [['Y', 13.961, 14.05], ['sirve', 14.05, 14.301]],
    'tolerancia.¿Quieres': [['tolerancia.', 22.921, 23.894], ['¿Quieres', 24.171, 24.441]],
    Yguárdalo: [['Y', 29.321, 29.4], ['guárdalo', 29.4, 29.902]],
    'hoy.¿Dudas': [['hoy.', 43.082, 43.317], ['¿Dudas', 44.731, 45.043]],
    '941-462-492.': [['941', 47.113, 47.852], ['462', 48.033, 48.923], ['492.', 49.122, 50.039]],
    'Trialferi,': [['TRIALFERI...', 50.316, 50.933]],
  },
};

for (const [variante, {voz}] of Object.entries(VARIANTES)) {
  const palabras = JSON.parse(readFileSync(`transcripts/${voz}.whisper.json`, 'utf8'));
  const fix = arreglos[variante];
  const out = [];
  for (const p of palabras) {
    const partes = fix[`${p.text}@${p.start}`] ?? fix[p.text] ?? [[p.text]];
    for (const [text, a = p.start, b = p.end] of partes)
      out.push({text: (out.length ? ' ' : '') + text, startMs: Math.round(a * 1000), endMs: Math.round(b * 1000), timestampMs: Math.round(((a + b) / 2) * 1000), confidence: null});
  }
  writeFileSync(`src/datos/captions-${variante}.json`, JSON.stringify(out, null, 1));
  console.log(variante, out.length, 'palabras ·', out.map((c) => c.text.trim()).join(' '));
}
