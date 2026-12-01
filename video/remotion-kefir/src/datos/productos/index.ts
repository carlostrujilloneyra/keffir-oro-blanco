import {frutosBosque} from './frutos-bosque';
import type {ProductoVideo} from './tipos';

// Productos de la plantilla VideoProducto: clave → datos. Para un video nuevo, agrega aquí su archivo (ver PATRON-VIDEOS-TRIALFERI.md).
export const PRODUCTOS: Record<string, ProductoVideo> = {
  'frutos-bosque': frutosBosque,
};
