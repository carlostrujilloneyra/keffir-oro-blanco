import React from 'react';
import {random} from 'remotion';
import {cl} from '../../anim';

/*
  Frutos secos y arándanos que caen girando en tres profundidades (parallax): los lejanos, chicos, lentos y desenfocados;
  los cercanos, grandes y rápidos. Caen dentro de `zona` [x0, x1, y0, y1] en bucle desde `en` (fundido de 0.4 s).
  Todo sale de random(semilla): storyboard y render coinciden.
*/
type Pieza = 'almendra' | 'nuez' | 'arandano';
const PIEZAS: Pieza[] = ['almendra', 'nuez', 'arandano'];
const PLANOS = [{tam: 26, vel: 140, blur: 2.2, op: 0.55}, {tam: 44, vel: 230, blur: 0, op: 0.9}, {tam: 70, vel: 360, blur: 1.4, op: 1}];

const Forma: React.FC<{p: Pieza; tam: number; id: string}> = ({p, tam, id}) => (
  <svg width={tam} height={tam} viewBox="-50 -50 100 100" style={{overflow: 'visible'}}>
    <defs>
      <radialGradient id={`${id}-g`} cx="35%" cy="30%" r="75%">
        <stop offset="0" stopColor={p === 'arandano' ? '#7B86C9' : p === 'almendra' ? '#D9A46C' : '#C99A62'} />
        <stop offset="1" stopColor={p === 'arandano' ? '#1D2357' : p === 'almendra' ? '#7A4A22' : '#6B4520'} />
      </radialGradient>
    </defs>
    {p === 'almendra' && <path d="M0 -46 C28 -30 34 10 18 34 C10 46 -10 46 -18 34 C-34 10 -28 -30 0 -46Z" fill={`url(#${id}-g)`} />}
    {p === 'nuez' && <path d="M-40 -6 C-44 -30 -20 -42 0 -34 C20 -44 46 -28 40 -4 C46 18 26 40 2 34 C-20 42 -46 22 -40 -6Z" fill={`url(#${id}-g)`} stroke="#5A3818" strokeWidth="4" />}
    {p === 'arandano' && (
      <>
        <circle r="44" fill={`url(#${id}-g)`} />
        <path d="M0 -40 l5 9 l9 -3 l-4 9 l8 5 l-10 1 l-2 10 l-6 -8 l-6 8 l-2 -10 l-10 -1 l8 -5 l-4 -9 l9 3Z" fill="#141838" opacity=".8" transform="scale(.5) translate(0 -38)" />
      </>
    )}
  </svg>
);

export const CaidaFrutos: React.FC<{t: number; en: number; zona: [number, number, number, number]; n?: number; semilla?: string}> = ({
  t, en, zona: [x0, x1, y0, y1], n = 14, semilla = 'frutos',
}) => {
  const entra = cl((t - en) / 0.4);
  if (entra <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: entra}}>
      {Array.from({length: n}, (_, i) => {
        const plano = PLANOS[i % 3], pieza = PIEZAS[Math.floor(random(`${semilla}-p${i}`) * 3)];
        const alto = y1 - y0 + plano.tam * 2;
        const y = y0 - plano.tam + (((t - en) * plano.vel + random(`${semilla}-y${i}`) * alto) % alto);
        const x = x0 + random(`${semilla}-x${i}`) * (x1 - x0) + Math.sin(t * 1.6 + i) * 12;
        const giro = random(`${semilla}-g${i}`) * 360 + (t - en) * (random(`${semilla}-v${i}`) - 0.5) * 240;
        const tam = plano.tam * (0.8 + random(`${semilla}-s${i}`) * 0.4);
        return (
          <div key={i} style={{position: 'absolute', left: x - tam / 2, top: y - tam / 2, rotate: `${giro}deg`, opacity: plano.op, filter: `${plano.blur ? `blur(${plano.blur}px) ` : ''}drop-shadow(0 6px 10px rgba(0,0,0,.35))`}}>
            <Forma p={pieza} tam={tam} id={`${semilla}-${i}`} />
          </div>
        );
      })}
    </div>
  );
};
