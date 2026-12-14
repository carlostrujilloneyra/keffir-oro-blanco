import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {muelle, rampa, SUAVE, useT} from '../../anim';
import {FraseClave, type Bloque} from '../../componentes/FraseClave';
import {InsigniaPaso, NumeroGigante} from '../../componentes/NumeroPaso';
import {useTramo} from './comun';

export type BarraGradualProps = {
  // recorte con fondo transparente anclado a la esquina inferior izquierda del cuadro (la mano entra por el borde), nunca por
  // encima de su tamaño: `escala` [inicio, fin] del push-out lento del tramo, con la esquina fija. Con escala < ancho del
  // cuadro / ancho del recorte se vería su borde derecho: `escala` no baja de ahí
  recorte: {src: string; ancho: number; alto: number; escala: [number, number]};
  fondo: string; halo: string;
  escalones: {en: number[]; x: number; y: number; ancho: number; alto: number}; // barras que se encienden una por golpe de voz
  numero: {n: string; en: number};
  textos: Bloque[];
  color: string; tinta: string;
};

/*
  "Poco a poco": barras de alto creciente (sin cifras) que se encienden una a una, sobre un recorte anclado a la esquina
  inferior izquierda de un fondo liso con halo y sombra, que se aleja despacio y flota apenas en parallax.
*/
export const BarraGradual: React.FC<BarraGradualProps> = ({recorte, fondo, halo, escalones, numero, textos, color, tinta}) => {
  const t = useT();
  const {inicio, fin} = useTramo();
  const escala = rampa(t, inicio, fin, recorte.escala[0], recorte.escala[1], SUAVE);
  const flota = Math.sin(t * 1.3); // −1…1: el recorte solo baja y se corre a la izquierda, así nunca se abre un hueco en el borde
  const n = escalones.en.length, separa = 16, anchoBarra = (escalones.ancho - separa * (n - 1)) / n;
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 55% at 50% 62%, ${halo} 0%, ${fondo} 70%)`}}>
      <NumeroGigante t={t} n={numero.n} en={numero.en} color={color} centro={[520, 820]} />
      <Img src={staticFile(recorte.src)} style={{position: 'absolute', left: 0, top: 1920 - recorte.alto, width: recorte.ancho, height: recorte.alto, transformOrigin: '0 100%',
        translate: `${-2 * Math.abs(flota)}px ${6 * Math.abs(flota)}px`, scale: `${escala}`, filter: 'drop-shadow(0 40px 50px rgba(0,0,0,.6))'}} />
      <InsigniaPaso t={t} n={numero.n} en={numero.en} color={color} tinta={tinta} />
      {textos.map((b, i) => <FraseClave key={i} t={t} b={b} acento={color} />)}
      {escalones.en.map((en, i) => {
        const h = (escalones.alto * (i + 1)) / n, p = t < en ? 0 : muelle(t, en, true);
        return (
          <div key={i} style={{position: 'absolute', left: escalones.x + i * (anchoBarra + separa), top: escalones.y + escalones.alto - h, width: anchoBarra, height: h, borderRadius: 12,
            border: '3px solid rgba(255,255,255,.4)', background: 'rgba(8,14,26,.55)', overflow: 'hidden', opacity: rampa(t, escalones.en[0] - 0.4, escalones.en[0])}}>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${Math.min(1, p) * 100}%`, background: `linear-gradient(to top, ${color}, #FFFFFF)`, boxShadow: `0 0 30px ${color}`}} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
