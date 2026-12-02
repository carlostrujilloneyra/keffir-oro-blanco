import type {Caption} from '@remotion/captions';
import type {EscenaDatos} from '../../escenas/biblioteca';
import type {Tono} from '../../tema';

/*
  Datos de un video de producto (plantilla VideoProducto, src/VideoProducto.tsx). Todo lo variable vive aquí: textos,
  imágenes por escena, colores, voz, música, tiempos, datos de la ficha y del cierre. La estructura (8 escenas) y las
  animaciones son las de la plantilla. Tiempos en segundos de la voz; posiciones en px del cuadro 1080x1920 salvo que se diga.
  Ejemplo completo: productos/frutos-bosque.ts.
*/

// [archivo de ../assets/sfx sin extensión, segundo, volumen, duración máx., fundido de entrada]
export type Efecto = [string, number, number, number?, number?];

// líneas recortadas del PDF de la etiqueta en [u0, v0, u1, v1] (fracciones del recorte del frente)
export type Tarjeta = {lineas: number[][]; ancho: number; fondo: string; marca: 'marcador' | 'subrayado'};

export type Titulo = {l1: string; l2?: string; tam1?: number; tam2?: number; resalta?: string; rosa1?: boolean};

export type Tiempos = {
  cuenta: number[]; juntas: number;
  e2: number; zoom: number; cerca: number; subrayaE2: [number, number]; pedido: number; alejar: number; nadie: number; lee: number;
  e3: number; tarjeta1: number; subraya: [number, number];
  e4: number; frutas: number[];
  e5: number; zoomIconos: number; stickers: number[];
  e6: number; stevia: number; sello: number; ficha: number; brillo: number;
  e7: number; textoMano: number; lotes: number; foto: number;
  e8: number; dudas: number; escribenos: number; grupos: [number, number][]; marca: number;
};

export type ProductoVideo = {
  id: string; // clave del producto (scripts/variantes.mjs)
  duracion: number;
  voz: string; // en public/
  musica: string; // en public/ (ya editada para terminar en su golpe final)
  captions: Caption[];
  T: Tiempos;
  splashes: number[]; // cortes con splash de kéfir que cruza la pantalla (los demás usan Corte)
  sinSubtitulos: [number, number][];
  fotoFicha: number; // segundo del still de la ficha
  // colores: fondo de las escenas, rosa de títulos, acento del cierre; `tono` es la paleta de tema.ts para Fondo y subtítulos;
  // `ola` y `zoomCierre`: el color de los cortes a E4 (franja) y al cierre (destello)
  color: {vino: string; rosa: string; fucsia: string; azul: string; hueso: string; titulo: string; acentoCierre: string; tono: Tono; ola: string; zoomCierre: string};
  etiqueta: {src: string; ancho: number; alto: number}; // recorte del frente del PDF

  // E1 · gancho: una imagen por golpe (con su número detrás) y la imagen de todas juntas con su título
  gancho: {cuenta: {id: string; src: string; fondo: string; luz: string; ancho: number; alto: number}[]; juntas: string; titulo: Titulo};
  // E2 · curiosidad: imagen heroica en parallax (fondo + capa recortada) y zoom a una zona de la etiqueta con fundido al PDF
  curiosidad: {
    fondo: string; capa: string;
    zona: [number, number]; anchoZona: number; // centro de la zona en la imagen y su ancho (fracciones)
    zonaPdf: number[]; centroPdf: [number, number]; anchoPdf: number; // recorte del PDF, su centro y el ancho de la misma frase (fracciones)
    resalte: {u0: number; v0: number; ancho: number; alto: number; subrayado: number; vSubrayado: number}; // brillo y subrayado en el PDF
    sello: string[]; titulo: Titulo; cinta: string;
  };
  // E3 · primero: imagen de fondo, título y tarjeta del PDF
  primero: {fondo: string; titulo: Titulo; tarjeta: Tarjeta};
  // E4 · segundo: imagen base con el título y un corte por cada palabra (T.frutas), en el orden en que la voz las nombra
  segundo: {base: string; titulo: Titulo; cortes: {id: string; src: string; fondo: string; luz: string}[]};
  // E5 · tercero: foto real con zoom a los íconos de la etiqueta y tarjetas de íconos
  tercero: {foto: string; titulo: Titulo; iconos: [number, number]; tarjetas: {txt: string[]; icono: string; x0: number}[]};
  // E6 · objeción: imagen y dos pasos con su tarjeta del PDF (el primero con hojas cayendo); luego la ficha completa
  objecion: {fondo: string; paso1: {titulo: Titulo; tarjeta: Tarjeta}; paso2: {titulo: Titulo; tarjeta: Tarjeta}};
  ficha: {
    src: string; left: number; top: number; ancho: number; alto: number; centro: [number, number]; push: number;
    botella: {x: number; top: number; ancho: number; alto: number}; // para el barrido de luz
    titulo: {numero: string; resto: string};
    datos: {en: number; grande: string; chico: string[]; x: number; y: number; ancho: number; der: boolean; punto: number[]}[];
  };
  // E7 · prueba real: clip y foto
  servido: {clip: string; titulo: Titulo; cinta: string; foto: string};
  // E8 · cierre: imagen, llamada, WhatsApp y número por grupos (T.grupos)
  cierre: {fondo: string; lineas: string[]; resalta: string; whatsapp: string; numero: string[]};

  efectos: Efecto[];
  mezcla: {voz: number; musicaBajo: number; musicaAlto: number; altos: [number, number][]};
};

/*
  Datos de un video del secuenciador VideoEscenas (src/VideoEscenas.tsx): la lista de escenas de la biblioteca
  (src/escenas/biblioteca/) con sus props, más voz, música, subtítulos y mezcla. Ejemplo: productos/natural-vaca-cabra.ts.
*/
export type VideoEscenasDatos = {
  id: string; // clave del video (scripts/variantes.mjs)
  duracion: number;
  voz: string; // en public/
  musica: string; // en public/ (ya editada para terminar en su golpe final)
  captions: Caption[];
  fondo: string; // color de base detrás de las escenas
  escenas: EscenaDatos[];
  sinSubtitulos: [number, number][];
  subtitulos: {color: string; tramos: [number, number, string][]}; // palabra activa: `color`, o el de su tramo [desde, hasta, color]
  efectos: Efecto[];
  mezcla: ProductoVideo['mezcla'];
};
