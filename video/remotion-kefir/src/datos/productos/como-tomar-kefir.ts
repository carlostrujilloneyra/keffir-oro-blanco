import type {Caption} from '@remotion/captions';
import captions from '../captions-como-tomar-kefir.json';
import {IconoEspiga, IconoFresa, IconoHoja, IconoLactosa, IconoNuez, IconoProbioticos} from '../../componentes/Iconos';
import type {TarjetaVidrio} from '../../componentes/TarjetasVidrio3D';
import type {Efecto, VideoEscenasDatos} from './tipos';

/*
  Cómo tomar kéfir · kéfir natural de vaca 1 L · "¿Primera vez con kéfir?"
  Guion: video/videos/como-tomar-kefir/GUION.md. Composición: KefirComoTomar (secuenciador VideoEscenas).
  Voz: voz-como-tomar-kefir espaciada (scripts/espaciar-voz.mjs como-tomar-kefir): +1.111 s (2 golpes) antes de "Uno" (la
  promesa dura ≥ 2.5 s), antes de "Y guárdalo" (la segunda imagen de "variar" dura 2.5 s) y antes de "¿Dudas o pedidos?"
  ("SEPARA EL TUYO HOY" se lee 1.84 s). Tiempos = segundos de esa voz (transcripts/voz-como-tomar-kefir-espaciada.whisper.json).
  Música: musica-kefir.mp3 hasta 54.7 s (preparar-como-tomar-kefir.mjs; repite los 2 golpes del corte al cierre), 108 BPM,
  golpe cada 0.5556 s (src/datos/golpes-como-tomar-kefir.json); su groove termina en el golpe 53.92, 1.05 s después de
  "…con nosotros" (52.87).
  Cortes en golpes, en la pausa antes de su frase: 3.912 · 6.691 · 16.136 · 20.581 · 23.914 · 26.414 (contratiempo: las
  dos imágenes de "variar" duran 2.5 s) · 28.915 · 36.138 (con "Lo tienes" ya dicho: "bajo en lactosa" se lee 1.6 s) · 44.472.
  Posiciones en px del cuadro 1080x1920 (las imágenes 1536x2720 en cover: x = u·1084 − 2, y = v·1920).
*/
export const T = {
  // 1 · gancho: "¿Primera vez con kéfir?" 0.07–1.46 · "No empieces con un vaso entero" 1.87–3.86
  primera: 0.07, kefir: 1.06, golpe: 1.134, no: 1.87, vaso: 3.02,
  // 2 · promesa: "Hazlo en tres pasos" 3.99–5.54 y la pausa agregada; la cuenta 1 · 2 · 3 en los golpes
  e2: 3.912, tres: 4.58, pasos: 4.99, cuenta: [5.024, 5.579, 6.135],
  // 3 · paso 1: "Uno" 6.78 · "mueve o agita" 7.05 · "despacio" 8.71 · "de un lado a otro" 9.86–11.22 · "burbujas" 11.6 ·
  // "está vivo" 13.22 · "Y sirve" 13.96 · "shot" 14.45 · "30" 14.9–15.28 · "mililitros" hasta 16.25
  e3: 6.691, uno: 6.781, mueve: 7.3, agita: 7.53, despacio: 8.71, lado: 9.86, burbujas: 11.6, vivo: 13.22, sirve: 13.96, shot: 14.45, treinta: 15.28,
  // 4 · paso 2: "Dos" 16.38 · "mañana" 17.45 · "en ayunas" 18.31 · "y otro en la noche" 19.14–20.35
  e4: 16.136, dos: 16.381, manana: 17.45, ayunas: 18.31, otro: 19.14, cambio: [18.95, 19.75] as [number, number],
  // 5 · paso 3: "Tres" 20.6 · "aumenta" 20.91 · "poco a poco" 21.48–22.36 · "según tu tolerancia" 22.36–23.89
  e5: 20.581, tresN: 20.6, aumenta: 20.91, poco: 21.48, escalones: [21.48, 21.8, 22.1, 22.36], segun: 22.36, tolerancia: 22.92,
  // 6 · variar: "¿Quieres variar?" 24.17 · "frutas" 25.9 · "cereales" 26.8 · "frutos secos" 27.17
  e6: 23.914, variar: 24.17, frutas: 25.9, e7: 26.414, cereales: 26.8, secos: 27.17,
  // 8 · cuidado: "Y guárdalo" 29.32 · "frío" 29.9 · "bien cerrado" 30.7 · "lejos de la luz" 31.37–32.68 · "Es rico en" 32.81 · "probióticos vivos" 33.25 · "bajo en lactosa" 34.54
  e8: 28.915, guardalo: 29.35, frio: 29.9, cerrado: 30.7, rico: 32.85, lactosa: 34.54,
  // 9 · dos tamaños y urgencia: "dos tamaños" 36.54 · "litro" 37.74 · "475" 38.33 · "Como lo hacemos" 40.95 · "por lotes" 41.67 · "separa" 42.63
  e9: 36.138, tamanos: 36.54, litro: 37.74, ml475: 38.33, hacemos: 40.95, lotes: 41.67, separa: 42.63,
  // 10 · cierre (+1.111 s de pausa antes de "¿Dudas"): "¿Dudas o pedidos?" 44.73 · "Escríbenos" 46.0 · número 47.11–50.04 · "TRIALFERI" 50.32
  e10: 44.472, dudas: 44.731, escribenos: 46.001, grupos: [[47.113, 47.852], [48.033, 48.923], [49.122, 50.039]] as [number, number][], marca: 50.316,
};

