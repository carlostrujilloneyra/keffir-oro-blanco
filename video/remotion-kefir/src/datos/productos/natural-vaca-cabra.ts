import type {Caption} from '@remotion/captions';
import captions from '../captions-natural-vaca-cabra.json';
import {IconoBotella, IconoBowl, IconoCabra, IconoEspiga, IconoEstablo, IconoFresa, IconoLuna, IconoOlla, IconoSinAzucar, IconoSinConservantes, IconoSol} from '../../componentes/Iconos';
import type {Sabor} from '../../componentes/Franjas';
import type {Muestra} from '../../componentes/SelectorMuestras';
import type {Efecto, VideoEscenasDatos} from './tipos';

/*
  Kéfir natural 1 L · vaca (tapa negra) vs cabra (tapa dorada) · "¿Tapa negra o tapa dorada?"
  Guion: video/videos/natural-vaca-cabra/GUION.md. Composición: KefirNaturalVacaCabra (secuenciador VideoEscenas).
  Voz: voz-natural-vaca-cabra espaciada (scripts/espaciar-voz.mjs natural-vaca-cabra): +4.114 s antes de "¿Primera vez?"
  ("LISTO" 1.5 s y la tabla ≥ 2.5 s) y +1.071 s antes de "Con granola" ("Y en la noche" 1.5 s); las dos son golpes enteros.
  Tiempos = segundos de esa voz (transcripts/voz-natural-vaca-cabra-espaciada.whisper.json).
  Música (public/audio/musica-natural-vaca-cabra-edit.wav, la arma preparar-natural-vaca-cabra.mjs; golpes en
  src/datos/golpes-natural-vaca-cabra.json): golpe inicial en 0, groove desde 1.385 a 112 BPM (golpe cada 0.5356 s) y
  compás final con el último golpe en 64.58. Todos los cortes caen en golpes, en la pausa antes de su frase:
  1.385, 2.456 (gancho) · 4.598 · 8.882 · 13.167 · 20.665 · 28.162 · 31.911 · 39.409 · 42.087 · 47.442 · 52.262 · 55.476.
*/
export const T = {
  // 1 · gancho: "¿Tapa negra" 0.13–1.25 · "o tapa dorada?" 1.66–2.89 · "Parecen iguales" 3.31–4.37 (sobre las franjas)
  golpes: [0, 1.385, 2.456] as [number, number, number], negra: 0.36, negraCae: 0.66, dorada: 1.8, doradaCae: 1.92, pregunta: 2.5,
  // 2 · curiosidad: "pero no lo son" 4.76 · "Mira la etiqueta" 6.01 · "casi nadie la lee" 7.03–8.6
  e2: 4.598, kefir: 4.75, zoom: 6.0, cerca: 6.85, nadie: 7.03,
  // 3 · vaca: "Primero" 8.81 · "tapa negra" 9.47 · "kéfir de leche" 10.5 · "vaca" 11.5 · "de establo" 12.0–12.95
  e3: 8.882, tituloVaca: 9.47, vaca: 11.5, tarjetaVaca: 10.5, establo: [12.15, 12.9] as [number, number],
  // 4 · cabra: "Segundo" 13.21 · "tapa dorada" 13.87 · "de leche" 15.0 · "cabra" 15.59 · "libre pastoreo" 16.38–17.6 · "se digiere más fácil" 19.05–20.49
  e4: 13.167, salto: 13.3, tituloCabra: 13.87, cabra: 15.59, tarjetaCabra: 15.0, pastoreo: [16.38, 17.4] as [number, number], saleTarjeta: 17.75, facil: 19.05,
  // 5 · probióticos: "100 % kéfir natural" 22.26 · "vivo" 24.2 · "probióticos" 25.35 · "fortalecen tu microbiota" 26.41
  e5: 20.665, cien: 22.26, vivos: 24.2, orbita: 24.2, microbiota: 26.41,
  // 6 · lactosa: "bajos en lactosa" 28.37 · "la fermentación hace el trabajo" 29.94–31.9
  e6: 28.162, lactosa: 28.37, fermentacion: 29.94,
  // 7 · proceso (cada paso con su palabra): "azúcar" 32.13 · "conservantes" 33.56 · "pasteurizados" 34.81 · "acero quirúrgico"
  // 36.77 · fin de la frase 37.86 → botella, "LISTO" y check; 1.55 s de "LISTO" antes del corte a la tabla (golpe 39.409)
  e7: 31.911, azucar: 32.13, conservantes: 33.56, olla: 34.81, acero: 36.77, botella: 37.86, listo: 37.95,
  // 8 · tabla: en la pausa agregada antes de "¿Primera vez?" (2.68 s, sin voz)
  e8: 39.409, filas: 39.6,
  // 9 · primera vez: "¿Primera vez?" 42.23 · "30" 43.67 · "en ayunas" 44.8 · "otro en la noche" 45.47–46.5 (se lee hasta el corte, 47.44)
  e9: 42.087, primera: 42.23, inclina: 42.7, sirve: 43.05, lleno: 43.75, fin: 44.5, ayunas: 44.8, enLaNoche: 45.47, noche: [45.7, 46.3] as [number, number],
  // 10 · desayuno (+1.071 s de pausa antes de "Con granola"): "granola" 47.84 · "cereales" 48.71 · "frutas" 49.50 · "tu desayuno favorito" 50.54
  e10: 47.442, granola: 47.84, cereales: 48.71, frutas: 49.5, desayuno: 50.54,
  // 11 · hecho a mano: "a mano" 52.83 · "por lotes" 53.33
  e11: 52.262, sello: 52.83, barrido: 52.97, lotes: 53.33,
  // 12 · cierre: "Comenta" 55.59 · "¿negra o dorada?" 56.24–57.58 · "pídelo" 57.70 · número 58.72–61.40 · "TRIALFERI" 61.63
  e12: 55.476, comenta: 55.59, negraDorada: 56.24, cambio: 57.47, whatsapp: 57.7, grupos: [[58.715, 59.285], [59.415, 60.285], [60.465, 61.395]] as [number, number][], marca: 61.625,
};

