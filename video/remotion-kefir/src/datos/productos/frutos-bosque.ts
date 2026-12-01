import type {Caption} from '@remotion/captions';
import captions from '../captions-frutos-bosque.json';
import {PALETAS} from '../../tema';
import type {Efecto, ProductoVideo, Tiempos} from './tipos';

/*
  Kéfir Frutos del bosque (vaca, 475 ml) · "Lee la etiqueta conmigo" (guion: ../../../../GUION-FRUTOS-BOSQUE.md).
  Primer producto de la plantilla VideoProducto. Composición: KefirFrutosBosque.
  Voz: voz-frutos-bosque-v2 espaciada (scripts/espaciar-voz.mjs: +1.1 s antes de "Mira", +1.7 s antes de "Lo hacemos",
  +1.2 s antes de "Separa", +1.1 s antes de "¿Dudas", +0.6 s antes de "Trialferi", +0.5 s antes de "Primero", "Segundo",
  "Tercero" y "Y sí"). Tiempos = segundos de esa voz
  (transcripts/voz-frutos-bosque-v2-espaciada.whisper.json: la transcripción de la voz original, corrida por frase).
  Música (public/audio/musica-frutos-bosque-edit.wav, la arma preparar-frutos-bosque.mjs): 120 BPM, golpe cada 0.5 s desde 0.0;
  sus 4 golpes de relleno son el 4·3·2·1, el groove entra en 2.0 con las 4 frutas y el golpe final cae en 46.0.
  Todos los cortes caen en golpes, en la pausa antes de su frase o hasta 0.13 s después de que empieza:
  4.0, 9.0, 14.0, 20.0, 24.0, 31.0, 34.5, 36.0. Ninguna escena dura menos de 2.5 s (el clip y la foto del shot son una sola escena).
*/
const T: Tiempos = {
  // E1 · gancho: un número por golpe y las 4 juntas cuando entra el groove ("4 FRUTOS · 1 BOTELLA" completo 1.5 s)
  cuenta: [0, 0.5, 1.0, 1.5],
  juntas: 2.0,
  // E2 · curiosidad ("Mira la etiqueta" 4.24; "más pedido" 6.24; "Casi nadie la lee" 7.04): zoom suave ×1.8 a la etiqueta (0.9 s),
  // fundido al PDF y 1.2 s en la etiqueta, y vuelta en 0.7 s
  e2: 4.0, zoom: 4.2, cerca: 5.1, subrayaE2: [5.2, 5.9], pedido: 6.24, alejar: 6.35, nadie: 7.04, lee: 7.25,
  // E3 · primero ("Primero:" 9.18; "100 % kéfir natural, no yogurt estilo kéfir" 10.0–13.86): tarjeta con la frase del PDF y su marcador
  e3: 9.0, tarjeta1: 9.25, subraya: [9.95, 13.4],
  // E4 · segundo ("Segundo:" 14.44; fresa 16.78, frambuesa 17.32, arándano 18.06, zarzamora 18.75): corte a cada fruta IA
  e4: 14.0, frutas: [16.78, 17.32, 18.06, 18.75],
  // E5 · tercero ("Tercero:" 20.38; "probióticos vivos" 21.66): zoom ×2.2 a los 3 íconos de la etiqueta real y salen las tarjetas
  e5: 20.0, zoomIconos: 21.2, stickers: [21.5, 21.8, 22.1],
  // E6 · objeción ("Y sí, es dulce…" 24.72): tarjeta stevia 1.5 s → tarjeta del sello 1.9 s → ficha completa (4 datos a medio
  // golpe; completa 2.2 s antes del corte a E7)
  e6: 24.0, stevia: 24.9, sello: 25.6, ficha: 27.5, brillo: 28.8,
  // E7 · el clip (3.5 s a velocidad real, el chorro hasta llenar el vaso) en "Lo hacemos a mano, por lotes" (30.94–32.65) y la pausa
  // que le sigue; la foto con el shot en "…el tuyo" (34.07–34.84) hasta "¿Dudas"
  e7: 31.0, textoMano: 31.05, lotes: 31.9, foto: 34.5,
  // E8 · cierre desde "¿Dudas o pedidos?" (36.20): número por grupos (941 38.84 · 462 39.70 · 492 40.36) y "TRIALFERI" (42.12)
  e8: 36.0, dudas: 36.25, escribenos: 37.52, grupos: [[38.84, 39.65], [39.7, 40.18], [40.36, 41.2]], marca: 42.12,
};

