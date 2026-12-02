import React from 'react';
import {pulso, rampa} from '../anim';
import {FUENTE, SEGURA} from '../tema';

/*
  Número de WhatsApp en Anton gigante que se teclea por grupos mientras la voz los dicta (`tramos[i]` = [inicio, fin] del
  grupo i): dígito a dígito, con un pulso al completarse y el cursor parpadeando mientras escribe.
*/
export const NumeroTecleado: React.FC<{t: number; grupos: string[]; tramos: [number, number][]; y: number; color: string; tam?: number; x?: number}> = ({t, grupos, tramos, y, color, tam = 156, x = SEGURA.x0}) => {
  const visibles = grupos.map((g, i) => {
    const [a, b] = tramos[i];
    return t < a ? '' : g.slice(0, 1 + Math.floor(rampa(t, a, b - 0.15, 0, g.length - 0.001, (k) => k)));
  });
  const escribiendo = t >= tramos[0][0] && t < tramos[tramos.length - 1][1] + 0.3;
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', gap: tam * 0.2, fontFamily: FUENTE.anton, fontSize: tam, lineHeight: 1, textShadow: '0 10px 40px rgba(0,0,0,.45)'}}>
      {visibles.map((g, i) => (g ? <span key={i} style={{color, scale: `${1 + pulso(t, tramos[i][1] - 0.1, 0.12, 0.6) * 0.06}`, transformOrigin: '50% 70%'}}>{g}</span> : null))}
      {escribiendo && Math.floor(t * 3.2) % 2 === 0 && <span style={{color, marginLeft: -tam * 0.15}}>|</span>}
    </div>
  );
};
