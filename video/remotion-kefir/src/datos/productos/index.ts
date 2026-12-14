import {comoTomarKefir} from './como-tomar-kefir';
import {frutosBosque} from './frutos-bosque';
import {naturalVacaCabra} from './natural-vaca-cabra';
import {naturalVacaCabraEcocultivo} from './natural-vaca-cabra-ecocultivo';
import type {ProductoVideo, VideoEscenasDatos} from './tipos';

// Productos de la plantilla VideoProducto: clave → datos. Para un video nuevo, agrega aquí su archivo (ver PATRON-VIDEOS-TRIALFERI.md).
export const PRODUCTOS: Record<string, ProductoVideo> = {
  'frutos-bosque': frutosBosque,
};

// Videos del secuenciador VideoEscenas (escenas de la biblioteca elegidas en el archivo de datos): clave → datos.
export const VIDEOS_ESCENAS: Record<string, VideoEscenasDatos> = {
  'natural-vaca-cabra': naturalVacaCabra,
  'natural-vaca-cabra-ecocultivo': naturalVacaCabraEcocultivo,
  'como-tomar-kefir': comoTomarKefir,
};
