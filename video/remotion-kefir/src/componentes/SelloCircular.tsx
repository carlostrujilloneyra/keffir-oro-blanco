import React from 'react';
import {cl, muelle} from '../anim';
import {FUENTE, PAPEL, TINTA} from '../tema';
import type {Icono} from './Vidrio';

/*
  Sello circular con ícono, estilo de la etiqueta (disco negro, anillo y trazo blanco): el ícono arriba y el texto en líneas
  debajo. Entra con rebote (sticker-pop) y un giro suave que se asienta; el aro de puntos gira lento y el sello flota. Con
  `sale` se va con un desvanecido. Texto de 38 px o más con d ≥ 270.
*/
export const SelloCircular: React.FC<{
  t: number; en: number; sale?: number; x: number; y: number; d: number; lineas: [string, number][]; Icono: Icono; fondo?: string; color?: string; inclinacion?: number;
}> = ({t, en, sale, x, y, d, lineas, Icono, fondo = TINTA, color = PAPEL, inclinacion = -8}) => {
  if (t < en - 0.02) return null;
  const fuera = sale === undefined ? 0 : cl((t - sale) / 0.25);
  if (fuera >= 1) return null;
  const s = muelle(t, en, true);
  const flota = Math.sin((t - en) * 1.7) * 4;
  return (
    <svg width={d} height={d} viewBox="-104 -104 208 208" style={{position: 'absolute', left: x - d / 2, top: y - d / 2 + flota, overflow: 'visible', opacity: cl(s * 2.5) * (1 - fuera),
      rotate: `${inclinacion - (1 - s) * 120}deg`, scale: `${0.55 + s * 0.45}`, filter: 'drop-shadow(0 14px 24px rgba(0,0,0,.45))'}}>
      <circle r="100" fill={fondo} />
      <circle r="94" fill="none" stroke={color} strokeWidth="2.2" opacity=".9" />
      <g style={{rotate: `${(t - en) * 12}deg`, transformOrigin: '0 0'}}>
        <circle r="88" fill="none" stroke={color} strokeWidth="3" strokeDasharray="0.1 9.2" strokeLinecap="round" opacity=".55" />
      </g>
      <g transform="translate(-24 -80)"><Icono tam={48} color={color} /></g>
      {lineas.map(([txt, tam], i) => (
        <text key={txt} y={-14 + lineas.slice(0, i).reduce((a, [, h]) => a + h * 1.02, 0) + tam * 0.9} textAnchor="middle" fontFamily={FUENTE.anton} fontSize={tam} letterSpacing=".3" fill={color}>{txt}</text>
      ))}
    </svg>
  );
};