export const C = {
  tinta: '#0B1626', azul: '#8AD2FF', dorado: '#E8C377', doradoBase: '#B98A2F', papel: '#F8F2E6', amarillo: '#FFD27A', verde: '#2FBF71',
};
const IMG = (f: string) => `img/natural-vaca-cabra/${f}`;

const TAPAS: Muestra[] = [
  {etiqueta: 'Tapa negra', color: '#121212', brillo: '#6B6B70'},
  {etiqueta: 'Tapa dorada', color: C.doradoBase, brillo: '#FFE3A3'},
];
// las dos botellas en franjas (gancho y cierre): cx, tapa y base medidos sobre las imágenes a 1080x1913
export const FRANJAS: Sabor[] = [
  {src: IMG('franja-vaca-1080.webp'), tono: 'noche', cx: 536, tapa: 450, base: 1600, degradado: ['#1C1D22', '#0B0B0D']},
  {src: IMG('franja-cabra-1080.webp'), tono: 'dorado', cx: 540, tapa: 376, base: 1650, degradado: ['#8A6420', '#3A2A0C']},
];

/*
  Efectos: [archivo de ../assets/sfx, segundo, volumen, duración máx., fundido de entrada]. Los cortes con transición de
  Corte no suenan solos en este secuenciador: su woosh/whip va aquí, como en frutos-bosque.
*/
const EFECTOS: Efecto[] = [
  // 1 · gancho: "NEGRA" cae y rebota, "DORADA" en snap con brillo, las franjas entran con su barrido
  ['rebote', T.negraCae, 0.4], ['splash', T.negraCae - 0.02, 0.22],
  ['snap-brillo', T.dorada, 0.4], ['splash', T.doradaCae, 0.16],
  ['wipe-franja', T.golpes[2] - 0.12, 0.3], ['impacto', T.golpes[2] - 0.02, 0.22],
  // 2 · ola de leche, zoom a la etiqueta, tarjetas y titular
  ['splash', T.e2 - 0.3, 0.3, 1.0], ['zoom-in', T.zoom + 0.05, 0.2], ['sticker-pop', T.cerca, 0.2], ['sticker-pop', T.cerca + 0.1, 0.16], ['impacto', T.nadie - 0.02, 0.16],
  // 3 · franja negra, titular, tarjeta y marcador
  ['wipe-franja', T.e3 - 0.2, 0.34], ['pop', T.tituloVaca, 0.14], ['zoom-in', T.tarjetaVaca - 0.08, 0.2], ['brillo-luz', T.establo[0] - 0.05, 0.14],
  // 4 · el selector salta a la dorada y todo pasa a dorado; tarjeta, marcador y sticker
  ['woosh', T.e4 - 0.22, 0.08], ['snap-brillo', T.salto, 0.3], ['pop', T.tituloCabra, 0.14], ['zoom-in', T.tarjetaCabra - 0.08, 0.2], ['brillo-luz', T.pastoreo[0] - 0.05, 0.14],
  ['woosh', T.saleTarjeta - 0.05, 0.08], ['sticker-pop', T.facil, 0.28],
  // 5 · zoom a los probióticos, burbujas y órbita
  ['woosh', T.e5 - 0.26, 0.17], ['impacto', T.e5 - 0.02, 0.24], ['burbujas-vivas', T.e5 + 0.3, 0.1, 2.2, 0.4], ['pop', T.cien, 0.14],
  ['trazo-luz', T.orbita, 0.16, 1.6, 0.2], ['pop', T.vivos, 0.12], ['sticker-pop', T.microbiota, 0.2],
  // 6 · el medidor baja con las burbujas
  ['woosh', T.e6 - 0.22, 0.08], ['burbujas-vivas', T.lactosa, 0.14, 2.4, 0.3], ['pop', T.lactosa, 0.12], ['pop', T.fermentacion, 0.12],
  // 7 · la línea de luz enciende los chips y los pasos y termina en el check
  ['woosh', T.e7 - 0.2, 0.15], ['trazo-luz', T.e7 + 0.04, 0.2, 2.0, 0.2], ['check', T.azucar, 0.2], ['check', T.conservantes, 0.2],
  ['trazo-luz', T.olla - 0.6, 0.16, 1.5, 0.3], ['pop', T.olla, 0.14], ['pop', T.botella, 0.14], ['check', T.listo, 0.42],
  // 8 · whip a la tabla y una fila por golpe suave
  ['whip', T.e8 - 0.14, 0.3], ...[0, 1, 2, 3, 4, 5].map((i): Efecto => ['pop', T.filas + i * 0.14, 0.08]),
  // 9 · ola de leche, destape, vertido y el reloj que adelanta a la noche
  ['splash', T.e9 - 0.3, 0.28, 1.0], ['destape-botella', T.inclina - 0.15, 0.3], ['vertido-kefir', T.sirve, 0.3, 1.6], ['pop', T.ayunas, 0.12], ['pop', T.enLaNoche, 0.1],
  ['tic-reloj', T.noche[0], 0.18, 0.9, 0.1],
  // 10 · tarjetas de vidrio
  ['woosh', T.e10 - 0.22, 0.08], ['tarjeta-vidrio', T.granola, 0.24], ['tarjeta-vidrio', T.cereales, 0.22], ['tarjeta-vidrio', T.frutas, 0.22],
  // 11 · sello y barrido de luz
  ['woosh', T.e11 - 0.2, 0.15], ['sello', T.sello + 0.12, 0.28], ['brillo-luz', T.barrido - 0.05, 0.22], ['pop', T.lotes, 0.12],
  // 12 · cierre: zoom, "Comenta", número tecleado y el logo brilla con "TRIALFERI"
  ['woosh', T.e12 - 0.26, 0.17], ['impacto', T.e12 - 0.02, 0.28], ['sticker-pop', T.comenta, 0.2], ['pop', T.negraDorada, 0.12], ['woosh', T.cambio - 0.15, 0.1], ['pop', T.whatsapp, 0.12],
  ...T.grupos.map(([a, b]): Efecto => ['teclado-rapido', a, 0.2, b - a + 0.05]),
  ['brillo-luz', T.marca - 0.08, 0.26], ['impacto', T.marca - 0.02, 0.3], ['vertido-kefir', T.marca - 0.3, 0.14, 1.2, 0.2],
];

