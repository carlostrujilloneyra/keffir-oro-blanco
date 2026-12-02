import type {Caption} from '@remotion/captions';
import captions from '../captions-natural-vaca-cabra-ecocultivo.json';
import {ECOCULTIVO} from '../tiendas/ecocultivo';
import {C, FRANJAS, naturalVacaCabra, T} from './natural-vaca-cabra';
import type {Efecto, VideoEscenasDatos} from './tipos';

/*
  Variante EcoCultivo de "¿Tapa negra o tapa dorada?" (la publica la Bio Tienda EcoCultivo). Las 11 primeras escenas son
  las de natural-vaca-cabra.ts; desde "…separa el tuyo hoy." la voz sigue con el final de la tienda
  (../assets/sfx/voz-natural-vaca-cabra-final-ecocultivo.mp3, pegado por `node scripts/espaciar-voz.mjs
  natural-vaca-cabra-ecocultivo`) y el video termina con MapaTienda + CierreTienda.
  Tiempos del final = segundos de la voz unida (transcripts/voz-natural-vaca-cabra-ecocultivo-espaciada.whisper.json; los
  grupos del número y el fin de "cuida" salen de los silencios). Música: musica-natural-vaca-cabra-ecocultivo-edit.wav
  (preparar-natural-vaca-cabra.mjs), la misma rejilla de 112 BPM: golpes en 55.476 + k · 0.5356; golpe final en 77.44.
*/
const F = {
  // mapa: corte en el golpe de la pausa antes de "Aquí mismo" (57.30). "en la Bio Tienda" 58.09 · "EcoCultivo" 59.09 ·
  // "Mercado" 59.90 · "San Felipe" 60.28 · "calle El Carmen" 61.97 · "número" 62.96 · "1159" 63.58 · "Tienda" 64.63 · "577" fin 66.43
  e12: 57.083, baja: 58.13, ruta: 58.98, tarjeta: 59.9, mercado: 60.0, sanFelipe: 60.28, carmen: 61.95, numero: 62.96, tienda: 64.63,
  // cierre: corte en el golpe de la pausa antes de "Comenta" (67.48): "¿negra" 68.12 · "Y escríbenos" 69.55 · 950 / 172 / 732 ·
  // "Bio Tienda EcoCultivo" 74.99 · "te cuida" 76.60–77.12 · golpe final de la música 77.433
  e13: 67.26, comenta: 67.44, preguntaEn: 67.95, negra: 68.12, escribe: 69.54, grupos: [[70.846, 71.533], [71.728, 72.581], [72.732, 73.773]] as [number, number][], marca: 74.99, cuida: 76.6, golpeFinal: 77.44,
};
const DORADO = C.dorado; // `dorado` de tema.ts (PALETAS.dorado.luz)

// efectos del video base hasta "…separa el tuyo hoy." (los del cierre duelo empiezan en T.e12 - 0.26)
const BASE: Efecto[] = naturalVacaCabra.efectos.filter(([, t]) => t < T.e12 - 0.3);
// Sin SFX nuevos: los del mapa y el cierre de natural-ecocultivo (scripts/mezcla.mjs) + los del video base
const FINAL: Efecto[] = [
  // mapa: barrido blanco, acercamiento, ruta, tarjeta, carteles, filas y pin
  ['woosh', F.e12 - 0.2, 0.15], ['woosh', F.baja - 0.15, 0.14], ['woosh', F.ruta - 0.1, 0.08],
  ['tarjeta-vidrio', F.tarjeta, 0.2], ['pop', F.sanFelipe, 0.12], ['pop', F.carmen, 0.12],
  ['pop', F.numero, 0.1], ['pop', F.numero + 0.18, 0.2], ['pop', F.tienda, 0.1],
  // cierre: subida, destello, pregunta, número tecleado, logo de la tienda y línea de luz
  ['riser', F.e13 - 2, 0.24, 2, 0.5], ['impacto', F.e13 - 0.04, 0.24], ['burbujas', F.e13, 0.1],
  ['sticker-pop', F.comenta, 0.2], ['pop', F.negra, 0.12], ['impacto', F.escribe - 0.03, 0.4],
  ...F.grupos.map(([a, b]): Efecto => ['teclado-rapido', a, 0.2, b - a + 0.05]),
  ['woosh', F.escribe - 0.12, 0.1], ['brillo-luz', F.marca - 0.05, 0.26], ['brillo-luz', F.cuida - 0.05, 0.3],
];

