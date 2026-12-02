import React from 'react';
import {cl} from '../anim';
import type {ProductoVideo, Tarjeta} from '../datos/productos/tipos';
import {FUENTE, TINTA} from '../tema';
import {TarjetaEtiqueta} from './PiezasProducto';

/*
  Tarjeta con texto exacto de la etiqueta (ETIQUETAS-TRIALFERI.md). Mientras no exista el PDF de una etiqueta, se compone
  por código (Poppins sobre tarjeta limpia, como el bloque blanco o el negro de la etiqueta); cuando llegue, basta con
  agregar `pdf` en los datos y se usa el recorte nítido del PDF (TarjetaEtiqueta), con el mismo marcador.
*/
export type TarjetaTexto = {
  lineas: string[];
  resalta?: string; // fragmento literal de una línea que recorre el marcador
  oscura?: boolean; // bloque negro de ingredientes
  ancho: number;
  pdf?: {tarjeta: Tarjeta; etiqueta: ProductoVideo['etiqueta']};
};

type Props = {tarjeta: TarjetaTexto; color: string; p: number; cx: number; cy: number; entra: number};

export const TarjetaDeEtiqueta: React.FC<Props> = ({tarjeta, color, p, cx, cy, entra}) => {
  if (tarjeta.pdf) return <TarjetaEtiqueta tarjeta={tarjeta.pdf.tarjeta} etiqueta={tarjeta.pdf.etiqueta} rosa={color} p={p} cx={cx} cy={cy} entra={entra} />;
  const {lineas, resalta, oscura, ancho} = tarjeta;
  const tam = 44, alto = lineas.length * tam * 1.3 + 52;
  return (
    <div style={{position: 'absolute', left: cx - ancho / 2, top: cy - alto / 2, width: ancho, height: alto, borderRadius: 28, background: oscura ? '#111111' : '#FFFFFF',
      boxShadow: '0 30px 70px rgba(0,0,0,.45), 0 6px 18px rgba(0,0,0,.25)', opacity: cl(entra * 3), scale: `${0.82 + entra * 0.18}`, translate: `0 ${(1 - cl(entra)) * 40}px`,
      display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', fontFamily: FUENTE.txt, fontWeight: 600, fontSize: tam, lineHeight: 1.3,
      color: oscura ? '#FFFFFF' : TINTA, textAlign: 'center'}}>
      {lineas.map((l) => {
        const i = resalta ? l.indexOf(resalta) : -1;
        if (i < 0 || !resalta) return <div key={l}>{l}</div>;
        return (
          <div key={l}>
            {l.slice(0, i)}
            <span style={{position: 'relative', display: 'inline-block'}}>
              <span style={{position: 'absolute', left: -6, top: '22%', height: '62%', width: `calc(${p * 100}% + 12px)`, background: color, borderRadius: 8, mixBlendMode: oscura ? 'screen' : 'multiply', opacity: oscura ? 0.55 : 1}} />
              <span style={{position: 'relative'}}>{resalta}</span>
            </span>
            {l.slice(i + resalta.length)}
          </div>
        );
      })}
    </div>
  );
};
