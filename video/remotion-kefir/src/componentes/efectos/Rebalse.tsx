import React from 'react';
import {random} from 'remotion';
import {cl, EO, rampa} from '../../anim';
import {GRAVEDAD, KEFIR, KEFIR_SOMBRA} from './leche';

// Vaso de la imagen sobre el que rebalsa: centro, borde (y, ancho), nivel del kéfir que ya trae y base (y, ancho).
export type VasoReal = {x: number; borde: number; ancho: number; nivel: number; base: number; anchoBase: number};

const VEL = 260; // px/s a los que baja un chorrito

/*
  Rebalse sutil sobre el vaso real de una imagen (que no cambia de tamaño): desde `en - 0.4` el kéfir sube por dentro
  del vidrio hasta el borde y en `en` asoma un domo sobre él; bajan chorritos finos, irregulares y semitransparentes por
  fuera del vidrio (se ve el vaso detrás), su gota se suelta y cae, y crece un charquito al nivel de la base.
*/
export const Rebalse: React.FC<{t: number; en: number; vaso: VasoReal; chorritos?: number; semilla?: string; color?: string; sombra?: string}> = ({
  t, en, vaso, chorritos = 2, semilla = 'rebalse', color = KEFIR, sombra = KEFIR_SOMBRA,
}) => {
  const sube = rampa(t, en - 0.4, en, 0, 1, (k) => k * k);
  if (sube <= 0) return null;
  const {x, borde, ancho, nivel, base, anchoBase} = vaso;
  const id = `rebalse-${semilla}`;
  const ry = ancho * 0.07;
  const mitadEn = (y: number) => (anchoBase + ((ancho - anchoBase) * (base - y)) / (base - borde)) / 2 - 5; // por dentro del vidrio
  const sup = nivel + (borde - nivel) * sube;
  const domo = 14 * rampa(t, en, en + 0.35, 0, 1, EO);
  const m = mitadEn(sup);
  const charco = rampa(t, en + 0.6, en + 2.6, 0, 1, EO);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
      <defs>
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0" stopColor={sombra} />
          <stop offset=".3" stopColor={color} />
          <stop offset=".7" stopColor="#FFFFFF" />
          <stop offset="1" stopColor={sombra} />
        </linearGradient>
      </defs>
      {charco > 0 && <ellipse cx={x} cy={base} rx={anchoBase * (0.5 + charco * 0.35)} ry={6 + charco * 7} fill={color} opacity={0.8} />}
      {/* el kéfir sube por dentro del vidrio y asoma en un domo sobre el borde */}
      <path d={`M${x - m} ${sup} L${x - mitadEn(nivel)} ${nivel + ry * 0.6} L${x + mitadEn(nivel)} ${nivel + ry * 0.6} L${x + m} ${sup} Z`} fill={`url(#${id})`} opacity={0.9} />
      <path d={`M${x - m} ${sup} Q${x} ${sup - domo * 2 - ry} ${x + m} ${sup} Q${x} ${sup + ry} ${x - m} ${sup} Z`} fill={color} opacity={0.95} />
      <ellipse cx={x - m * 0.3} cy={sup - domo * 0.8} rx={m * 0.28} ry={ry * 0.3} fill="#FFFFFF" opacity={0.6} />
      {/* chorritos finos e irregulares por fuera del vidrio, con su gota */}
      {Array.from({length: chorritos}, (_, i) => {
        const sale = en + 0.15 + random(`${semilla}-${i}`) * 0.45, dt = t - sale;
        if (dt <= 0) return null;
        const u = chorritos === 1 ? 0.5 : 0.16 + (i / (chorritos - 1)) * 0.68;
        const lado = (u - 0.5) * 2, desdeX = x - ancho / 2 + u * ancho;
        const tope = (base - borde) * (0.45 + random(`${semilla}-l${i}`) * 0.4);
        const largo = Math.min(tope, VEL * dt ** 1.3);
        const fase = random(`${semilla}-f${i}`) * 6;
        // borde izquierdo y derecho del chorrito: sigue la pared (más inclinada a los lados), ondula y engrosa en la punta
        const pts = Array.from({length: 12}, (_, k) => {
          const s = (k / 11) * largo, y = borde + s;
          const cx = desdeX + lado * ((ancho - anchoBase) / 2) * (s / (base - borde)) + Math.sin(s * 0.06 + fase) * 2.5;
          const w = 2.4 + Math.sin(s * 0.09 + fase * 2) * 0.9 + (k > 8 ? (k - 8) * 0.9 : 0);
          return [cx, y, w] as const;
        });
        const d = `M${pts.map(([cx, y, w]) => `${(cx - w).toFixed(1)} ${y.toFixed(1)}`).join(' L')} L${[...pts].reverse().map(([cx, y, w]) => `${(cx + w).toFixed(1)} ${y.toFixed(1)}`).join(' L')} Z`;
        const [px, py] = pts[pts.length - 1];
        const cae = dt - tope / VEL - 0.4;
        const yGota = py + (cae > 0 ? (GRAVEDAD * cae * cae) / 2 : 0);
        return (
          <g key={i} opacity={0.72}>
            <path d={d} fill={color} />
            {yGota < base && <ellipse cx={px} cy={yGota + 3} rx={4.5} ry={cae > 0 ? 6.5 : 5} fill={color} opacity={cl((base - yGota) / 30)} />}
          </g>
        );
      })}
    </svg>
  );
};
