import React from 'react';
import {random} from 'remotion';
import {EO, rampa} from '../../anim';
import {aterriza, estiloGota, KEFIR, KEFIR_SOMBRA, vuelo} from './leche';

type Props = {t: number; en: number; x: number; y: number; ancho?: number; gotas?: number; semilla?: string; color?: string; sombra?: string; dur?: number};

/*
  Corona de leche que se levanta en el segundo `en` y cae, con gotas lanzadas desde sus puntas (salto, gravedad y una
  mancha corta al tocar el piso), estiradas según su rapidez. `x`, `y`: centro de la base de la corona.
*/
export const SplashLeche: React.FC<Props> = ({t, en, x, y, ancho = 420, gotas = 16, semilla = 'splash', color = KEFIR, sombra = KEFIR_SOMBRA, dur = 1.3}) => {
  const dt = t - en;
  if (dt < 0 || dt > dur) return null;
  const alto = ancho * 0.48 * rampa(dt, 0, 0.2, 0, 1, EO) * (1 - rampa(dt, 0.28, dur * 0.8, 0, 1, (k) => k * k));
  const abre = ancho * (0.5 + 0.5 * rampa(dt, 0, 0.55, 0, 1, EO));
  const desvanece = 1 - rampa(dt, dur * 0.72, dur, 0, 1, (k) => k);
  const id = `splash-${semilla}`;

  // borde de la corona: crestas redondeadas de alturas al azar (más altas al centro) entre valles bajos
  const N = 9, ry = abre * 0.1;
  const px = (u: number) => x - abre / 2 + u * abre;
  let borde = `M${px(0).toFixed(1)} ${y}`;
  const crestas: [number, number][] = [];
  for (let i = 0; i < N; i++) {
    const u = (i + 0.5) / N, centro = Math.sin(u * Math.PI);
    const h = alto * (0.45 + 0.55 * centro) * (0.75 + random(`${semilla}-c${i}`) * 0.4);
    const valle = alto * 0.3 * Math.sin(((i + 1) / N) * Math.PI);
    crestas.push([px(u), y - h]);
    borde += ` Q${px(u).toFixed(1)} ${(y - h * 1.9).toFixed(1)} ${px((i + 1) / N).toFixed(1)} ${(y - valle).toFixed(1)}`;
  }
  const cuerpo = `${borde} A${abre / 2} ${ry} 0 0 1 ${px(0).toFixed(1)} ${y} Z`;

  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: desvanece}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <defs>
          <linearGradient id={id} x1="0" x2="1">
            <stop offset="0" stopColor={sombra} />
            <stop offset=".35" stopColor={color} />
            <stop offset=".7" stopColor="#FFFFFF" />
            <stop offset="1" stopColor={sombra} />
          </linearGradient>
        </defs>
        {alto > 2 && (
          <>
            <ellipse cx={x} cy={y} rx={abre / 2} ry={ry} fill={sombra} />
            <path d={cuerpo} fill={`url(#${id})`} />
            {/* gotitas en la punta de cada cresta, antes de soltarse */}
            {crestas.map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy - ancho * 0.012} r={ancho * (0.012 + random(`${semilla}-r${i}`) * 0.01)} fill={color} />)}
          </>
        )}
      </svg>
      {Array.from({length: gotas}, (_, i) => {
        const r1 = random(`${semilla}-x${i}`), r2 = random(`${semilla}-y${i}`), r3 = random(`${semilla}-t${i}`);
        const sale = r3 * 0.12, d = dt - sale;
        if (d < 0) return null;
        const vx = (r1 - 0.5) * ancho * 3.4, vy = -(0.7 + r2 * 0.9) * ancho * 3.1;
        const x0 = x + (r1 - 0.5) * ancho * 0.5, y0 = y - ancho * 0.12;
        const llega = aterriza(vy, ancho * 0.12);
        const tam = ancho * (0.016 + random(`${semilla}-s${i}`) * 0.022);
        if (d > llega) {
          // mancha breve donde cae
          const m = 1 - Math.min(1, (d - llega) / 0.22);
          const p = vuelo(llega, x0, y0, vx, vy);
          return m > 0 ? <div key={i} style={{position: 'absolute', left: p.x - tam * 1.6, top: p.y - tam * 0.35, width: tam * 3.2, height: tam * 0.7, borderRadius: '50%', background: color, opacity: m}} /> : null;
        }
        const p = vuelo(d, x0, y0, vx, vy);
        const estira = 1 + Math.min(1.6, p.vel / 1600);
        return <div key={i} style={{position: 'absolute', left: p.x - tam / 2, top: p.y - tam / 2, width: tam, height: tam, rotate: `${p.ang}deg`, scale: `${estira} ${1 / Math.sqrt(estira)}`, ...estiloGota(color, sombra)}} />;
      })}
    </div>
  );
};
