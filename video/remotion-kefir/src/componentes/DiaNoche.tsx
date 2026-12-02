import React from 'react';
import {interpolateColors, random} from 'remotion';
import {EIO, rampa} from '../anim';
import {ALTO, ANCHO, PAPEL} from '../tema';
import {IconoLuna, IconoSol} from './Iconos';

export type Cielo = {dia: [string, string]; noche: [string, string]}; // [arriba, abajo] del degradado

/*
  Fondo que pasa de día a noche entre `de` y `hasta`: el cielo cambia de color, el sol baja y la luna sube por el mismo
  arco (centro y radio en `arco`), salen estrellas y un reloj adelanta de la mañana (7:00) a la noche (21:00).
*/
export const DiaNoche: React.FC<{t: number; de: number; hasta: number; cielo: Cielo; arco: {x: number; y: number; r: number}; reloj: {x: number; y: number; d: number}; semilla?: string}> = ({
  t, de, hasta, cielo, arco, reloj, semilla = 'estrellas',
}) => {
  const p = rampa(t, de, hasta, 0, 1, EIO);
  const arriba = interpolateColors(p, [0, 1], [cielo.dia[0], cielo.noche[0]]);
  const abajo = interpolateColors(p, [0, 1], [cielo.dia[1], cielo.noche[1]]);
  const astro = (q: number) => ({x: arco.x + Math.cos(Math.PI * (1.05 + q * 0.5)) * arco.r, y: arco.y + Math.sin(Math.PI * (1.05 + q * 0.5)) * arco.r});
  const sol = astro(0.6 - p * 0.7), luna = astro(1.9 - p * 0.75); // el sol se pone a la izquierda y la luna sale por la derecha
  const horas = 7 + p * 14;
  const aguja = (ang: number, largo: number, grosor: number) => (
    <line x1={0} y1={0} x2={Math.sin((ang * Math.PI) / 180) * largo} y2={-Math.cos((ang * Math.PI) / 180) * largo} stroke={PAPEL} strokeWidth={grosor} strokeLinecap="round" />
  );
  return (
    <div style={{position: 'absolute', inset: 0, background: `linear-gradient(to bottom, ${arriba} 0%, ${abajo} 100%)`}}>
      {Array.from({length: 40}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: random(`${semilla}-x${i}`) * ANCHO, top: random(`${semilla}-y${i}`) * ALTO * 0.55, width: 3 + (i % 3) * 2, height: 3 + (i % 3) * 2, borderRadius: '50%',
          background: '#FFFFFF', opacity: p * (0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i)))}} />
      ))}
      <div style={{position: 'absolute', left: sol.x - 80, top: sol.y - 80, opacity: 1 - p, filter: 'drop-shadow(0 0 30px #FFD27A)'}}><IconoSol tam={160} color="#FFE3A3" /></div>
      <div style={{position: 'absolute', left: luna.x - 70, top: luna.y - 70, opacity: p, filter: 'drop-shadow(0 0 26px #CFE6FF)'}}><IconoLuna tam={140} color="#E9F2FF" /></div>
      <svg width={reloj.d} height={reloj.d} viewBox={`${-reloj.d / 2} ${-reloj.d / 2} ${reloj.d} ${reloj.d}`} style={{position: 'absolute', left: reloj.x - reloj.d / 2, top: reloj.y - reloj.d / 2}}>
        <circle r={reloj.d / 2 - 4} fill="rgba(255,255,255,.08)" stroke={PAPEL} strokeWidth="5" />
        {Array.from({length: 12}, (_, i) => {
          const q = (i / 12) * Math.PI * 2, r = reloj.d / 2 - 16;
          return <circle key={i} cx={Math.cos(q) * r} cy={Math.sin(q) * r} r={i % 3 ? 3 : 5} fill={PAPEL} />;
        })}
        {aguja((horas % 12) * 30, reloj.d * 0.24, 8)}
        {aguja((horas % 1) * 360, reloj.d * 0.36, 5)}
        <circle r={8} fill={PAPEL} />
      </svg>
    </div>
  );
};