export const naturalVacaCabra: VideoEscenasDatos = {
  id: 'natural-vaca-cabra',
  duracion: 65.9, // "…con nosotros" termina en 64.28; el último golpe de la música cae en 64.58 y su cola cierra el video
  voz: 'audio/voz-natural-vaca-cabra-espaciada.mp3',
  musica: 'audio/musica-natural-vaca-cabra-edit.wav',
  captions: captions as Caption[],
  fondo: C.tinta,
  // sin subtítulos en el gancho, la tabla (portada) y el cierre
  sinSubtitulos: [[0, T.e2 - 0.05], [T.e8, T.e9], [T.e12, 99]],
  subtitulos: {color: C.azul, tramos: [[T.e4, T.e5, C.dorado]]},
  escenas: [
    {
      id: '01-gancho', tipo: 'GanchoDuelo', inicio: 0,
      props: {
        golpes: T.golpes,
        lados: [
          {src: IMG('tapa-negra.webp'), fondo: '#0A0C13', dy: 330, antes: '¿Tapa', palabra: 'negra', en: T.negra, tam: 250, modo: 'rebote', color: C.papel, splash: {en: T.negraCae, x: 370}},
          {src: IMG('tapa-dorada.webp'), fondo: '#110A04', dy: 330, antes: 'o tapa', palabra: 'dorada?', en: T.dorada, tam: 220, modo: 'snap', color: C.dorado, brillo: '#FFF6DA', splash: {en: T.doradaCae, x: 430}},
        ],
        franjas: FRANJAS, fondoFranjas: C.tinta,
        pregunta: {lineas: ['¿Cuál es', 'el tuyo?'], en: T.pregunta, color: C.dorado},
      },
    },
    {
      id: '02-curiosidad', tipo: 'PalabraDetras', inicio: T.e2, transicion: 'leche',
      props: {
        fondo: IMG('botellas-juntas.webp'), capa: IMG('botellas-juntas-capa.png'), fondoColor: '#100E0E',
        palabra: {txt: 'KÉFIR', en: T.kefir, color: C.papel, y: 330, tam: 440},
        // las dos frases "de leche de vaca / de cabra" quedan a la vista en el zoom máximo (centro entre las etiquetas)
        camara: {zoom: T.zoom, cerca: T.cerca, foco: [540, 1110], escala: 1.8},
        tarjetas: [
          {tarjeta: {lineas: ['de leche de vaca'], resalta: 'vaca', ancho: 560}, color: C.azul, cx: 496, cy: 880, en: T.cerca, marca: [T.cerca + 0.15, T.cerca + 0.55]},
          {tarjeta: {lineas: ['de leche de cabra'], resalta: 'cabra', ancho: 560}, color: C.dorado, cx: 496, cy: 1030, en: T.cerca + 0.1, marca: [T.cerca + 0.25, T.cerca + 0.65]},
        ],
        titulo: {l1: 'Casi nadie', l2: 'la lee', en: T.nadie, tam1: 120, tam2: 190, color2: C.azul},
        splashes: [{en: T.e2 + 0.2, x: 335, y: 1540, ancho: 320}, {en: T.e2 + 0.35, x: 715, y: 1560, ancho: 320}],
      },
    },
    {
      id: '03-vaca', tipo: 'SelectorTapa', inicio: T.e3, transicion: 'franja', color: '#121212', franja: [60, 540],
      props: {
        fondo: IMG('vaca-leche.webp'), fondoColor: '#090A12', foco: [600, 1100],
        titulo: {l1: 'Tapa negra =', l2: 'Vaca', en: T.tituloVaca, en2: T.vaca, tam2: 230, color2: C.azul},
        selector: {muestras: TAPAS, de: 0, a: 0, en: T.e3 + 0.1},
        tarjeta: {tarjeta: {lineas: ['Ingredientes:', 'Leche de vaca de establo', 'pasteurizada en ollas', 'de acero quirúrgico'], resalta: 'de establo', oscura: true, ancho: 720},
          color: C.azul, cy: 960, en: T.tarjetaVaca, marca: T.establo},
      },
    },
    {
      id: '04-cabra', tipo: 'SelectorTapa', inicio: T.e4, transicion: 'fundido',
      props: {
        fondo: IMG('cabra-pastoreo.webp'), fondoColor: '#2F2A26', foco: [480, 1000],
        tinte: {color: C.dorado, en: T.salto},
        titulo: {l1: 'Tapa dorada =', l2: 'Cabra', en: T.tituloCabra, en2: T.cabra, tam2: 230, color2: C.dorado},
        selector: {muestras: TAPAS, de: 0, a: 1, cambio: T.salto, en: T.e3},
        tarjeta: {tarjeta: {lineas: ['Ingredientes:', 'Leche de cabra', 'de libre pastoreo', 'tratada en ollas de', 'acero quirúrgico'], resalta: 'de libre pastoreo', oscura: true, ancho: 720},
          color: C.dorado, cy: 960, en: T.tarjetaCabra, marca: T.pastoreo, sale: T.saleTarjeta},
        sticker: {lineas: ['Se digiere', 'más fácil'], en: T.facil, fondo: C.dorado},
      },
    },
    {
      id: '05-probioticos', tipo: 'GrillaOrbita', inicio: T.e5, transicion: 'zoom', color: C.azul,
      props: {
        fondo: C.tinta, color: C.azul,
        // botellas de 880 px (46 % del cuadro), del mismo alto
        botellas: [{src: 'img/vaca-1l.png', ancho: 274, alto: 880, x: 405}, {src: 'img/cabra-1l.png', ancho: 333, alto: 880, x: 690}], base: 1460,
        encabezado: 'Los dos',
        frases: [{txt: '100 % kéfir natural', resalta: '100', en: T.cien}, {txt: 'Probióticos vivos', resalta: 'vivos', en: T.vivos}],
        sub: {txt: 'Fortalecen tu microbiota', en: T.microbiota},
        orbita: {en: T.orbita, cx: 548, cy: 1100, r: 440},
      },
    },
    {
      id: '06-lactosa', tipo: 'MedidorEscena', inicio: T.e6, transicion: 'fundido',
      props: {
        fondo: IMG('textura-burbujas.webp'), fondoColor: '#080C18', foco: [540, 900],
        medidor: {cx: 540, cy: 990, r: 230, de: 0.9, a: 0.2, en: T.lactosa, baja: [T.lactosa + 0.7, T.fermentacion + 1.2], color: C.azul, centro: ['NIVEL DE', 'LACTOSA']},
        titulo: {l1: 'Bajo en', l2: 'lactosa', en: T.lactosa, tam2: 200, color2: C.azul},
        sub: {txt: 'La fermentación hace el trabajo', en: T.fermentacion, y: 1330},
        burbujas: {x0: 120, x1: 960, y0: 300, y1: 1600},
      },
    },
    {
      id: '07-proceso', tipo: 'LineaProceso', inicio: T.e7, transicion: 'ola', color: C.amarillo,
      props: {
        fondo: C.tinta, color: C.amarillo, colorFinal: C.verde,
        titulo: {txt: 'Del campo a tu vaso', en: T.e7 + 0.05},
        nodos: [
          {iconos: [{Icono: IconoEstablo, txt: 'Establo'}, {Icono: IconoCabra, txt: 'Libre pastoreo'}], y: 380, en: T.e7 + 0.04},
          {iconos: [{Icono: IconoOlla, txt: 'Ollas de acero quirúrgico', enTxt: T.acero}], y: 900, en: T.olla},
        ],
        chips: [
          {txt: '0 % azúcar añadida', y: 712, en: T.azucar, Icono: IconoSinAzucar},
          {txt: 'Sin conservantes', y: 812, en: T.conservantes, Icono: IconoSinConservantes},
        ],
        final: {txt: 'Listo', Icono: IconoBotella, y: 1240, en: T.botella, check: T.listo},
      },
    },
    {
      id: '08-tabla', tipo: 'TablaComparativa', inicio: T.e8, transicion: 'whip',
      props: {
        fondo: C.tinta,
        titulo: {txt: '¿Negra o dorada?', resalta: 'dorada?', color: C.dorado, en: T.e8 + 0.05},
        // recortes reales a 340 px de alto (vaca-1l 451x1449, cabra-1l 673x1778)
        columnas: [
          {txt: 'Vaca', color: C.azul, tapa: TAPAS[0], botella: {src: 'img/vaca-1l.png', ancho: 106}, x: 480},
          {txt: 'Cabra', color: C.dorado, tapa: TAPAS[1], botella: {src: 'img/cabra-1l.png', ancho: 129}, x: 810},
        ],
        filas: [
          {etiqueta: 'Leche', valores: ['De establo', 'Libre pastoreo']},
          {etiqueta: 'Tapa', valores: ['Negra', 'Dorada']},
          {etiqueta: 'Probióticos vivos', valores: ['✓', '✓']},
          {etiqueta: 'Bajo en lactosa', valores: ['✓', '✓']},
          {etiqueta: '0 % azúcar añadida', valores: ['✓', '✓']},
          {etiqueta: 'Digestión', valores: ['–', 'Más fácil'], resalta: 1},
        ],
        en: T.filas, paso: 0.14,
      },
    },
    {
      id: '09-primera-vez', tipo: 'ServidoDiaNoche', inicio: T.e9, transicion: 'leche',
      props: {
        // amanecer azul claro que pasa a la noche azul tinta
        cielo: {dia: ['#6FB6EE', '#CFE9FA'], noche: ['#060C1C', C.tinta]}, astro: {x: 820, y: 470}, reloj: {x: 890, y: 690, d: 150}, noche: T.noche,
        // cabra-1l (673x1778): tapa en el 5.7 % superior, boca de 0.22 del ancho. Con el vaso ×1.3, la botella
        // inclinada (−104°) queda entera dentro del cuadro y el "30 ML" va al lado del vaso, por debajo de ella
        botella: {src: 'img/cabra-1l.png', ancho: 186, proporcion: 1778 / 673, tapa: 0.057, boca: 0.22},
        vaso: [220, 1400], boca: [382, 876], escala: 1.3,
        cues: {inclina: T.inclina, sirve: T.sirve, lleno: T.lleno, fin: T.fin}, ml: 30,
        titulo: {txt: '¿Primera vez?', en: T.primera, sale: T.ayunas - 0.15},
        momentos: [{txt: 'En ayunas', en: T.ayunas, Icono: IconoSol}, {txt: 'Y en la noche', en: T.enLaNoche, Icono: IconoLuna}],
        color: C.dorado,
      },
    },
    {
      id: '10-desayuno', tipo: 'FotoTarjetas', inicio: T.e10, transicion: 'fundido',
      props: {
        // imagen 60 px más abajo: las tarjetas en fila quedan sobre las tapas, no sobre las etiquetas
        fondo: IMG('desayuno.webp'), fondoColor: '#131925', foco: [540, 1300], dy: 60,
        titulo: {l1: 'Tu desayuno favorito', en: T.desayuno, tam1: 92},
        // cada tarjeta se enciende con su palabra, con su color e ícono animado
        tarjetas: [
          {txt: 'Granola', Icono: IconoBowl, en: T.granola, color: '#E0A85C', anima: 'cae'},
          {txt: 'Cereales', Icono: IconoEspiga, en: T.cereales, color: '#D9B45A', anima: 'mece'},
          {txt: 'Frutas', Icono: IconoFresa, en: T.frutas, color: '#E0475B', anima: 'rebota'},
        ],
        caja: {x: 72, y: 380, ancho: 270, alto: 190, separa: 289, fila: true},
      },
    },
    {
      id: '11-hecho-a-mano', tipo: 'SelloHeroe', inicio: T.e11, transicion: 'ola', color: C.dorado,
      props: {
        fondo: IMG('hecho-a-mano.webp'), fondoColor: '#110E0A', foco: [540, 1350],
        sello: {lineas: ['HECHO', 'A MANO'], en: T.sello, x: 790, y: 640, d: 300, fondo: C.dorado, color: '#15130F'},
        barrido: {en: T.barrido, x: 180, y: 780, ancho: 720, alto: 890},
        titulo: {l1: 'Por lotes', en: T.lotes, tam1: 160},
      },
    },
    {
      id: '12-cierre', tipo: 'CierreDuelo', inicio: T.e12, transicion: 'zoom', color: C.dorado,
      props: {
        tinta: C.tinta, franjas: FRANJAS, cambio: T.cambio,
        // nv-cierre a su tamaño, bajada 362 px: tapas bajo el número (≈ 900), botellas enteras y la base del vaso en 1908
        imagen: {src: IMG('cierre.webp'), dy: 362, condensacion: [{x: 300, y: 800, largo: 160}, {x: 780, y: 840, largo: 160}]},
        // el vaso real de la imagen (x 0.37–0.61, borde 0.657, kéfir 0.685, base 0.805 del alto) rebalsa con "TRIALFERI"
        rebalse: {en: T.marca, vaso: {x: 527, borde: 1623, ancho: 256, nivel: 1677, base: 1908, anchoBase: 216}},
        pregunta: {lineas: ['¿Negra o', 'dorada?'], en: T.negraDorada, resalta: 'dorada?'},
        comenta: {txt: 'Comenta', en: T.comenta},
        whatsapp: {txt: 'Pídelo por WhatsApp', en: T.whatsapp},
        numero: ['941', '462', '492'], grupos: T.grupos, marca: T.marca, color: C.dorado,
      },
    },
  ],
  efectos: EFECTOS,
  // mezcla (scripts/mezcla.mjs con `niveles`): voz a -14 LUFS, música a -24 bajo la voz y -16 en el gancho y fuera de la voz
  mezcla: {voz: -14, musicaBajo: -24, musicaAlto: -16, altos: [[0, 3.2]]},
};
