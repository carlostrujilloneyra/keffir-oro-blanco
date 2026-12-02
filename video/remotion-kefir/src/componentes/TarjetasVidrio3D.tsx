import React from 'react';
import {cl, muelle} from '../anim';
import {FUENTE, PAPEL} from '../tema';
import type {Icono} from './Vidrio';

export type TarjetaVidrio = {txt: string; Icono?: Icono; en: number};

/*
  Tarjetas de vidrio apiladas en 3D: entran juntas en `en`, inclinadas y una sobre otra, y cada una se despliega a su
  lugar (en columna) cuando la voz la nombra (`tarjetas[i].en`). Flotan con un vaivén leve.
*/
export const TarjetasVidrio3D: React.FC<{t: number; en: number; tarjetas: TarjetaVidrio[]; x: number; y: number; ancho?: number; alto?: number; separa?: number}> = ({
  t, en, tarjetas, x, y, ancho = 560, alto = 132, separa = 158,
}) => {
  const pila = muelle(t, en);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: ancho, perspective: 1600, opacity: cl(pila * 2)}}>
      {tarjetas.map(({txt, Icono, en: abre}, i) => {
        const p = muelle(t, abre, true);
        const flota = Math.sin(t * 1.6 + i * 1.3);
        // apilada: todas casi en el mismo sitio, desplazadas en profundidad; desplegada: en su fila, de frente
        const top = (1 - p) * i * 14 + p * i * separa;
        return (
          <div key={txt} style={{position: 'absolute', left: 0, top, width: ancho, height: alto, zIndex: tarjetas.length - i, display: 'flex', alignItems: 'center', gap: 26, padding: '0 34px',
            borderRadius: 26, background: 'linear-gradient(135deg, rgba(255,255,255,.26), rgba(255,255,255,.08))', border: '1.5px solid rgba(255,255,255,.45)',
            backdropFilter: 'blur(14px) saturate(160%)', WebkitBackdropFilter: 'blur(14px) saturate(160%)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.6), 0 24px 50px rgba(0,0,0,.35)',
            transform: `translateZ(${(1 - p) * -i * 90}px) rotateX(${(1 - p) * 38 + flota * 2}deg) rotateY(${(1 - p) * -18 + flota * 3}deg) translateY(${(1 - pila) * 120}px)`,
            fontFamily: FUENTE.anton, fontSize: 70, color: PAPEL, letterSpacing: 1, textShadow: '0 2px 14px rgba(0,0,0,.35)'}}>
            {Icono && <Icono tam={78} color={PAPEL} />}
            <span style={{opacity: cl(p * 1.5)}}>{txt.toUpperCase()}</span>
          </div>
        );
      })}
    </div>
  );
};
