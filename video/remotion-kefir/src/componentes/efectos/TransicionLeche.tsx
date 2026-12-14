import React from 'react';
import {random} from 'remotion';
import {EIO, rampa} from '../../anim';
import {ALTO, ANCHO} from '../../tema';
import {KEFIR, KEFIR_SOMBRA} from './leche';

export const TRANSICION_DUR = 20 / 30; // 20 frames con el corte a la mitad

/*
  Ventana [fin del frente de arriba, inicio del frente de abajo] en la fracción de la transición. La de siempre cubre la
  pantalla entera ~5 fotogramas; la corta (opt-in, `ola: 'corta'` en los datos de la escena) solo 2 al 100 % (4 al 90 % o
  más) con el corte siempre cubierto: se ven las dos imágenes casi todo el paso.
*/
export const VENTANA_OLA: [number, number] = [0.55, 0.45];
export const VENTANA_OLA_CORTA: [number, number] = [0.65, 0.42];

// borde ondulado horizontal a la altura `y` (de izquierda a derecha), como puntos de un path SVG
const onda = (y: number, fase: number, amp: number) =>
  Array.from({length: 19}, (_, i) => {
    const x = (i / 18) * ANCHO;
    return [x, y + Math.sin((x / ANCHO) * Math.PI * 2.6 + fase) * amp + Math.sin((x / ANCHO) * Math.PI * 6.1 - fase * 1.4) * amp * 0.35] as const;
  });

/*
  Ola de kéfir que sube desde abajo y cubre la pantalla (frente ondulado con gotas que saltan), y se retira hacia arriba
  mostrando la escena siguiente. El corte de escena cae en `en`, con todo cubierto.
*/
export const TransicionLeche: React.FC<{t: number; en: number; semilla?: string; color?: string; sombra?: string; ventana?: [number, number]}> = ({t, en, semilla = 'ola', color = KEFIR, sombra = KEFIR_SOMBRA, ventana = VENTANA_OLA}) => {
  const p = (t - en) / TRANSICION_DUR + 0.5;
  if (p <= 0 || p >= 1) return null;
  const AMP = 46;
  const arriba = ALTO + 120 - (ALTO + 320) * rampa(p, 0, ventana[0], 0, 1, EIO);
  const abajo = ALTO + 120 - (ALTO + 320) * rampa(p, ventana[1], 1, 0, 1, EIO);
  const fase = p * 7;
  const sup = onda(arriba, fase, AMP), inf = onda(abajo, fase + 1.3, AMP * 0.8);
  const d = `M${sup.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')} L${ANCHO} ${abajo + AMP * 2} ${inf.reverse().map(([x, y]) => `L${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')} Z`;
  const id = `ola-${semilla}`;
  return (
    <svg width={ANCHO} height={ALTO} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', overflow: 'visible'}}>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset=".08" stopColor={color} />
          <stop offset="1" stopColor={sombra} />
        </linearGradient>
      </defs>
      <path d={d} fill={`url(#${id})`} />
      {/* brillo en la cresta y gotas que saltan del frente mientras sube */}
      <path d={`M${sup.map(([x, y]) => `${x.toFixed(1)} ${(y + 10).toFixed(1)}`).join(' L')}`} fill="none" stroke="#FFFFFF" strokeWidth="6" opacity=".7" />
      {p < 0.6 &&
        Array.from({length: 14}, (_, i) => {
          const x = random(`${semilla}-x${i}`) * ANCHO, salto = 40 + random(`${semilla}-h${i}`) * 140;
          const u = (p * 3 + random(`${semilla}-f${i}`)) % 1;
          const y = arriba - Math.sin(u * Math.PI) * salto - 20;
          return <ellipse key={i} cx={x} cy={y} rx={7 + (i % 4) * 3} ry={9 + (i % 4) * 4} fill={color} />;
        })}
    </svg>
  );
};

/*
  Barrido de franja: una franja vertical del color de la tapa (en `x` = [izquierda, derecha]) se expande hasta cubrir la
  pantalla y sale hacia un lado mostrando la escena siguiente. El corte cae en `en`, con todo cubierto.
*/
export const TransicionFranja: React.FC<{t: number; en: number; color: string; x: [number, number]; brillo?: string}> = ({t, en, color, x, brillo = 'rgba(255,255,255,.35)'}) => {
  const p = (t - en) / TRANSICION_DUR + 0.5;
  if (p <= 0 || p >= 1) return null;
  const abre = rampa(p, 0, 0.5, 0, 1, EIO), sale = rampa(p, 0.5, 1, 0, 1, EIO);
  const izq = x[0] * (1 - abre) + sale * ANCHO * 1.1, der = x[1] + (ANCHO - x[1]) * abre + sale * ANCHO * 1.1;
  return (
    <div style={{position: 'absolute', top: -40, left: izq, width: der - izq, height: ALTO + 80, background: color, pointerEvents: 'none', transform: `skewX(${-6 * sale}deg)`,
      boxShadow: `inset 10px 0 0 ${brillo}, -30px 0 60px rgba(0,0,0,.35)`}} />
  );
};
