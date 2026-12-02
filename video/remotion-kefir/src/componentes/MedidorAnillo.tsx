import React from 'react';
import {EIO, muelle, rampa} from '../anim';
import {FUENTE, PAPEL} from '../tema';

/*
  Medidor de anillo (sin cifras): el arco se llena hasta `de` al entrar (`en`) y entre `baja[0]` y `baja[1]` cae hasta `a`.
  Un aro de marcas gira lento por fuera; en el centro, las líneas de texto. Fracciones de vuelta (0–1).
*/
export const MedidorAnillo: React.FC<{
  t: number; en: number; baja: [number, number]; de: number; a: number; cx: number; cy: number; r: number; color: string; centro: string[]; grosor?: number;
}> = ({t, en, baja, de, a, cx, cy, r, color, centro, grosor = 34}) => {
  const entra = muelle(t, en);
  const valor = rampa(t, en, en + 0.6, 0, de, EIO) - rampa(t, baja[0], baja[1], 0, de - a, EIO);
  const C = 2 * Math.PI * r;
  const ang = -90 + valor * 360, rad = (ang * Math.PI) / 180;
  return (
    <div style={{position: 'absolute', left: cx - r - 70, top: cy - r - 70, width: (r + 70) * 2, height: (r + 70) * 2, scale: `${0.7 + entra * 0.3}`, opacity: Math.min(1, entra * 2)}}>
      <svg width={(r + 70) * 2} height={(r + 70) * 2} viewBox={`${-r - 70} ${-r - 70} ${(r + 70) * 2} ${(r + 70) * 2}`} style={{position: 'absolute', overflow: 'visible'}}>
        <circle r={r + grosor} fill="rgba(6,12,24,.55)" />
        <g style={{rotate: `${(t - en) * 14}deg`}}>
          {Array.from({length: 60}, (_, i) => {
            const q = (i / 60) * Math.PI * 2, largo = i % 5 ? 10 : 22;
            return <path key={i} d={`M${Math.cos(q) * (r + 40)} ${Math.sin(q) * (r + 40)}L${Math.cos(q) * (r + 40 + largo)} ${Math.sin(q) * (r + 40 + largo)}`} stroke={PAPEL} strokeWidth={i % 5 ? 2 : 4} opacity=".55" />;
          })}
        </g>
        <circle r={r} fill="none" stroke="rgba(255,255,255,.14)" strokeWidth={grosor} />
        <circle r={r} fill="none" stroke={color} strokeWidth={grosor} strokeLinecap="round" strokeDasharray={`${C * valor} ${C}`} transform="rotate(-90)" style={{filter: `drop-shadow(0 0 14px ${color})`}} />
        {valor > 0.01 && <circle cx={Math.cos(rad) * r} cy={Math.sin(rad) * r} r={grosor * 0.38} fill="#FFFFFF" style={{filter: `drop-shadow(0 0 10px ${color})`}} />}
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FUENTE.anton, color: PAPEL, lineHeight: 1}}>
        {centro.map((l, i) => <div key={l} style={{fontSize: i ? 64 : 44, letterSpacing: i ? 1 : 3, opacity: i ? 1 : 0.8, marginTop: i ? 8 : 0}}>{l}</div>)}
      </div>
    </div>
  );
};
