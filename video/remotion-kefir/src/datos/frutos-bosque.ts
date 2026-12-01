/*
  KefirFrutosBosque · "Lee la etiqueta conmigo" (guion: ../GUION-FRUTOS-BOSQUE.md), con las escenas, subtítulos, cierre y
  cortes del frutado (escenas/frutado.tsx): imágenes IA por escena, título Anton + cintas, fotos reales con el mismo grade.
  Voz: voz-frutos-bosque-v2 espaciada (scripts/espaciar-voz.mjs: +1.1 s antes de "Mira", +1.7 s antes de "Lo hacemos",
  +1.2 s antes de "Separa", +1.1 s antes de "¿Dudas", +0.6 s antes de "Trialferi", +0.5 s antes de "Primero", "Segundo",
  "Tercero" y "Y sí"). Tiempos = segundos de esa voz
  (transcripts/voz-frutos-bosque-v2-espaciada.whisper.json: la transcripción de la voz original, corrida por frase).
  Música (public/audio/musica-frutos-bosque-edit.wav, la arma preparar-frutos-bosque.mjs): 120 BPM, golpe cada 0.5 s desde 0.0;
  sus 4 golpes de relleno son el 4·3·2·1, el groove entra en 2.0 con las 4 frutas y el golpe final cae en 46.0.
  Todos los cortes caen en golpes, en la pausa antes de su frase o hasta 0.13 s después de que empieza:
  4.0, 9.0, 14.0, 20.0, 24.0, 31.0, 34.5, 36.0. Ninguna escena dura menos de 2.5 s (el clip y la foto del shot son una sola escena).
*/
export const DURACION = 46.1; // "…con nosotros" termina en 44.61: el cierre llega hasta el golpe final de la música (46.0, un compás entero)
export const GOLPE_FINAL = 46.0;

export const T = {
  // E1 · gancho: un número por golpe y las 4 juntas cuando entra el groove ("4 FRUTOS · 1 BOTELLA" completo 1.5 s)
  cuenta: [0, 0.5, 1.0, 1.5],
  juntas: 2.0,
  // E2 · curiosidad ("Mira la etiqueta" 4.24; "más pedido" 6.24; "Casi nadie la lee" 7.04): zoom suave ×1.8 a la etiqueta (0.9 s),
  // fundido al PDF y 1.2 s en la etiqueta, y vuelta en 0.7 s
  e2: 4.0, zoom: 4.2, cerca: 5.1, subrayaE2: [5.2, 5.9] as [number, number], pedido: 6.24, alejar: 6.35, nadie: 7.04, lee: 7.25,
  // E3 · primero ("Primero:" 9.18; "100 % kéfir natural, no yogurt estilo kéfir" 10.0–13.86): tarjeta con la frase del PDF y su marcador
  e3: 9.0, tarjeta1: 9.25, subraya: [9.95, 13.4] as [number, number],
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
  e8: 36.0, dudas: 36.25, escribenos: 37.52, grupos: [[38.84, 39.65], [39.7, 40.18], [40.36, 41.2]] as [number, number][], marca: 42.12,
};

// cortes con splash de kéfir que cruza la pantalla: gancho → E2, E4 → E5 y ficha → E7
export const SPLASHES = [T.e2, T.e5, T.e7];

// el fotograma de la ficha completa (still out/frutos-bosque-ficha.png)
export const FOTO_FICHA = 30.4;

// Subtítulos del frutado en todo el video, salvo en el gancho y en la ficha completa
export const SIN_SUBTITULOS: [number, number][] = [[0, 3.95], [T.ficha, T.e7]];

export const COLOR = {
  vino: '#22101A', halo: '#4A1830', rosa: '#F2A7C3', fucsia: '#C2185B', azul: '#7FA7BA', hueso: '#FFF7F2',
  zarzamora: '#2B1030', arandano: '#1F2A55', frambuesa: '#B0123F', fresa: '#D7263D',
};

// orden de la cuenta del gancho; `luz` es el halo de cada fruta. En E4 se nombran al revés (fresa primero)
export const FRUTAS = [
  {id: 'zarzamora', src: 'img/frutos-bosque/fruta-zarzamora.png', fondo: COLOR.zarzamora, luz: '#6A2F73', ancho: 774, alto: 900},
  {id: 'arandano', src: 'img/frutos-bosque/fruta-arandano.png', fondo: COLOR.arandano, luz: '#4C66B8', ancho: 900, alto: 819},
  {id: 'frambuesa', src: 'img/frutos-bosque/fruta-frambuesa.png', fondo: COLOR.frambuesa, luz: '#F2527E', ancho: 871, alto: 900},
  {id: 'fresa', src: 'img/frutos-bosque/fruta-fresa.png', fondo: COLOR.fresa, luz: '#FF7A6B', ancho: 670, alto: 900},
] as const;

