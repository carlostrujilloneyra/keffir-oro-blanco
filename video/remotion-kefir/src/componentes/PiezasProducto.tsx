import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {cl, rampa} from '../anim';
import type {ProductoVideo, Tarjeta} from '../datos/productos/tipos';

// Piezas de la plantilla VideoProducto: viñeta, flash, sacudón, tarjeta de etiqueta, ícono de probióticos y barrido de luz.

// viñeta vino en los bordes (45 % en los clips reales): une las escenas reales con las de IA
export const Vineta: React.FC<{fuerza?: number}> = ({fuerza = 0.45}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse 76% 60% at 50% 48%, rgba(34,16,26,0) 46%, rgba(34,16,26,${fuerza}) 100%)`, pointerEvents: 'none'}} />
);

// destello blanco de 2 frames en los golpes
export const Flash: React.FC<{t: number; en: number[]}> = ({t, en}) => {
  const activo = en.some((e) => t >= e && t < e + 2 / 30 - 1e-4);
  return activo ? <AbsoluteFill style={{background: '#FFFFFF', opacity: 0.85}} /> : null;
};

// micro-sacudón de cámara al golpe: 6 px que se apagan en 0.22 s
export const sacudon = (t: number, golpes: number[], px = 6): [number, number] => {
  for (const g of golpes) {
    const d = t - g;
    if (d >= 0 && d < 0.22) {
      const a = px * (1 - d / 0.22);
      return [a * Math.sin(d * 95), a * Math.cos(d * 71)];
    }
  }
  return [0, 0];
};

/*
  Tarjeta de etiqueta: una o dos líneas recortadas del PDF, nítidas, en una tarjeta limpia (borde redondeado, sombra suave)
  que flota sobre el hero oscurecido. El marcador rosa recorre las líneas en orden con `p` (0 → 1); en el bloque negro de
  ingredientes es un subrayado.
*/
export const TarjetaEtiqueta: React.FC<{tarjeta: Tarjeta; etiqueta: ProductoVideo['etiqueta']; rosa: string; p: number; cx?: number; cy?: number; entra?: number}> = ({tarjeta, etiqueta: ETIQUETA, rosa, p, cx = 496, cy = 1060, entra = 1}) => {
  const {lineas, ancho, fondo, marca} = tarjeta;
  const altos = lineas.map(([u0, v0, u1, v1]) => (ancho * (v1 - v0) * ETIQUETA.alto) / ((u1 - u0) * ETIQUETA.ancho));
  const pad = 26, alto = altos.reduce((a, b) => a + b, 0) + pad * 2;
  return (
    <div style={{position: 'absolute', left: cx - ancho / 2 - pad, top: cy - alto / 2, width: ancho + pad * 2, height: alto, borderRadius: 28, background: fondo, overflow: 'hidden',
      boxShadow: '0 30px 70px rgba(0,0,0,.45), 0 6px 18px rgba(0,0,0,.25)', opacity: cl(entra * 3), scale: `${0.82 + entra * 0.18}`, translate: `0 ${(1 - cl(entra)) * 40}px`}}>
      {lineas.map(([u0, v0, u1], i) => {
        const k = ancho / ((u1 - u0) * ETIQUETA.ancho), h = altos[i], top = pad + altos.slice(0, i).reduce((a, b) => a + b, 0);
        const pl = cl(p * lineas.length - i);
        return (
          <div key={i} style={{position: 'absolute', left: pad, top, width: ancho, height: h, overflow: 'hidden'}}>
            <Img src={staticFile(ETIQUETA.src)} style={{position: 'absolute', left: -u0 * ETIQUETA.ancho * k, top: -v0 * ETIQUETA.alto * k, width: ETIQUETA.ancho * k, height: ETIQUETA.alto * k, maxWidth: 'none'}} />
            {marca === 'marcador' ? (
              <div style={{position: 'absolute', left: 0, top: h * 0.24, height: h * 0.56, width: ancho * pl, background: rosa, mixBlendMode: 'multiply', borderRadius: 8}} />
            ) : (
              <div style={{position: 'absolute', left: ancho * 0.02, top: h * 0.8, height: Math.max(7, h * 0.07), width: ancho * 0.96 * pl, background: rosa, borderRadius: 8, boxShadow: `0 0 14px ${rosa}`}} />
            )}
          </div>
        );
      })}
    </div>
  );
};

/*
  Ícono de probióticos propio (el de la etiqueta trae marca de agua de Adobe Stock): racimo de células unidas,
  estilo metaball (desenfoque + umbral de alfa), en el mismo gris #222 de los otros íconos.
*/
const CELULAS: [number, number, number][] = [[50, 30, 13], [33, 44, 11], [52, 52, 14], [70, 44, 10], [40, 66, 10], [62, 70, 11], [78, 62, 7], [25, 60, 6], [47, 84, 6], [72, 26, 6], [30, 28, 5]];
export const IconoProbioticosRacimo: React.FC<{tam?: number; color?: string; id?: string}> = ({tam = 100, color = '#222222', id = 'racimo'}) => (
  <svg width={tam} height={tam} viewBox="0 0 100 100" style={{flexShrink: 0, overflow: 'visible'}}>
    <defs>
      <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="3.2" result="b" />
        <feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" />
      </filter>
    </defs>
    <g filter={`url(#${id})`} fill={color}>
      {CELULAS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}
    </g>
    {/* brillos: se lee como célula viva, no como mancha */}
    <g fill="#FFFFFF" opacity=".55">
      {CELULAS.filter(([, , r]) => r >= 10).map(([x, y, r], i) => <circle key={i} cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.22} />)}
    </g>
  </svg>
);

// barrido de luz diagonal sobre la botella del hero (rectángulo redondeado con los bordes desvanecidos)
export const BarridoLuz: React.FC<{t: number; en: number; x: number; y: number; ancho: number; alto: number; dur?: number}> = ({t, en, x, y, ancho, alto, dur = 0.9}) => {
  const p = rampa(t, en, en + dur, 0, 1, (k) => k);
  if (p <= 0 || p >= 1) return null;
  const mascara = 'linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)';
  return (
    <div style={{position: 'absolute', left: x, top: y, width: ancho, height: alto, borderRadius: ancho * 0.22, mixBlendMode: 'screen', WebkitMaskImage: mascara, maskImage: mascara,
      background: `linear-gradient(112deg, rgba(255,255,255,0) ${p * 170 - 55}%, rgba(255,255,255,.5) ${p * 170 - 38}%, rgba(255,255,255,0) ${p * 170 - 20}%)`}} />
  );
};