// cortes con splash de kéfir que cruza la pantalla: gancho → E2, E4 → E5 y ficha → E7
const SPLASHES = [T.e2, T.e5, T.e7];

const COLOR = {
  vino: '#22101A', rosa: '#F2A7C3', fucsia: '#C2185B', azul: '#7FA7BA', hueso: '#FFF7F2', titulo: PALETAS.mora.subtitulo!, acentoCierre: '#FF8FBF', tono: 'mora' as const,
  ola: PALETAS.fresa.luz, zoomCierre: PALETAS.frutos.luz,
};
const FRUTA = {zarzamora: '#2B1030', arandano: '#1F2A55', frambuesa: '#B0123F', fresa: '#D7263D'};

// orden de la cuenta del gancho; `luz` es el halo de cada fruta. En E4 se nombran al revés (fresa primero)
const CUENTA = [
  {id: 'zarzamora', src: 'img/frutos-bosque/fruta-zarzamora.png', fondo: FRUTA.zarzamora, luz: '#6A2F73', ancho: 774, alto: 900},
  {id: 'arandano', src: 'img/frutos-bosque/fruta-arandano.png', fondo: FRUTA.arandano, luz: '#4C66B8', ancho: 900, alto: 819},
  {id: 'frambuesa', src: 'img/frutos-bosque/fruta-frambuesa.png', fondo: FRUTA.frambuesa, luz: '#F2527E', ancho: 871, alto: 900},
  {id: 'fresa', src: 'img/frutos-bosque/fruta-fresa.png', fondo: FRUTA.fresa, luz: '#FF7A6B', ancho: 670, alto: 900},
];

/*
  Efectos: [archivo de ../assets/sfx, segundo, volumen, duración máx., fundido de entrada]. Ningún golpe cae encima de una
  sílaba clave a volumen pleno: los que coinciden con una palabra van 6 dB abajo (×0.5) o ±2 frames corridos.
*/
const f2 = 2 / 30;
const EFECTOS: Efecto[] = [
  // E1: un golpe por número y la salpicadura con las 4 juntas
  ...T.cuenta.map((t, i): Efecto => ['cuenta-golpe', t, i ? 0.42 : 0.5]),
  ['splash', T.juntas - 0.04, 0.34],
  ['impacto', T.juntas - 0.02, 0.22],
  // cortes con splash de kéfir (el de gancho → E2 cae sobre "Mira la etiqueta": va 6 dB abajo)
  ...SPLASHES.map((t, i): Efecto => ['splash', t - 0.2, i ? 0.3 : 0.16, 1.0]),
  // E2: zoom suave a la etiqueta, brillo sobre "Alto en probióticos", sello, vuelta al plano y golpe del título
  ['zoom-in', T.zoom + 0.1, 0.18],
  ['brillo-luz', T.subrayaE2[0] - 0.05, 0.16],
  ['sticker-pop', T.pedido + f2, 0.22],
  ['woosh', T.alejar - 0.1, 0.16],
  ['impacto', T.nadie - 0.02, 0.18],
  ['sticker-pop', T.lee, 0.16],
  // E3 entra con whip; la tarjeta aparece con zoom-in
  ['whip', T.e3 - 0.14, 0.3],
  ['zoom-in', T.tarjeta1 - 0.1, 0.24],
  // E4 entra con la ola; un corte por fruta nombrada (su palabra es la clave: el pop va a la mitad y un pelo antes)
  ['woosh', T.e4 - 0.2, 0.15],
  ...T.frutas.map((t): Efecto => ['pop', t - 0.06, 0.16]),
  // E5 entra con whip; zoom a los íconos y las 3 tarjetas al golpe
  ['whip', T.e5 - 0.14, 0.26],
  ['zoom-in', T.zoomIconos - 0.08, 0.26],
  ...T.stickers.map((t): Efecto => ['sticker-pop', t, 0.24]),
  // E6 entra con whip; tarjeta stevia, paso al sello y ficha completa con sus 4 datos uno a uno y el barrido de luz
  ['whip', T.e6 - 0.14, 0.3],
  ['zoom-in', T.e6 + 0.05, 0.24],
  ['woosh', T.sello - 0.08, 0.12],
  ['sticker-pop', T.sello + 0.1, 0.2],
  ...[0, 0.25, 0.5, 0.75].map((d): Efecto => ['sticker-pop', T.ficha + d + f2, 0.2]),
  ['brillo-luz', T.brillo - 0.05, 0.3],
  // E7 entra con el splash; el chorro y el vaso que se apoya en el corte a la foto
  ['vertido', T.e7, 0.26, 1.9],
  ['vertido', T.e7 + 1.6, 0.24, 1.9, 0.35],
  ['vertido', T.e7 + 3.2, 0.2, 0.8, 0.3],
  ['sticker-pop', T.lotes, 0.18],
  ['whip', T.foto - 0.14, 0.24],
  ['vaso-shot', T.foto - 0.05, 0.4],
  // E8 entra con zoom en "¿Dudas o pedidos?"; teclado al dictar el número y el logo brilla con "TRIALFERI"
  ['woosh', T.e8 - 0.26, 0.17],
  ['impacto', T.e8 - 0.02, 0.3],
  ['pop', T.escribenos, 0.12],
  ...T.grupos.map(([a, b]): Efecto => ['teclado-rapido', a, 0.2, b - a + 0.05]),
  ['brillo-luz', T.marca - 0.08, 0.26],
  ['impacto', T.marca - 0.02, 0.36],
];

