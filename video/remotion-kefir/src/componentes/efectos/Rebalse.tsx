import React from 'react';
import {random} from 'remotion';
import {cl, EO, rampa} from '../../anim';
import {GRAVEDAD, KEFIR, KEFIR_SOMBRA} from './leche';

type Props = {
  t: number; x: number; y: number; // centro de la base del vaso
  desde: number; llena: number; // el nivel sube desde `de` en `desde` hasta el borde en `llena`, y ahí rebalsa
  de?: number; ancho?: number; alto?: number; chorritos?: number; semilla?: string; color?: string; sombra?: string;
};

/*
  Vaso de shot que se llena con el nivel ondulado (seno animado) y rebalsa: al llegar al borde la superficie se abomba,
  bajan chorritos por fuera del vidrio (cada uno con su gota en la punta, que se suelta y cae) y se forma un charquito.
*/
export const Rebalse: React.FC<Props> = ({t, x, y, desde, llena, de = 0.45, ancho = 170, alto = 230, chorritos = 6, semilla = 'rebalse', color = KEFIR, sombra = KEFIR_SOMBRA}) => {
  const id = `rebalse-${semilla}`;
  const FONDO = alto * 0.2, PARED = 6, base = ancho * 0.78, tope = y - alto, piso = y - FONDO;
  const mitadEn = (yy: number) => (base + ((ancho - base) * (y - yy)) / alto) / 2;
  const nivel = de + (1 - de) * rampa(t, desde, llena, 0, 1, (k) => k * k);
  const sup = piso - nivel * (piso - tope);
  const domo = 18 * rampa(t, llena, llena + 0.3, 0, 1, EO);
  const m = mitadEn(sup) - (nivel < 1 ? PARED : 0);
  const superficie = Array.from({length: 13}, (_, i) => {
    const u = i / 12;
    const yy = sup + Math.sin(u * Math.PI * 3 + t * 9) * 3.5 - domo * Math.sin(u * Math.PI);
    return `${(x - m + u * 2 * m).toFixed(1)} ${yy.toFixed(1)}`;
  });
  const liquido = `M${superficie.join(' L')} L${x + mitadEn(piso) - PARED} ${piso} L${x - mitadEn(piso) + PARED} ${piso} Z`;
  const charco = rampa(t, llena + 0.5, llena + 2.5, 0, 1, EO);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
      <defs>
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0" stopColor={sombra} />
          <stop offset=".25" stopColor={color} />
          <stop offset=".7" stopColor="#FFFFFF" />
          <stop offset="1" stopColor={sombra} />
        </linearGradient>
      </defs>
      {/* sombra, charquito y cuerpo del vaso */}
      <ellipse cx={x + 4} cy={y + 6} rx={base * 0.7} ry={12} fill="rgba(0,0,0,.45)" style={{filter: 'blur(7px)'}} />
      {charco > 0 && <ellipse cx={x} cy={y + 4} rx={base * (0.55 + charco * 0.45)} ry={10 + charco * 8} fill={color} opacity={0.95} />}
      <path d={`M${x - ancho / 2} ${tope}L${x - base / 2} ${y}L${x + base / 2} ${y}L${x + ancho / 2} ${tope}Z`} fill="rgba(255,255,255,.12)" />
      <path d={liquido} fill={`url(#${id})`} />
      <path d={`M${x - base / 2 + 4} ${piso}L${x - base / 2} ${y}L${x + base / 2} ${y}L${x + base / 2 - 4} ${piso}Z`} fill="rgba(255,255,255,.28)" />
      {/* bordes y reflejos del vidrio */}
      <path d={`M${x - ancho / 2} ${tope}L${x - base / 2} ${y}`} stroke="rgba(255,255,255,.85)" strokeWidth="3.5" />
      <path d={`M${x + ancho / 2} ${tope}L${x + base / 2} ${y}`} stroke="rgba(255,255,255,.6)" strokeWidth="3" />
      <path d={`M${x - ancho / 2 + 16} ${tope + 24}L${x - base / 2 + 14} ${piso - 8}`} stroke="rgba(255,255,255,.5)" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx={x} cy={tope} rx={ancho / 2} ry={ancho * 0.07} fill="none" stroke="rgba(255,255,255,.9)" strokeWidth="3.5" />
      {/* chorritos por fuera del vidrio, cada uno con su gota en la punta */}
      {Array.from({length: chorritos}, (_, i) => {
        const r = random(`${semilla}-${i}`), sale = llena + 0.08 + r * 0.45, dt = t - sale;
        if (dt <= 0) return null;
        const u = (i + 0.5) / chorritos, gx = x - ancho / 2 + u * ancho;
        const largo = Math.min(alto * (0.45 + random(`${semilla}-l${i}`) * 0.45), 320 * dt ** 1.4);
        const grosor = 9 + random(`${semilla}-g${i}`) * 7;
        const cae = dt - largo / 320 - 0.35; // la gota de la punta se suelta y cae hasta el piso
        const yGota = tope + largo + (cae > 0 ? (GRAVEDAD * cae * cae) / 2 : 0);
        return (
          <React.Fragment key={i}>
            <rect x={gx - grosor / 2} y={tope - 4} width={grosor} height={largo + 4} rx={grosor / 2} fill={color} stroke={sombra} strokeWidth="1.5" />
            {yGota < y && <ellipse cx={gx} cy={yGota} rx={grosor * 0.75} ry={grosor * (cae > 0 ? 1.1 : 0.8)} fill={color} stroke={sombra} strokeWidth="1.5" opacity={cl((y - yGota) / 30)} />}
          </React.Fragment>
        );
      })}
    </svg>
  );
};
