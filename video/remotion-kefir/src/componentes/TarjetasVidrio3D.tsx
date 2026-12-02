import React from 'react';
import {cl, muelle} from '../anim';
import {FUENTE, PAPEL} from '../tema';
import type {Icono} from './Vidrio';

export type TarjetaVidrio = {txt: string; Icono?: Icono; en: number};

/*
  Tarjetas de vidrio apiladas en 3D: entran juntas en `en`, inclinadas y una sobre otra, y cada una se despliega a su
  lugar cuando la voz la nombra (`tarjetas[i].en`): en columna (ícono y texto en fila) o en fila (ícono sobre el texto).
  Flotan con un vaivén leve.
*/
export const TarjetasVidrio3D: React.FC<{t: number; en: number; tarjetas: TarjetaVidrio[]; x: number; y: number; ancho: number; alto: number; separa: number; fila?: boolean}> = ({
  t, en, tarjetas, x, y, ancho, alto, separa, fila,
}) => {
  const pila = muelle(t, en);
  return (
    <div style={{position: 'absolute', left: x, top: y, perspective: 1600, opacity: cl(pila * 2)}}>
      {tarjetas.map(({txt, Icono, en: abre}, i) => {
        const p = muelle(t, abre, true);
        const flota = Math.sin(t * 1.6 + i * 1.3);
        // apilada: todas casi en el mismo sitio, desplazadas en profundidad; desplegada: en su lugar, de frente
        const lugar = (1 - p) * i * 14 + p * i * separa;
        return (
          <div key={txt} style={{position: 'absolute', left: fila ? lugar : 0, top: fila ? 0 : lugar, width: ancho, height: alto, zIndex: tarjetas.length - i,
            display: 'flex', flexDirection: fila ? 'column' : 'row', alignItems: 'center', justifyContent: 'center', gap: fila ? 10 : 26, padding: fila ? 0 : '0 34px',
            borderRadius: 26, background: 'linear-gradient(135deg, rgba(255,255,255,.28), rgba(255,255,255,.1))', border: '1.5px solid rgba(255,255,255,.5)',
            backdropFilter: 'blur(16px) saturate(160%)', WebkitBackdropFilter: 'blur(16px) saturate(160%)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.6), 0 24px 50px rgba(0,0,0,.35)',
            transform: `translateZ(${(1 - p) * -i * 90}px) rotateX(${(1 - p) * 38 + flota * 2}deg) rotateY(${(1 - p) * -18 + flota * 3}deg) translateY(${(1 - pila) * 120}px)`,
            fontFamily: FUENTE.anton, fontSize: fila ? 58 : 70, color: PAPEL, letterSpacing: 1, textShadow: '0 2px 14px rgba(0,0,0,.4)'}}>
            {Icono && <Icono tam={fila ? 72 : 78} color={PAPEL} />}
            <span style={{opacity: cl(p * 1.5)}}>{txt.toUpperCase()}</span>
          </div>
        );
      })}
    </div>
  );
};
