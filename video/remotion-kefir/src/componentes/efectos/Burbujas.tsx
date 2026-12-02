import React from 'react';
import {random} from 'remotion';
import {cl} from '../../anim';

/*
  Burbujas de fermentación: suben dentro de la caja (`x0`-`x1`, `y0`-`y1`), crecen al subir y revientan arriba en un aro
  que se abre. Aparecen desde `desde` (fundido de 0.4 s). `color` es el del borde y el brillo.
*/
export const Burbujas: React.FC<{t: number; desde: number; x0: number; x1: number; y0: number; y1: number; n?: number; tam?: number; color?: string; semilla?: string}> = ({
  t, desde, x0, x1, y0, y1, n = 22, tam = 26, color = 'rgba(255,255,255,.85)', semilla = 'burbujas',
}) => {
  const entra = cl((t - desde) / 0.4);
  if (entra <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: entra}}>
      {Array.from({length: n}, (_, i) => {
        const periodo = 1.8 + random(`${semilla}-p${i}`) * 1.8;
        const u = ((t - desde) / periodo + random(`${semilla}-f${i}`)) % 1;
        const r = tam * (0.35 + random(`${semilla}-s${i}`) * 0.65) * (0.45 + u * 0.75);
        const x = x0 + random(`${semilla}-x${i}`) * (x1 - x0) + Math.sin(t * 2.2 + i * 1.7) * 10;
        const y = y1 - u * (y1 - y0);
        if (u > 0.9) {
          // revienta: aro que se abre y se apaga
          const q = (u - 0.9) / 0.1;
          return <div key={i} style={{position: 'absolute', left: x - r * (1 + q), top: y - r * (1 + q), width: r * 2 * (1 + q), height: r * 2 * (1 + q), borderRadius: '50%', border: `2px solid ${color}`, opacity: 1 - q}} />;
        }
        return (
          <div key={i} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `2px solid ${color}`,
            background: 'radial-gradient(circle at 32% 28%, rgba(255,255,255,.85) 0%, rgba(255,255,255,.12) 26%, rgba(255,255,255,.04) 70%)', opacity: cl(u * 6)}} />
        );
      })}
    </div>
  );
};