export const frutosBosque: ProductoVideo = {
  id: 'frutos-bosque',
  duracion: 46.1, // "…con nosotros" termina en 44.61: el cierre llega hasta el golpe final de la música (46.0, un compás entero)
  voz: 'audio/voz-frutos-bosque-v2-espaciada.mp3',
  musica: 'audio/musica-frutos-bosque-edit.wav',
  captions: captions as Caption[],
  T,
  splashes: SPLASHES,
  // subtítulos del frutado en todo el video, salvo en el gancho y en la ficha completa
  sinSubtitulos: [[0, 3.95], [T.ficha, T.e7]],
  fotoFicha: 30.4,
  color: COLOR,
  // recorte del frente del PDF (img/frutos-bosque/etiqueta-frente.png, 3166x4542, 1200 dpi)
  etiqueta: {src: 'img/frutos-bosque/etiqueta-frente.png', ancho: 3166, alto: 4542},

  gancho: {cuenta: CUENTA, juntas: 'img/frutos-bosque/gancho-juntas.webp', titulo: {l1: '4 frutos', l2: '1 botella', tam1: 190, resalta: '4'}},
  curiosidad: {
    fondo: 'img/fb-botella-sola.png', capa: 'img/frutos-bosque/fb-botella-sola-capa.png',
    // "Alto en probióticos" + "(100% kéfir natural, no es yogurt estilo kéfir)": centro (0.485, 0.598) y ancho de la frase (0.31)
    zona: [0.485, 0.598], anchoZona: 0.31,
    // la misma zona en el PDF (centro u 0.575, v 0.53; la frase mide 0.734 del ancho), calzada con la botella en el zoom máximo
    zonaPdf: [0.15, 0.455, 0.99, 0.62], centroPdf: [0.575, 0.53], anchoPdf: 0.734,
    // "Alto en probióticos": la cinta de la etiqueta en u 0.35–0.92, v 0.476–0.517
    resalte: {u0: 0.35, v0: 0.476, ancho: 0.57, alto: 0.041, subrayado: 0.52, vSubrayado: 0.522},
    sello: ['EL MÁS', 'PEDIDO'], titulo: {l1: 'Casi nadie', l2: 'la lee', tam1: 150, tam2: 104, rosa1: true}, cinta: 'Lee la etiqueta',
  },
  primero: {
    fondo: 'img/fb-textura-vertido.png', titulo: {l1: 'No es', l2: 'yogurt'},
    // la frase "no es yogurt" va partida en dos líneas para leerse grande
    tarjeta: {lineas: [[0.2, 0.548, 0.532, 0.596], [0.532, 0.548, 0.95, 0.596]], ancho: 780, fondo: '#FFFFFF', marca: 'marcador'},
  },
  segundo: {
    base: 'img/frutos-bosque/gancho-juntas.webp', titulo: {l1: 'El color es', l2: 'de la fruta', tam1: 150},
    // en el orden en que la voz las nombra: fresa, frambuesa, arándano y zarzamora
    cortes: [3, 2, 1, 0].map((i) => ({id: CUENTA[i].id, src: `img/frutos-bosque/ia-${CUENTA[i].id}.webp`, fondo: CUENTA[i].fondo, luz: CUENTA[i].luz})),
  },
  tercero: {
    foto: 'img/frutos-bosque/foto-espalda.jpg', titulo: {l1: 'Probióticos', l2: 'vivos', tam1: 150},
    iconos: [0.48 * 1080, 0.72 * 1920], // centro de los 3 íconos en la foto
    tarjetas: [
      {txt: ['Rico en', 'probióticos', 'vivos'], icono: 'racimo', x0: 0.3},
      {txt: ['Mezcla de', 'superfrutos'], icono: 'img/frutos-bosque/icono-superfrutos.png', x0: 0.49},
      {txt: ['Bajo en', 'lactosa'], icono: 'img/frutos-bosque/icono-bajo-lactosa.png', x0: 0.66},
    ],
  },
  objecion: {
    fondo: 'img/fb-stevia.png',
    paso1: {titulo: {l1: 'Con', l2: 'stevia'}, tarjeta: {lineas: [[0.41, 0.831, 0.765, 0.862]], ancho: 780, fondo: '#000000', marca: 'subrayado'}},
    paso2: {titulo: {l1: 'Sin conservantes', l2: 'añadidos', tam1: 104, tam2: 150}, tarjeta: {lineas: [[0.7, 0.612, 0.965, 0.694]], ancho: 600, fondo: '#FFFFFF', marca: 'marcador'}},
  },
  /*
    Ficha completa estilo infografía: fb-ficha.png a pantalla completa (cover) con push-in lento desde 1.0, y cuatro datos
    (palabra grande en Anton rosa + texto chico) en el espacio libre a los lados de la botella, a ≥ 40 px de ella. A la derecha
    la columna llega hasta x 1032: dentro de la zona segura de TikTok (x ≤ 920) no queda espacio para un dato.
    `punto`: la zona de la etiqueta en fracciones de la imagen (medida sobre fb-ficha.png); la línea punteada termina ahí.
  */
  ficha: {
    src: 'img/fb-ficha.png', left: -2.12, top: 0, ancho: 1084.24, alto: 1920, centro: [540, 1000], push: 0.03,
    botella: {x: 334, top: 557, ancho: 425, alto: 1037}, // x 0.31–0.70, y 0.29–0.83 de la imagen
    titulo: {numero: '4', resto: 'FRUTOS EN 1'},
    datos: [
      // izquierda: x 72–288 (la botella, con el push-in, llega a x 328); derecha: x 809–1032 (la botella llega a x 769)
      {en: T.ficha, grande: '100%', chico: ['kéfir natural,', 'no es yogurt'], x: 72, y: 420, ancho: 216, der: false, punto: [0.492, 0.659]},
      {en: T.ficha + 0.25, grande: '4 frutos', chico: ['el color es', 'de la fruta'], x: 1032, y: 420, ancho: 223, der: true, punto: [0.632, 0.585]},
      {en: T.ficha + 0.5, grande: 'Alto', chico: ['en', 'probióticos ·', 'bajo en', 'lactosa'], x: 72, y: 1060, ancho: 216, der: false, punto: [0.5, 0.634]},
      {en: T.ficha + 0.75, grande: 'Stevia', chico: ['dulce, sin', 'conservantes', 'añadidos'], x: 1032, y: 1250, ancho: 223, der: true, punto: [0.505, 0.728]},
    ],
  },
  servido: {clip: 'clips/frutos-bosque-servido.mp4', titulo: {l1: 'Hecho a mano', tam1: 140, resalta: 'mano'}, cinta: 'Por lotes', foto: 'img/frutos-bosque/foto-shot.jpg'},
  cierre: {fondo: 'img/fb-cierre.png', lineas: ['¿Dudas o', 'pedidos?'], resalta: 'pedidos', whatsapp: 'Escríbenos por WhatsApp', numero: ['941', '462', '492']},

  efectos: EFECTOS,
  /*
    Mezcla (scripts/mezcla.mjs, modo con `niveles`): voz normalizada a -14 LUFS; música a -24 LUFS bajo la voz y
    a -16 LUFS en el gancho y en el cierre sin voz (`altos`: tramos donde la música no baja aunque haya voz).
  */
  mezcla: {voz: -14, musicaBajo: -24, musicaAlto: -16, altos: [[0, 3.95]]},
};
