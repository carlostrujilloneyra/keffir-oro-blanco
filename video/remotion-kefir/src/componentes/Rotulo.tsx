import React from 'react';
import {cl, muelle, rampa} from '../anim';
import {FUENTE, PAPEL} from '../tema';

/*
  Rótulo con línea: cifra grande en Anton (`num` en el color de acento, `unidad` más chica en papel) centrada en `x`, `y` (su
  borde de arriba), y una línea fina con un punto que baja hasta `punto` (la tapa del producto al que apunta). Entra con
  rebote cuando la voz lo dice (`en`) y se va en `sale`. Va en las coordenadas de la imagen: dentro de `enCapa` de CapasFoto
  sigue al producto cuando se mueve la cámara.
*/
export const Rotulo: React.FC<{t: number; en: number; sale?: number; num: string; unidad: string; x: number; y: number; tam: number; punto: [number, number]; color: string}> = ({
  t, en, sale, num, unidad, x, y, tam, punto, color,
}) => {
  if (t < en - 0.02) return null;
  const fuera = sale === undefined ? 0 : rampa(t, sale, sale + 0.24);
  if (fuera >= 1) return null;
  const p = muelle(t, en, true), l = rampa(t, en + 0.12, en + 0.5);
  const yTexto = y + tam * 1.02, largo = punto[1] - yTexto;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - fuera, pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: x, top: y, translate: '-50% 0', whiteSpace: 'nowrap', fontFamily: FUENTE.anton, fontSize: tam, lineHeight: 1, opacity: cl(p * 3), scale: `${0.6 + 0.4 * p}`,
        transformOrigin: '50% 100%', textShadow: '0 10px 40px rgba(0,0,0,.55)'}}>
        <span style={{color}}>{num}</span><span style={{color: PAPEL, fontSize: tam * 0.62, marginLeft: tam * 0.1}}>{unidad}</span>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <line x1={x} y1={yTexto} x2={x + (punto[0] - x) * l} y2={yTexto + largo * l} stroke={color} strokeWidth={4} strokeLinecap="round" />
        <circle cx={punto[0]} cy={punto[1]} r={9 * cl((l - 0.7) * 3.3)} fill={color} />
      </svg>
    </div>
  );
};
