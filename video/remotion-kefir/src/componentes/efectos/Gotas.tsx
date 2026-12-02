import React from 'react';
import {random} from 'remotion';
import {EIO, rampa} from '../../anim';
import {ALTO, ANCHO} from '../../tema';

// Gota de agua sobre vidrio o texto: transparente, con borde claro, brillo arriba y sombra abajo.
const GOTA: React.CSSProperties = {
  borderRadius: '50% 50% 50% 50% / 56% 56% 44% 44%',
  background: 'radial-gradient(circle at 36% 30%, rgba(255,255,255,.95) 0%, rgba(255,255,255,.35) 22%, rgba(255,255,255,.06) 58%, rgba(255,255,255,.28) 100%)',
  boxShadow: 'inset 0 -3px 5px rgba(255,255,255,.35), 0 4px 8px rgba(0,0,0,.25)',
};

/*
  Gotas en parallax: 3 capas de gotas quietas que flotan delante de la imagen a distinta velocidad (las cercanas, más
  grandes, más rápidas y algo desenfocadas). Dan profundidad a las imágenes IA sin moverlas.
*/
export const GotasParallax: React.FC<{t: number; n?: number; semilla?: string; opacidad?: number}> = ({t, n = 15, semilla = 'parallax', opacidad = 0.8}) => (
  <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: opacidad}}>
    {Array.from({length: n}, (_, i) => {
      const capa = i % 3, tam = [10, 18, 32][capa] * (0.7 + random(`${semilla}-s${i}`) * 0.6);
      const vel = [14, 30, 58][capa];
      const x = random(`${semilla}-x${i}`) * ANCHO + Math.sin(t * 0.6 + i) * (6 + capa * 5);
      const y = ((random(`${semilla}-y${i}`) * (ALTO + 200) - t * vel) % (ALTO + 200) + ALTO + 200) % (ALTO + 200) - 100;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: tam, height: tam * 1.12, filter: capa === 2 ? 'blur(2.5px)' : undefined, ...GOTA}} />;
    })}
  </div>
);

/*
  Gotas sobre el texto: caen sobre la caja del título (`x`, `y`, `ancho`, `alto`) al entrar en `en`, se aplastan al
  tocarlo y resbalan despacio dejando una estela.
*/
export const GotasTexto: React.FC<{t: number; en: number; x: number; y: number; ancho: number; alto: number; n?: number; semilla?: string}> = ({t, en, x, y, ancho, alto, n = 5, semilla = 'texto'}) => (
  <div style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
    {Array.from({length: n}, (_, i) => {
      const llega = en + 0.1 + random(`${semilla}-t${i}`) * 0.5, dt = t - llega;
      if (dt < -0.25) return null;
      const gx = x + (0.08 + random(`${semilla}-x${i}`) * 0.84) * ancho, gy = y + random(`${semilla}-y${i}`) * alto * 0.4;
      const tam = 16 + random(`${semilla}-s${i}`) * 14;
      if (dt < 0) {
        // cayendo hacia el texto
        const c = 1 + dt / 0.25;
        return <div key={i} style={{position: 'absolute', left: gx - tam / 2, top: gy - (1 - c) * 420 - tam, width: tam * 0.8, height: tam * 1.6, ...GOTA}} />;
      }
      const aplasta = 1 - rampa(dt, 0, 0.18, 0, 1, EIO) * 0.4;
      const baja = rampa(dt, 0.4 + random(`${semilla}-d${i}`) * 0.6, 3.2, 0, alto * 0.8, (k) => k * k);
      const fuera = 1 - rampa(dt, 2.6, 3.4);
      return (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: gx - 3, top: gy - tam * 0.3, width: 6, height: baja, borderRadius: 3, background: 'linear-gradient(rgba(255,255,255,.05), rgba(255,255,255,.3))', opacity: fuera}} />
          <div style={{position: 'absolute', left: gx - tam / 2, top: gy + baja - tam * 0.6, width: tam * (2 - aplasta), height: tam * aplasta * 1.1, opacity: fuera, ...GOTA}} />
        </React.Fragment>
      );
    })}
  </div>
);

/*
  Condensación viva: una gota quieta sobre el vidrio que en `en` empieza a resbalar (avanza a tirones, como en un vidrio
  frío) a lo largo de `largo` px, dejando un rastro limpio.
*/
export const Condensacion: React.FC<{t: number; en: number; x: number; y: number; largo: number; tam?: number; semilla?: string}> = ({t, en, x, y, largo, tam = 18, semilla = 'condensa'}) => {
  const dt = Math.max(0, t - en);
  // avance a tirones: rampa con escalones suaves
  const tirones = dt * 1.6 + Math.sin(dt * 9 + random(semilla) * 6) * 0.12;
  const baja = Math.min(largo, (tirones * tirones * largo) / 9);
  const ondula = Math.sin(dt * 3 + random(`${semilla}-o`) * 6) * 4;
  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: x - tam * 0.18 + ondula / 2, top: y, width: tam * 0.36, height: baja, borderRadius: tam, background: 'linear-gradient(rgba(255,255,255,.04), rgba(255,255,255,.22))'}} />
      <div style={{position: 'absolute', left: x - tam / 2 + ondula, top: y + baja - tam * 0.4, width: tam, height: tam * 1.25, ...GOTA}} />
    </div>
  );
};
