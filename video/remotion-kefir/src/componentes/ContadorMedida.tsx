import React from 'react';
import {cl, pulso, rampa} from '../anim';
import {FUENTE, PAPEL} from '../tema';

/*
  Medida que se cuenta: el número sube de 0 a `a` (enteros) entre `en` y `llega` (cuando la voz dice la cifra), con su
  `unidad` al lado, y late al llegar. `barra` (opcional): una regla vertical junto al vaso que se llena al mismo ritmo.
*/
export const ContadorMedida: React.FC<{
  t: number; en: number; llega: number; a: number; unidad: string; x: number; y: number; tam?: number; color: string;
  barra?: {x: number; arriba: number; abajo: number};
}> = ({t, en, llega, a, unidad, x, y, tam = 260, color, barra}) => {
  if (t < en - 0.02) return null;
  const p = rampa(t, en, llega, 0, 1, (k) => 1 - (1 - k) ** 2);
  const late = pulso(t, llega, 0.08, 0.5);
  const entra = rampa(t, en, en + 0.25);
  return (
    <>
      <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'baseline', gap: tam * 0.08, fontFamily: FUENTE.anton, lineHeight: 1, color: PAPEL,
        opacity: cl(entra * 2), translate: `0 ${(1 - entra) * 30}px`, textShadow: '0 12px 40px rgba(0,0,0,.5)'}}>
        <span style={{fontSize: tam, color, scale: `${1 + late * 0.1}`, transformOrigin: '50% 80%', fontVariantNumeric: 'tabular-nums'}}>{Math.round(p * a)}</span>
        <span style={{fontSize: tam * 0.42}}>{unidad}</span>
      </div>
      {barra && (
        <div style={{position: 'absolute', left: barra.x - 9, top: barra.arriba, width: 18, height: barra.abajo - barra.arriba, borderRadius: 9, background: 'rgba(255,255,255,.18)', opacity: entra}}>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${p * 100}%`, borderRadius: 9, background: `linear-gradient(to top, ${color}, #FFFFFF)`,
            boxShadow: `0 0 ${18 + late * 30}px ${color}`}} />
        </div>
      )}
    </>
  );
};
