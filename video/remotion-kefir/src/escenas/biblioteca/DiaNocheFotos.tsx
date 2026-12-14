import React from 'react';
import {AbsoluteFill, interpolateColors} from 'remotion';
import {EIO, rampa, useT} from '../../anim';
import {CapasFoto, type FotoCapas} from '../../componentes/CapasFoto';
import {FraseClave, type Bloque} from '../../componentes/FraseClave';
import {IconoLuna, IconoSol} from '../../componentes/Iconos';
import {InsigniaPaso, NumeroGigante} from '../../componentes/NumeroPaso';

export type DiaNocheFotosProps = {
  dia: FotoCapas; noche: FotoCapas; // misma botella en el mismo lugar: el cambio es un match cut
  cambio: [number, number]; // de la mañana a la noche
  arco: {cx: number; cy: number; r: number}; // el sol baja por la derecha del arco y la luna sube por la izquierda
  luz: {dia: string; noche: string}; // temperatura de la luz sobre la foto
  numero: {n: string; en: number};
  textos: Bloque[];
  color: string; tinta: string;
};

/*
  Paso de mañana a noche con dos fotos: la de noche se descubre con un barrido de derecha a izquierda mientras el sol
  se hunde por un arco y la luna sube por el otro lado; la luz pasa de cálida a fría.
*/
export const DiaNocheFotos: React.FC<DiaNocheFotosProps> = ({dia, noche, cambio, arco, luz, numero, textos, color, tinta}) => {
  const t = useT();
  const p = rampa(t, cambio[0], cambio[1], 0, 1, EIO);
  const borde = 120 - p * 140; // % del ancho donde termina la foto de día
  const mascara = `linear-gradient(to right, #000 ${borde - 20}%, transparent ${borde}%)`;
  const astro = (ang: number) => ({x: arco.cx + Math.cos(ang) * arco.r, y: arco.cy - Math.sin(ang) * arco.r});
  const sol = astro((Math.PI * (0.35 - p * 0.45))), luna = astro(Math.PI * (1.1 - p * 0.45));
  return (
    <AbsoluteFill>
      <CapasFoto t={t} foto={noche} />
      {p < 1 && <AbsoluteFill style={{WebkitMaskImage: mascara, maskImage: mascara}}><CapasFoto t={t} foto={dia} enFondo={<NumeroGigante t={t} n={numero.n} en={numero.en} color={color} />} /></AbsoluteFill>}
      <AbsoluteFill style={{background: interpolateColors(p, [0, 1], [luz.dia, luz.noche]), mixBlendMode: 'soft-light', opacity: 0.45}} />
      <div style={{position: 'absolute', left: sol.x - 70, top: sol.y - 70, opacity: 1 - p, filter: 'drop-shadow(0 0 30px #FFD27A)'}}><IconoSol tam={140} color="#FFE3A3" /></div>
      <div style={{position: 'absolute', left: luna.x - 60, top: luna.y - 60, opacity: p, filter: 'drop-shadow(0 0 26px #CFE6FF)'}}><IconoLuna tam={120} color="#E9F2FF" /></div>
      <InsigniaPaso t={t} n={numero.n} en={numero.en} color={color} tinta={tinta} />
      {textos.map((b, i) => <FraseClave key={i} t={t} b={b} acento={color} />)}
    </AbsoluteFill>
  );
};