export const C = {tinta: '#0B1626', azul: '#8AD2FF', fondo: '#08111E'};
const IMG = (f: string) => `img/como-tomar-kefir/${f}`;
const FOTO = (n: string) => ({fondo: IMG(`${n}-fondo.webp`), capa: IMG(`${n}-capa.png`), color: C.fondo});

// las mismas tarjetas en las dos imágenes de "variar": la que ya se encendió sigue encendida tras el corte
const TARJETAS: TarjetaVidrio[] = [
  {txt: 'Frutas', Icono: IconoFresa, en: T.frutas, color: '#E0475B', anima: 'rebota'},
  {txt: 'Cereales', Icono: IconoEspiga, en: T.cereales, color: '#D9B45A', anima: 'mece'},
  {txt: 'Frutos secos', Icono: IconoNuez, en: T.secos, color: '#C98B4E', anima: 'cae'},
];
// fichas del mismo alto (200: caben dos líneas), alineadas a la izquierda, cada una del ancho de su contenido: ícono dentro a la izquierda
// (20 px de separación) y "Frutos secos" en dos líneas si pasa de 300 px
const CAJA_TARJETAS = {x: 72, y: 380, ancho: 0, alto: 200, separa: 230, ajuste: {padX: 40, padY: 28, gap: 20, maxTexto: 300}};

/*
  Efectos: [archivo de ../assets/sfx, segundo, volumen, duración máx., fundido de entrada]. Los cortes con transición de
  Corte no suenan solos: su woosh/whip va aquí.
*/
const EFECTOS: Efecto[] = [
  // 1 · gancho: golpe en "kéfir", el vaso rebalsa, golpe seco en "No empieces"
  ['cuenta-golpe', T.golpe - 0.02, 0.32], ['vertido', T.kefir, 0.14, 1.6, 0.2], ['impacto', T.no - 0.02, 0.3],
  // 2 · whip, la cifra y la cuenta
  ['whip', T.e2 - 0.14, 0.3], ['pop', T.tres, 0.16], ...T.cuenta.map((g): Efecto => ['cuenta-golpe', g - 0.02, 0.24]),
  // 3 · número, la botella se agita, burbujas, paneo al vaso y el contador
  ['woosh', T.e3 - 0.2, 0.1], ['cuenta-golpe', T.uno - 0.02, 0.3], ['agitar-botella', T.agita, 0.4], ['agitar-botella', T.lado, 0.34],
  ['burbujas', T.burbujas, 0.22, 2.2, 0.3], ['burbujas-vivas', T.vivo - 0.2, 0.12, 1.2, 0.2], ['woosh', T.sirve, 0.12], ['vaso-shot', T.shot, 0.3], ['pop', T.treinta, 0.14],
  // 4 · whip, número y ambientes de mañana y de noche
  ['whip', T.e4 - 0.14, 0.3], ['cuenta-golpe', T.dos - 0.02, 0.3], ['ambiente-manana', T.e4, 0.3, 3.0, 0.3], ['brillo-luz', T.cambio[0], 0.16], ['ambiente-noche', T.cambio[0], 0.3, 1.8, 0.4],
  // 5 · ola de kéfir, número y escalones
  ['splash', T.e5 - 0.3, 0.28, 1.0], ['cuenta-golpe', T.tresN - 0.02, 0.3], ...T.escalones.map((e): Efecto => ['sticker-pop', e, 0.1]),
  // 6 · variar: zoom, tarjetas de vidrio y frutos que caen
  ['woosh', T.e6 - 0.26, 0.17], ['woosh', T.e7 - 0.2, 0.08], ...TARJETAS.map((c): Efecto => ['tarjeta-vidrio', c.en, 0.22]),
  // 8 · cuidado: la luz del refrigerador se enciende, cintas
  ['splash', T.e8 - 0.3, 0.26, 1.0], ['brillo-luz', T.e8 + 0.2, 0.2], ['sticker-pop', T.guardalo + 0.05, 0.24], ['pop', T.frio, 0.12], ['sticker-pop', T.rico, 0.2], ['sticker-pop', T.lactosa, 0.2],
  // 9 · whip, rótulos de los dos tamaños y urgencia
  ['whip', T.e9 - 0.14, 0.3], ['pop', T.tamanos, 0.14], ['sticker-pop', T.litro, 0.26], ['sticker-pop', T.ml475, 0.26], ['pop', T.lotes, 0.12], ['sticker-pop', T.separa, 0.2],
  // 10 · cierre: riser hasta el corte, número tecleado; con la marca brilla el logo
  ['riser', T.e10 - 1.0, 0.2, 1.0, 0.3], ['woosh', T.e10 - 0.2, 0.1], ['pop', T.dudas, 0.12], ['pop', T.escribenos, 0.12],
  ...T.grupos.map(([a, b]): Efecto => ['teclado-rapido', a, 0.2, b - a + 0.05]),
  ['brillo-luz', T.marca - 0.08, 0.26], ['impacto', T.marca - 0.02, 0.28],
];

