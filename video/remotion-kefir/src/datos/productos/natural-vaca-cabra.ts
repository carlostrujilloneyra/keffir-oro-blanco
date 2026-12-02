import type {Caption} from '@remotion/captions';
import captions from '../captions-natural-vaca-cabra.json';
import {IconoBotella, IconoBowl, IconoCabra, IconoEspiga, IconoEstablo, IconoFresa, IconoLuna, IconoOlla, IconoSinAzucar, IconoSinConservantes, IconoSol} from '../../componentes/Iconos';
import type {Sabor} from '../../componentes/Franjas';
import type {Muestra} from '../../componentes/SelectorMuestras';
import type {Efecto, VideoEscenasDatos} from './tipos';

/*
  Kéfir natural 1 L · vaca (tapa negra) vs cabra (tapa dorada) · "¿Tapa negra o tapa dorada?"
  Guion: video/videos/natural-vaca-cabra/GUION.md. Composición: KefirNaturalVacaCabra (secuenciador VideoEscenas).
  Voz: voz-natural-vaca-cabra espaciada (scripts/espaciar-voz.mjs natural-vaca-cabra: solo +0.9 s antes de "¿Primera vez?",
  para que la tabla dure ≥ 2.5 s). Tiempos = segundos de esa voz (transcripts/voz-natural-vaca-cabra-espaciada.whisper.json).
  Música (public/audio/musica-natural-vaca-cabra-edit.wav, la arma preparar-natural-vaca-cabra.mjs; golpes en
  src/datos/golpes-natural-vaca-cabra.json): golpe inicial en 0, groove desde 1.385 a 112 BPM (golpe cada 0.5356 s) y
  compás final con el último golpe en 60.30. Todos los cortes caen en golpes, en la pausa antes de su frase:
  1.385, 2.456 (gancho) · 4.598 · 8.882 · 13.167 · 20.665 · 28.162 · 31.911 · 36.196 · 38.873 · 43.158 · 47.978 · 51.191.
*/
const T = {
  // 1 · gancho: "¿Tapa negra" 0.13–1.25 · "o tapa dorada?" 1.66–2.89 · "Parecen iguales" 3.31–4.37 (sobre las franjas)
  golpes: [0, 1.385, 2.456] as [number, number, number], negra: 0.36, negraCae: 0.66, dorada: 1.8, doradaCae: 1.92, pregunta: 2.5,
  // 2 · curiosidad: "pero no lo son" 4.76 · "Mira la etiqueta" 6.01 · "casi nadie la lee" 7.03–8.6
  e2: 4.598, kefir: 4.75, zoom: 6.0, cerca: 6.85, nadie: 7.25,
  // 3 · vaca: "Primero" 8.81 · "tapa negra" 9.47 · "vaca" 11.5 · "de establo" 12.0–12.95
  e3: 8.882, tituloVaca: 9.35, tarjetaVaca: 10.45, establo: [12.15, 12.9] as [number, number],
  // 4 · cabra: "Segundo" 13.21 · "tapa dorada" 13.87 · "libre pastoreo" 16.38–17.6 · "se digiere más fácil" 19.05–20.49
  e4: 13.167, salto: 13.3, tituloCabra: 13.85, tarjetaCabra: 14.9, pastoreo: [16.35, 17.4] as [number, number], saleTarjeta: 17.75, facil: 18.4,
  // 5 · probióticos: "100 % kéfir natural" 22.26 · "vivo" 24.2 · "probióticos" 25.35 · "fortalecen tu microbiota" 26.41
  e5: 20.665, cien: 21.9, vivos: 24.15, orbita: 24.2, microbiota: 26.35,
  // 6 · lactosa: "bajos en lactosa" 28.37 · "la fermentación hace el trabajo" 29.94–31.9
  e6: 28.162, lactosa: 28.3, fermentacion: 30.0,
  // 7 · proceso: "Sin azúcar" 32.11 · "sin conservantes" 33.31 · "pasteurizados" 34.81 · "nosotros" 35.65
  e7: 31.911, azucar: 32.25, conservantes: 33.55, olla: 34.85, botella: 35.55, listo: 35.95,
  // 8 · tabla: "en ollas de acero quirúrgico" 36.26–37.86 y la pausa agregada
  e8: 36.196, filas: 36.35,
  // 9 · primera vez: "¿Primera vez?" 39.02 · "30 mililitros" 40.46–41.59 · "en ayunas" 41.73 · "en la noche" 42.51–43.3
  e9: 38.873, primera: 39.0, inclina: 39.55, sirve: 39.95, lleno: 41.2, fin: 41.9, ayunas: 41.5, enLaNoche: 41.7, noche: [42.15, 42.9] as [number, number],
  // 10 · desayuno: "granola" 43.56 · "cereales" 44.43 · "frutas" 45.22
  e10: 43.158, granola: 43.5, cereales: 44.4, frutas: 45.2,
  // 11 · hecho a mano: "Lo hacemos a mano" 47.97–49.05 · "por lotes" 49.05–49.73
  e11: 47.978, sello: 48.15, barrido: 48.7, lotes: 49.15,
  // 12 · cierre: "Comenta" 51.21 · "¿negra o dorada?" 51.95–53.06 · número 54.43–57.11 · "TRIALFERI" 57.34
  e12: 51.191, comenta: 51.25, negraDorada: 51.85, cambio: 53.35, whatsapp: 53.4, grupos: [[54.43, 55.0], [55.13, 56.0], [56.18, 57.11]] as [number, number][], marca: 57.34,
};

