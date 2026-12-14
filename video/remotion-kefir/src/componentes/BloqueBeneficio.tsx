import React from 'react';
import {cl, muelle} from '../anim';
import {FUENTE, PAPEL, SEGURA} from '../tema';
import type {Icono} from './Vidrio';

/*
  Bloque de beneficio grande: ícono animado a la izquierda (late y se mece) y el titular en Anton, con una palabra clave en
  el color de acento y, opcional, una línea corta encima ("Rico en"). Entra con rebote (sticker-pop) cuando la voz lo dice.
*/
const ICONO = 104;

export const BloqueBeneficio: React.FC<{t: number; en: number; y: number; txt: string; prefijo?: string; resalta: string; Icono: Icono; color: string; tam?: number}> = ({
  t, en, y, txt, prefijo, resalta, Icono, color, tam = 100,
}) => {
  if (t < en - 0.02) return null;
  const p = muelle(t, en, true);
  const palabras = txt.split(' ');
  return (
    <div style={{position: 'absolute', left: SEGURA.x0, top: y, display: 'flex', alignItems: 'flex-end', gap: 20, opacity: cl(p * 3), scale: `${0.7 + 0.3 * p}`, transformOrigin: '0 100%'}}>
      <div style={{width: ICONO, height: ICONO * 1.04, display: 'grid', placeItems: 'center', flexShrink: 0, scale: `${1 + Math.sin(t * 5.5) * 0.07}`, rotate: `${Math.sin(t * 3.1) * 7}deg`,
        filter: `drop-shadow(0 0 18px ${color})`}}>
        <Icono tam={ICONO} color={color} />
      </div>
      <div style={{fontFamily: FUENTE.anton, lineHeight: 1.04, textTransform: 'uppercase', textShadow: '0 8px 34px rgba(0,0,0,.55)', whiteSpace: 'nowrap'}}>
        {prefijo && <div style={{fontSize: tam * 0.5, color: PAPEL, opacity: 0.85, letterSpacing: 2}}>{prefijo}</div>}
        <div style={{fontSize: tam, color: PAPEL}}>
          {palabras.map((w, i) => <span key={i} style={{color: w.toLowerCase() === resalta.toLowerCase() ? color : undefined, marginRight: i < palabras.length - 1 ? '0.24em' : 0}}>{w}</span>)}
        </div>
      </div>
    </div>
  );
};
