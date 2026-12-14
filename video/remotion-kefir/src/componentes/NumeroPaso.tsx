import React from 'react';
import {interpolate} from 'remotion';
import {cl, EIO, muelle, rampa} from '../anim';
import {FUENTE, SEGURA} from '../tema';

/*
  Número de paso en dos piezas. `NumeroGigante` entra en Anton con golpe y rebote cuando la voz lo dice (`en`) y, a los
  0.45 s, se encoge en 0.4 s hacia la esquina; va DETRÁS del producto (se pone en `enFondo` de CapasFoto, antes de la capa
  recortada, o antes del recorte en una escena propia) y se apaga al llegar. `InsigniaPaso`, delante de todo, es el círculo
  fijo arriba a la izquierda que toma su lugar y queda todo el paso.
*/
export const INSIGNIA = {x: SEGURA.x0, y: 236, d: 132}; // los titulares de un paso empiezan debajo (y ≥ 400)

const encoge = (t: number, en: number) => rampa(t, en + 0.45, en + 0.85, 0, 1, EIO);

export const NumeroGigante: React.FC<{t: number; n: string; en: number; color: string; tam?: number; centro?: [number, number]}> = ({
  t, n, en, color, tam = 600, centro = [400, 800],
}) => {
  const e = encoge(t, en);
  if (t < en - 0.02 || e >= 1) return null;
  const p = muelle(t, en, true);
  return (
    <div style={{position: 'absolute', left: interpolate(e, [0, 1], [centro[0], INSIGNIA.x + INSIGNIA.d / 2]), top: interpolate(e, [0, 1], [centro[1], INSIGNIA.y + INSIGNIA.d / 2]),
      translate: '-50% -50%', fontFamily: FUENTE.anton, fontSize: interpolate(e, [0, 1], [tam, INSIGNIA.d * 0.72]), lineHeight: 1, color, scale: `${1.5 - 0.5 * p}`,
      opacity: cl(p * 3) * (1 - rampa(e, 0.75, 1)), textShadow: `0 20px 60px rgba(0,0,0,${0.5 * (1 - e)})`}}>{n}</div>
  );
};

export const InsigniaPaso: React.FC<{t: number; n: string; en: number; color: string; tinta: string}> = ({t, n, en, color, tinta}) => {
  const e = rampa(encoge(t, en), 0.7, 1);
  if (e <= 0) return null;
  return (
    <div style={{position: 'absolute', left: INSIGNIA.x, top: INSIGNIA.y, width: INSIGNIA.d, height: INSIGNIA.d, borderRadius: '50%', background: color, display: 'grid', placeItems: 'center',
      fontFamily: FUENTE.anton, fontSize: INSIGNIA.d * 0.72, lineHeight: 1, color: tinta, opacity: e, scale: `${0.6 + 0.4 * e}`, boxShadow: '0 10px 30px rgba(0,0,0,.45)'}}>{n}</div>
  );
};