/*
  Etiqueta: recorte del frente del PDF (img/frutos-bosque/etiqueta-frente.png, 3166x4542, 1200 dpi) en [u0, v0, u1, v1].
  Cada tarjeta muestra una o dos líneas de la etiqueta, nítidas; la frase "no es yogurt" va partida en dos líneas para leerse grande.
  `fondo`: el color de la etiqueta en esa zona (blanco o el bloque negro de ingredientes).
*/
export const ETIQUETA = {src: 'img/frutos-bosque/etiqueta-frente.png', ancho: 3166, alto: 4542};
export type Tarjeta = {lineas: number[][]; ancho: number; fondo: string; marca: 'marcador' | 'subrayado'};
export const TARJETAS: Record<'frase' | 'stevia' | 'sello', Tarjeta> = {
  frase: {lineas: [[0.2, 0.548, 0.532, 0.596], [0.532, 0.548, 0.95, 0.596]], ancho: 780, fondo: '#FFFFFF', marca: 'marcador'},
  stevia: {lineas: [[0.41, 0.831, 0.765, 0.862]], ancho: 780, fondo: '#000000', marca: 'subrayado'},
  sello: {lineas: [[0.7, 0.612, 0.965, 0.694]], ancho: 600, fondo: '#FFFFFF', marca: 'marcador'},
};

/*
  Ficha completa estilo infografía: fb-ficha.png a pantalla completa (cover) con push-in lento desde 1.0, y cuatro datos
  (palabra grande en Anton rosa + texto chico) en el espacio libre a los lados de la botella, a ≥ 40 px de ella. A la derecha
  la columna llega hasta x 1032: dentro de la zona segura de TikTok (x ≤ 920) no queda espacio para un dato.
  `punto`: la zona de la etiqueta en fracciones de la imagen (medida sobre fb-ficha.png); la línea punteada termina ahí.
*/
export const FICHA = {src: 'img/fb-ficha.png', left: -2.12, top: 0, ancho: 1084.24, alto: 1920, centro: [540, 1000] as [number, number], push: 0.03};
// la botella en el cuadro (para el barrido de luz): x 0.31–0.70, y 0.29–0.83 de la imagen
export const BOTELLA = {x: 334, top: 557, ancho: 425, alto: 1037};
export const DATOS_FICHA = [
  // izquierda: x 72–288 (la botella, con el push-in, llega a x 328); derecha: x 809–1032 (la botella llega a x 769)
  {en: T.ficha, grande: '100%', chico: ['kéfir natural,', 'no es yogurt'], x: 72, y: 420, ancho: 216, der: false, punto: [0.492, 0.659]},
  {en: T.ficha + 0.25, grande: '4 frutos', chico: ['el color es', 'de la fruta'], x: 1032, y: 420, ancho: 223, der: true, punto: [0.632, 0.585]},
  {en: T.ficha + 0.5, grande: 'Alto', chico: ['en', 'probióticos ·', 'bajo en', 'lactosa'], x: 72, y: 1060, ancho: 216, der: false, punto: [0.5, 0.634]},
  {en: T.ficha + 0.75, grande: 'Stevia', chico: ['dulce, sin', 'conservantes', 'añadidos'], x: 1032, y: 1250, ancho: 223, der: true, punto: [0.505, 0.728]},
];

/*
  Efectos: [archivo de ../assets/sfx, segundo, volumen, duración máx., fundido de entrada]. Ningún golpe cae encima de una
  sílaba clave a volumen pleno: los que coinciden con una palabra van 6 dB abajo (×0.5) o ±2 frames corridos.
*/
export type Efecto = [string, number, number, number?, number?];
const f2 = 2 / 30;
export const EFECTOS: Efecto[] = [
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

/*
  Mezcla (scripts/mezcla.mjs, modo con `niveles`): voz normalizada a -14 LUFS; música a -24 LUFS bajo la voz y
  a -16 LUFS en el gancho y en el cierre sin voz (`altos`: tramos donde la música no baja aunque haya voz).
*/
export const MEZCLA = {voz: -14, musicaBajo: -24, musicaAlto: -16, altos: [[0, 3.95]] as [number, number][]};
