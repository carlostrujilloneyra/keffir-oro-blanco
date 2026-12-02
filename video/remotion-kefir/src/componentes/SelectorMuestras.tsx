import React from 'react';
import {interpolate} from 'remotion';
import {cl, muelle} from '../anim';
import {FUENTE, PAPEL} from '../tema';
import {VIDRIO} from './Vidrio';

export type Muestra = {etiqueta: string; color: string; brillo: string}; // tapa: color base y su reflejo

/*
  Selector de muestras de color (como el de un configurador de producto): una pastilla de vidrio oscuro con una muestra
  por opción y un aro que marca la activa. Entra en `en`; en `cambio` el aro salta de `de` a `a` con un muelle.
*/
export const SelectorMuestras: React.FC<{t: number; en: number; muestras: Muestra[]; de: number; a: number; cambio?: number; cx: number; y: number; tam?: number}> = ({
  t, en, muestras, de, a, cambio, cx, y, tam = 124,
}) => {
  const entra = muelle(t, en);
  const salto = cambio === undefined ? 0 : muelle(t, cambio, true);
  const activa = interpolate(salto, [0, 1], [de, a]);
  const paso = tam + 190, ancho = paso * muestras.length + 30;
  return (
    <div style={{...VIDRIO, background: 'rgba(6,12,22,.72)', border: '1.5px solid rgba(255,255,255,.22)', position: 'absolute', left: cx - ancho / 2, top: y, width: ancho, height: tam + 104, borderRadius: 36, opacity: cl(entra * 2), translate: `0 ${(1 - entra) * 60}px`}}>
      {/* aro de la muestra activa, viaja entre las dos */}
      <div style={{position: 'absolute', left: 15 + paso * activa + paso / 2 - tam / 2 - 10, top: 14, width: tam + 20, height: tam + 20, borderRadius: '50%', border: `4px solid ${PAPEL}`,
        boxShadow: '0 0 22px rgba(255,255,255,.55)', scale: `${1 + Math.sin(Math.PI * salto) * 0.12}`}} />
      {muestras.map((m, i) => {
        const cerca = 1 - Math.min(1, Math.abs(activa - i));
        return (
          <div key={m.etiqueta} style={{position: 'absolute', left: 15 + paso * i, top: 24, width: paso, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>
            <div style={{width: tam, height: tam, borderRadius: '50%', background: `radial-gradient(circle at 34% 28%, ${m.brillo} 0%, ${m.color} 46%, #000 120%)`,
              boxShadow: 'inset 0 -6px 10px rgba(0,0,0,.4), 0 8px 18px rgba(0,0,0,.35)'}} />
            <div style={{fontFamily: FUENTE.txt, fontWeight: 700, fontSize: 42, color: PAPEL, opacity: 0.55 + cerca * 0.45, whiteSpace: 'nowrap'}}>{m.etiqueta}</div>
          </div>
        );
      })}
    </div>
  );
};
