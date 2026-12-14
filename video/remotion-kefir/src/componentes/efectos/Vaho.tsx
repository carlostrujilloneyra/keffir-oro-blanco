import React from 'react';
import {random} from 'remotion';
import {cl} from '../../anim';

/*
  Vaho frío: jirones de niebla blanca que suben despacio y se deshacen alrededor de (`x`, `y`) en un ancho `ancho`,
  desde `en` (fundido de 0.6 s). Deterministas con random(semilla).
*/
export const Vaho: React.FC<{t: number; en: number; x: number; y: number; ancho: number; n?: number; semilla?: string}> = ({t, en, x, y, ancho, n = 9, semilla = 'vaho'}) => {
  const entra = cl((t - en) / 0.6);
  if (entra <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: entra}}>
      {Array.from({length: n}, (_, i) => {
        const periodo = 3.2 + random(`${semilla}-p${i}`) * 2;
        const u = ((t - en) / periodo + random(`${semilla}-f${i}`)) % 1;
        const tam = 220 + random(`${semilla}-s${i}`) * 220;
        const cx = x + (random(`${semilla}-x${i}`) - 0.5) * ancho + Math.sin(t * 0.8 + i * 2) * 30;
        const cy = y - u * 520;
        return (
          <div key={i} style={{position: 'absolute', left: cx - tam / 2, top: cy - tam * 0.3, width: tam, height: tam * 0.6, borderRadius: '50%',
            background: 'radial-gradient(closest-side, rgba(230,242,255,.42), rgba(230,242,255,0))', opacity: Math.sin(u * Math.PI) * 0.8, scale: `${0.7 + u * 0.6}`, filter: 'blur(14px)'}} />
        );
      })}
    </div>
  );
};