export const comoTomarKefir: VideoEscenasDatos = {
  id: 'como-tomar-kefir',
  duracion: 54.7, // "…con nosotros" termina en 52.87; el groove de la música cierra en su golpe de 53.92
  voz: 'audio/voz-como-tomar-kefir-espaciada.mp3',
  musica: 'audio/musica-como-tomar-kefir-edit.wav',
  captions: captions as Caption[],
  fondo: C.fondo,
  sinSubtitulos: [[0, T.e2 - 0.05], [T.e10, 99]],
  subtitulos: {color: C.azul, tramos: []},
  escenas: [
    {
      id: '01-gancho', tipo: 'TitularFoto', inicio: 0,
      props: {
        // vaso y botella en la capa; el vaso real (x 0.10–0.47, borde 0.493, base 0.899) rebalsa con el golpe de "kéfir"
        foto: {...FOTO('gancho-vaso-lleno'), camara: {t: [0, T.e2], z: [1, 1.04]}, foco: [420, 1720], dy: 200, fundeArriba: 260},
        color: C.azul,
        textos: [
          {txt: '¿Primera vez con kéfir?', resalta: ['kéfir?'], golpes: [T.golpe], en: T.primera, sale: T.no - 0.15, y: 226, tam: 136},
          {txt: 'No empieces con un vaso entero', resalta: ['vaso entero'], golpes: [T.vaso], en: T.no, modo: 'golpe', y: 226, tam: 124},
        ],
        efectos: [{tipo: 'rebalse', en: T.golpe, plano: 'capa', vaso: {x: 305, borde: 947, ancho: 398, nivel: 947, base: 1726, anchoBase: 313}}],
        golpes: [T.golpe, T.no],
      },
    },
    {
      id: '02-promesa', tipo: 'ConteoPasos', inicio: T.e2, transicion: 'whipIzq',
      props: {
        foto: {...FOTO('cierre'), camara: {t: [T.e2, T.e3], z: [1, 1.14], x: [0, -20]}, foco: [700, 1640]},
        numero: {txt: '3', en: T.tres}, palabra: {txt: 'Pasos', en: T.pasos}, cuenta: T.cuenta,
        color: C.azul, tinta: C.tinta,
      },
    },
    {
      id: '03-paso-1', tipo: 'VaivenShot', inicio: T.e3, transicion: 'fundido',
      props: {
        // la botella (capa, base en 0.869) se agita; luego la cámara pasa al vaso del fondo (x 0.09–0.39, borde 0.635)
        // el zoom va al vaso del fondo (centro 260, 1427; ocupa x 98–422) sin salirse de la foto (foco en el vaso: el paneo nunca
        // abre un hueco a la izquierda) y la botella sale por la derecha con `xc`
        foto: {...FOTO('shot-30ml'), camara: {t: [T.e3, T.sirve - 0.05, T.shot + 0.35, 16.2], z: [1, 1.05, 1.5, 1.55], x: [0, 0, 120, 125], y: [0, 0, -230, -240], xc: [0, 0, 900, 900]},
          foco: [260, 1427], profundidad: 0.92},
        pivote: [699, 1668],
        vaiven: {desde: T.agita, hasta: 11.2, grados: 5, periodo: 1.2},
        burbujas: {en: T.burbujas, x0: 540, x1: 860, y0: 400, y1: 800},
        contador: {en: 14.7, llega: T.treinta, a: 30, unidad: 'ML', x: 72, y: 548, barra: {x: 100, arriba: 860, abajo: 1500}},
        numero: {n: '1', en: T.uno},
        textos: [
          {txt: 'Mueve o agita despacio', resalta: ['despacio'], golpes: [T.despacio], en: T.mueve, sale: T.burbujas - 0.3, y: 400, tam: 104, ancho: 560},
          {txt: '¿Burbujas?', en: T.burbujas, sale: T.shot - 0.05, y: 400, tam: 116, ancho: 560},
          {txt: 'Está vivo', resalta: ['vivo'], golpes: [T.vivo + 0.3], en: T.vivo, sale: 14.7, y: 530, tam: 130, ancho: 560},
          {txt: '1 shot', resalta: ['1'], en: T.shot, y: 400, tam: 130},
        ],
        color: C.azul, tinta: C.tinta,
      },
    },
    {
      id: '04-paso-2', tipo: 'DiaNocheFotos', inicio: T.e4, transicion: 'whip',
      props: {
        dia: {...FOTO('manana'), camara: {t: [T.e4, T.e5], z: [1, 1.08]}, foco: [650, 1651]},
        noche: {...FOTO('noche'), camara: {t: [T.e4, T.e5], z: [1, 1.08]}, foco: [650, 1651]},
        cambio: T.cambio, arco: {cx: 600, cy: 720, r: 500}, luz: {dia: '#FFB25C', noche: '#4F6BFF'},
        numero: {n: '2', en: T.dos},
        textos: [
          {txt: 'En la mañana, en ayunas', resalta: ['en ayunas'], golpes: [T.ayunas], en: T.manana, sale: T.otro - 0.1, y: 400, tam: 104, ancho: 480},
          {txt: 'Y otro en la noche', resalta: ['en la noche'], en: T.otro, y: 400, tam: 110, ancho: 480},
        ],
        color: C.azul, tinta: C.tinta,
      },
    },
    {
      id: '05-paso-3', tipo: 'BarraGradual', inicio: T.e5, transicion: 'leche', ola: 'corta',
      props: {
        // primera-vez (1122x1402, transparente) anclada a la esquina inferior izquierda (la mano entra por el borde) a 100 % → 97 %:
        // nunca por encima de su tamaño, y a 97 % su borde derecho (1088 px) sigue fuera del cuadro
        recorte: {src: IMG('primera-vez.webp'), ancho: 1122, alto: 1402, escala: [1, 0.97]},
        fondo: C.fondo, halo: '#22426A',
        escalones: {en: T.escalones, x: 72, y: 690, ancho: 400, alto: 150},
        numero: {n: '3', en: T.tresN},
        textos: [
          {txt: 'Aumenta', en: T.aumenta, y: 400, tam: 100},
          {txt: 'poco a poco', resalta: ['poco a poco'], en: T.poco, y: 500, tam: 132},
          {txt: 'Según tu tolerancia', resalta: ['tolerancia'], golpes: [T.tolerancia], en: T.segun, y: 866, tam: 60},
        ],
        color: C.azul, tinta: C.tinta,
      },
    },
    {
      id: '06-variar', tipo: 'FotoTarjetas', inicio: T.e6, transicion: 'zoom', color: C.azul,
      props: {
        fondo: IMG('bowl.webp'), fondoColor: '#07090F', foco: [700, 1150],
        titulo: {l1: '¿Quieres variar?', en: T.variar, tam1: 96},
        tarjetas: TARJETAS, caja: CAJA_TARJETAS,
      },
    },
    {
      id: '07-combinar', tipo: 'TitularFoto', inicio: T.e7, transicion: 'fundido',
      props: {
        foto: {...FOTO('combinar'), camara: {t: [T.e7, T.e8], z: [1, 1.07]}, foco: [470, 1680]},
        color: C.azul, textos: [],
        tarjetas: {lista: TARJETAS, caja: CAJA_TARJETAS},
        efectos: [{tipo: 'caida', en: T.e7, zona: [60, 560, 780, 1250], semilla: 'combinar'}],
      },
    },
    {
      id: '08-cuidado', tipo: 'TitularFoto', inicio: T.e8, transicion: 'leche', ola: 'corta',
      props: {
        // foco en la base de la botella (sobre el estante) y foto 250 px más abajo: la tapa queda en y ≥ 541 y arriba caben el
        // titular, los dos datos y los dos beneficios grandes
        foto: {...FOTO('refri'), camara: {t: [T.e8, T.e9], z: [1, 1.05]}, foco: [545, 1665], dy: 250, fundeArriba: 300},
        color: C.azul,
        textos: [{txt: 'Guárdalo frío', resalta: ['frío'], golpes: [T.frio], en: T.guardalo, sale: 32.75, y: 226, tam: 120}],
        datos: [
          {txt: 'Entre 0 °C y 4 °C', en: T.frio, y: 372, sale: 32.75, tam: 58},
          {txt: 'Cerrado y lejos de la luz', en: T.cerrado, y: 446, sale: 32.75, tam: 58},
        ],
        beneficios: [
          {prefijo: 'Rico en', txt: 'Probióticos vivos', resalta: 'vivos', Icono: IconoProbioticos, en: T.rico, y: 226},
          {txt: 'Bajo en lactosa', resalta: 'lactosa', Icono: IconoLactosa, en: T.lactosa, y: 410},
        ],
        // sello de la etiqueta en la columna libre a la izquierda de la botella (x 75–345; el borde del vidrio está en ~330 y el azul de la etiqueta en ~370)
        sellos: [{en: T.guardalo, x: 210, y: 800, d: 270, lineas: [['SIN', 31], ['CONSERVANTES', 29.5], ['AÑADIDOS', 31]], Icono: IconoHoja}],
        efectos: [{tipo: 'parpadeo', en: T.e8}, {tipo: 'vaho', en: T.e8 + 0.3, x: 545, y: 1500, ancho: 520}],
      },
    },
    {
      id: '09-tamanos', tipo: 'TitularFoto', inicio: T.e9, transicion: 'whip',
      props: {
        // las dos botellas enteras (x 108–967), sin paneo: solo un push-in lento. La foto baja 150 px y arriba caben los rótulos,
        // que van en la capa y siguen a su botella (tapa de la chica en 303, 795; de la grande en 780, 454). El logo de la chica
        // (centro u 0.2425 · v 0.6619, 131 px) sale con errores: logo real encima
        foto: {...FOTO('presentaciones'), camara: {t: [T.e9, T.e10], z: [1, 1.06]}, foco: [540, 1750], dy: 150, fundeArriba: 220, parches: [{x: 261, y: 1271, d: 131, lado: -1}]},
        color: C.azul,
        textos: [
          {txt: 'Dos tamaños', resalta: ['tamaños'], en: T.tamanos, sale: T.hacemos - 0.1, y: 226, tam: 100},
          {txt: 'Hecho por lotes', resalta: ['por lotes'], golpes: [T.lotes], en: T.hacemos, sale: T.separa - 0.18, y: 300, tam: 120, ancho: 620},
          {txt: 'Separa el tuyo hoy', resalta: ['el tuyo'], en: T.separa, y: 300, tam: 130, ancho: 600},
        ],
        rotulos: [
          {num: '1', unidad: 'L', en: T.litro, sale: T.hacemos - 0.1, x: 765, y: 150, tam: 190, punto: [780, 440]},
          {num: '475', unidad: 'ML', en: T.ml475, sale: T.hacemos - 0.1, x: 303, y: 531, tam: 150, punto: [303, 781]},
        ],
      },
    },
    {
      id: '10-cierre', tipo: 'CierreLogo', inicio: T.e10, transicion: 'fundido',
      props: {
        // la foto baja 316 px: arriba quedan el logo, el titular, WhatsApp y el número en una línea (y 447–587), y la tapa en 608; solo se corta la base (34 px)
        foto: {...FOTO('cierre'), camara: {t: [T.e10, 46.3], z: [1.03, 1]}, foco: [700, 1640], dy: 316, fundeArriba: 380, profundidad: 1, velo: [0.3, 0.25]},
        pregunta: {lineas: ['¿Dudas o', 'pedidos?'], en: T.dudas, resalta: 'pedidos?'},
        whatsapp: {txt: 'Escríbenos', en: T.escribenos},
        numero: ['941', '462', '492'], grupos: T.grupos, marca: T.marca, color: C.azul,
      },
    },
  ],
  efectos: EFECTOS,
  // mezcla (scripts/mezcla.mjs con `niveles`): voz a -14 LUFS, música a -24 bajo la voz y -16 en el gancho
  mezcla: {voz: -14, musicaBajo: -24, musicaAlto: -16, altos: [[0, 3.8]]},
};