export const naturalVacaCabraEcocultivo: VideoEscenasDatos = {
  ...naturalVacaCabra,
  id: 'natural-vaca-cabra-ecocultivo',
  duracion: 78.8, // "…te cuida" termina en 77.12; el golpe final de la música cae en 77.44 y su cola cierra el video
  voz: 'audio/voz-natural-vaca-cabra-ecocultivo-espaciada.mp3',
  musica: 'audio/musica-natural-vaca-cabra-ecocultivo-edit.wav',
  captions: captions as Caption[],
  // subtítulos en el mapa y el cierre (siguen a la voz); el final, en dorado
  sinSubtitulos: [[0, T.e2 - 0.05], [T.e8, T.e9]],
  subtitulos: {color: C.azul, tramos: [[T.e4, T.e5, C.dorado], [F.e13, 99, DORADO]]},
  escenas: [
    ...naturalVacaCabra.escenas.slice(0, 11),
    {
      // "Aquí mismo": vista general con el brillo de la tienda; baja a Surquillo y la ruta avanza. La tarjeta se abre en
      // "Mercado San Felipe" y sus filas entran con la voz; los carteles con "San Felipe" y "calle El Carmen"; el pin cae
      // en "número" (la ruta llega a la tienda)
      id: '12-mapa', tipo: 'MapaTienda', inicio: F.e12, transicion: 'ola', color: '#FFFFFF',
      props: {
        plano: ECOCULTIVO.plano,
        cues: {baja: F.baja, ruta: F.ruta, pin: F.numero, tarjeta: F.tarjeta},
        carteles: [{txt: ECOCULTIVO.carteles[0], en: F.sanFelipe, giro: 7}, {txt: ECOCULTIVO.carteles[1], en: F.carmen, giro: -5, abajoIzq: true}],
        logoTarjeta: ECOCULTIVO.logo,
        tarjeta: [{txt: ECOCULTIVO.nombre, en: F.tarjeta + 0.12}, {txt: ECOCULTIVO.mercado, en: F.mercado + 0.12}, {txt: ECOCULTIVO.calle, en: F.numero}, {txt: ECOCULTIVO.tienda, en: F.tienda}],
      },
    },
    {
      // fase A: "Comenta" (cinta) y "¿Negra o dorada?" (entra al terminar "Comenta:", 0.2 s antes de "¿negra", para leerse
      // 1.5 s); fase B en "Y escríbenos": la pregunta sale corta, crece el logo con "Encuéntralos en EcoCultivo" y entran
      // dirección, WhatsApp y el número, cada grupo con su palabra. Remate en "Bio Tienda EcoCultivo… te cuida": brillo
      // en el logo y línea de luz; y un pulso corto (0.3 s) en el logo y el número con el golpe final de la música (77.44)
      id: '13-cierre-tienda', tipo: 'CierreTienda', inicio: F.e13, transicion: 'flash', color: DORADO,
      props: {
        tono: 'tinta', limpio: true,
        pie: {franjas: FRANJAS},
        logo: {src: ECOCULTIVO.logo, cambio: F.escribe - 0.1}, remate: [{en: F.marca}, {en: F.golpeFinal, dur: 0.3, fuerza: 0.7, numero: true}],
        pregunta: {lineas: ['¿Negra o', 'dorada?'], resalta: 'dorada?', en: F.preguntaEn, tam: 130},
        cinta: {txt: 'Comenta 👇', en: F.comenta},
        cta: {lineas: ['Encuéntralos', 'en EcoCultivo'], resalta: 'ecocultivo', tam: 80, en: F.escribe + 0.1},
        escribe: F.escribe, direccion: ECOCULTIVO.direccionCierre, whatsapp: 'WhatsApp',
        numero: {txt: ECOCULTIVO.numero, grupos: F.grupos.map(([a]) => a)},
        luz: F.cuida, acento: DORADO,
      },
    },
  ],
  efectos: [...BASE, ...FINAL],
};