const C = {
  tinta: '#0B1626', azul: '#8AD2FF', dorado: '#E8C377', doradoBase: '#B98A2F', papel: '#F8F2E6', amarillo: '#FFD27A', verde: '#2FBF71',
};
const IMG = (f: string) => `img/natural-vaca-cabra/${f}`;

const TAPAS: Muestra[] = [
  {etiqueta: 'Tapa negra', color: '#121212', brillo: '#6B6B70'},
  {etiqueta: 'Tapa dorada', color: C.doradoBase, brillo: '#FFE3A3'},
];
// las dos botellas en franjas (gancho y cierre): cx, tapa y base medidos sobre las imágenes a 1080x1913
const FRANJAS: Sabor[] = [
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
  duracion: 61.6, // "…con nosotros" termina en 59.99; el último golpe de la música cae en 60.30 y su cola cierra el video
  voz: 'audio/voz-natural-vaca-cabra-espaciada.mp3',
  musica: 'audio/musica-natural-vaca-cabra-edit.wav',
  captions: captions as Caption[],
  fondo: C.tinta,
  // sin subtítulos en el gancho y en la tabla (portada)
  sinSubtitulos: [[0, T.e2 - 0.05], [T.e8, T.e9]],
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
        titulo: {l1: 'Tapa negra =', l2: 'Vaca', en: T.tituloVaca, tam2: 230, color2: C.azul},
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
        titulo: {l1: 'Tapa dorada =', l2: 'Cabra', en: T.tituloCabra, tam2: 230, color2: C.dorado},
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
          {iconos: [{Icono: IconoOlla, txt: 'Ollas de acero quirúrgico'}], y: 900, en: T.olla},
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
        fondo: IMG('tabla.webp'), fondoColor: '#070A12', dy: 60,
        titulo: {txt: '¿Negra o dorada?', resalta: 'dorada?', color: C.dorado, en: T.e8 + 0.05},
        columnas: [{txt: 'Vaca', color: C.azul, tapa: TAPAS[0], x: 480}, {txt: 'Cabra', color: C.dorado, tapa: TAPAS[1], x: 810}],
        filas: [
          {etiqueta: 'Leche', valores: ['De establo', 'Libre pastoreo']},
          {etiqueta: 'Tapa', valores: ['Negra', 'Dorada']},
          {etiqueta: 'Probióticos vivos', valores: ['✓', '✓']},
          {etiqueta: 'Bajo en lactosa', valores: ['✓', '✓']},
          {etiqueta: '0 % azúcar añadida', valores: ['✓', '✓']},
          {etiqueta: 'Digestión', valores: ['–', 'Más fácil'], resalta: 1},
        ],
        en: T.filas, paso: 0.14, y: 800,
        condensacion: [{x: 400, y: 600, largo: 200, en: T.e8 + 0.4}, {x: 690, y: 640, largo: 180, en: T.e8 + 1.0}],
      },
    },
    {
      id: '09-primera-vez', tipo: 'ServidoDiaNoche', inicio: T.e9, transicion: 'leche',
      props: {
        // amanecer azul claro que pasa a la noche azul tinta
        cielo: {dia: ['#6FB6EE', '#CFE9FA'], noche: ['#060C1C', C.tinta]}, arco: {x: 800, y: 760, r: 300}, reloj: {x: 870, y: 560, d: 170}, noche: T.noche,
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
        titulo: {l1: 'Tu desayuno favorito', en: T.e10 + 0.1, tam1: 92},
        tarjetas: [{txt: 'Granola', Icono: IconoBowl, en: T.granola}, {txt: 'Cereales', Icono: IconoEspiga, en: T.cereales}, {txt: 'Frutas', Icono: IconoFresa, en: T.frutas}],
        en: T.e10 + 0.15, caja: {x: 72, y: 380, ancho: 270, alto: 190, separa: 289, fila: true},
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
        // nv-cierre: las tapas llegan al ~30 % del alto; bajada 420 px, la mitad superior queda para el logo y el número
        imagen: {src: IMG('cierre.webp'), dy: 420, condensacion: [{x: 300, y: 800, largo: 160}, {x: 780, y: 840, largo: 160}]},
        // vaso de shot entre las botellas: se va llenando y rebalsa cuando la voz dice "TRIALFERI"
        rebalse: {x: 540, y: 1450, desde: T.cambio, llena: T.marca},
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
