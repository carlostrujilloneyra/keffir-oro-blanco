import React from 'react';
import {Img, staticFile} from 'remotion';

/*
  Logo real (public/img/trialferi-logo.png) pegado sobre el logo de la etiqueta de una imagen IA cuando este sale con
  errores: mismo centro (`x`, `y`) y diámetro (`d`), en px del cuadro 1080x1920. `luz` (1 = igual) iguala el brillo de la
  escena y `lado` es de dónde viene la luz (-1 izquierda, 1 derecha): el lado contrario se oscurece como el vidrio curvo.
  Se dibuja dentro del plano de la imagen, así se mueve con ella.
*/
export type Parche = {x: number; y: number; d: number; luz?: number; lado?: -1 | 1};

// el círculo del logo ocupa el 85.4 % del ancho del PNG (1224x1138), con su centro en (49.55 %, 49.25 %)
const CIRCULO = 0.854, CX = 0.4955, CY = 0.4925, PROPORCION = 1138 / 1224;

export const ParcheLogo: React.FC<{p: Parche}> = ({p}) => {
  const {x, y, d, luz = 1, lado = -1} = p;
  const ancho = d / CIRCULO, alto = ancho * PROPORCION;
  return (
    <div style={{position: 'absolute', left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: '50%', overflow: 'hidden'}}>
      <Img src={staticFile('img/trialferi-logo.png')} style={{position: 'absolute', width: ancho, height: alto, left: d / 2 - ancho * CX, top: d / 2 - alto * CY, filter: `brightness(${luz})`}} />
      <div style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply', background: `linear-gradient(${lado < 0 ? 90 : 270}deg, rgba(255,255,255,0) 35%, rgba(40,48,64,.38) 100%)`}} />
    </div>
  );
};
